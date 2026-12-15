import { promises as fs } from "fs";
import path from "path";
import type { NextRequest } from "next/server";

type Purpose = "contact" | "booking" | "partnership";

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  phone?: unknown;
  eventType?: unknown;
  eventDate?: unknown;
  location?: unknown;
};

type ValidPayload = {
  name: string;
  email: string;
  subject: Purpose;
  message: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
};

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 50_000;

const rateBuckets = new Map<string, number[]>();

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "anonymous";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const bucket = (rateBuckets.get(key) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (bucket.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(key, bucket);
    return true;
  }
  bucket.push(now);
  rateBuckets.set(key, bucket);
  return false;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validate(payload: Payload): { data?: ValidPayload; errors?: Record<string, string> } {
  const errors: Record<string, string> = {};

  const name = asString(payload.name);
  const email = asString(payload.email);
  const subject = asString(payload.subject);
  const message = asString(payload.message);

  if (name.length < 2 || name.length > 100) {
    errors.name = "Indique um nome com entre 2 e 100 caracteres.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    errors.email = "Indique um endereço de email válido.";
  }
  if (!["contact", "booking", "partnership"].includes(subject)) {
    errors.subject = "Selecione um assunto válido.";
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = "A mensagem deve ter entre 10 e 5000 caracteres.";
  }

  const booking: ValidPayload = {
    name,
    email,
    subject: subject as Purpose,
    message,
  };

  if (subject === "booking") {
    const phone = asString(payload.phone);
    const eventType = asString(payload.eventType);
    const eventDate = asString(payload.eventDate);
    const location = asString(payload.location);

    if (phone.length < 7 || phone.length > 30) {
      errors.phone = "Indique um telefone válido.";
    }
    if (eventType.length < 2 || eventType.length > 120) {
      errors.eventType = "Indique o tipo de evento.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      errors.eventDate = "Indique uma data válida.";
    }
    if (location.length < 2 || location.length > 160) {
      errors.location = "Indique a localização do evento.";
    }

    booking.phone = phone;
    booking.eventType = eventType;
    booking.eventDate = eventDate;
    booking.location = location;
  }

  if (Object.keys(errors).length > 0) return { errors };
  return { data: booking };
}

async function deliverViaResend(data: ValidPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) throw new Error("resend-not-configured");

  const subjectLabels: Record<Purpose, string> = {
    contact: "Contacto geral",
    booking: "Contratação / Booking",
    partnership: "Parceria",
  };

  const lines = [
    `Nome: ${data.name}`,
    `Email: ${data.email}`,
    `Assunto: ${subjectLabels[data.subject]}`,
  ];
  if (data.phone) lines.push(`Telefone: ${data.phone}`);
  if (data.eventType) lines.push(`Tipo de evento: ${data.eventType}`);
  if (data.eventDate) lines.push(`Data do evento: ${data.eventDate}`);
  if (data.location) lines.push(`Localização: ${data.location}`);
  lines.push("", data.message);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Site <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `[Site] ${subjectLabels[data.subject]} — ${data.name}`,
      text: lines.join("\n"),
    }),
  });

  if (!response.ok) throw new Error(`resend-${response.status}`);
}

async function deliverViaSupabase(data: ValidPayload): Promise<void> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("supabase-not-configured");

  const response = await fetch(`${url}/rest/v1/contact_submissions`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      phone: data.phone ?? null,
      event_type: data.eventType ?? null,
      event_date: data.eventDate ?? null,
      location: data.location ?? null,
    }),
  });

  if (!response.ok) throw new Error(`supabase-${response.status}`);
}

async function deliverViaDevFile(data: ValidPayload): Promise<void> {
  const dir = path.join(process.cwd(), "data");
  const file = path.join(dir, "contact-submissions.jsonl");
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(
    file,
    `${JSON.stringify({ ...data, receivedAt: new Date().toISOString() })}\n`,
    "utf8",
  );
}

async function deliver(data: ValidPayload): Promise<"resend" | "supabase" | "file" | "unconfigured"> {
  if (process.env.RESEND_API_KEY && (process.env.CONTACT_TO_EMAIL || process.env.CONTACT_NOTIFY_EMAIL)) {
    await deliverViaResend(data);
    return "resend";
  }
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    await deliverViaSupabase(data);
    return "supabase";
  }
  if (process.env.NODE_ENV !== "production") {
    await deliverViaDevFile(data);
    return "file";
  }
  return "unconfigured";
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json(
      { ok: false, error: "Apenas pedidos JSON são aceites." },
      { status: 415 },
    );
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return Response.json(
      {
        ok: false,
        error: "Demasiados pedidos. Tente novamente dentro de 15 minutos.",
      },
      { status: 429, headers: { "Retry-After": "900" } },
    );
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return Response.json(
      { ok: false, error: "Corpo do pedido inválido." },
      { status: 400 },
    );
  }

  if (raw.length > MAX_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Pedido demasiado grande." },
      { status: 413 },
    );
  }

  let payload: Payload;
  try {
    payload = JSON.parse(raw) as Payload;
  } catch {
    return Response.json(
      { ok: false, error: "JSON inválido." },
      { status: 400 },
    );
  }

  if (asString(payload.website).length > 0) {
    return Response.json({ ok: true });
  }

  const { data, errors } = validate(payload);
  if (!data) {
    return Response.json(
      { ok: false, error: "Verifique os campos indicados.", fields: errors },
      { status: 400 },
    );
  }

  try {
    const channel = await deliver(data);
    if (channel === "unconfigured") {
      return Response.json(
        {
          ok: false,
          error:
            "O envio de mensagens ainda não está configurado neste servidor. Contacte directamente por email ou telefone.",
        },
        { status: 503 },
      );
    }
    return Response.json({ ok: true, channel });
  } catch {
    return Response.json(
      {
        ok: false,
        error: "Não foi possível enviar a mensagem. Tente novamente em instantes.",
      },
      { status: 502 },
    );
  }
}

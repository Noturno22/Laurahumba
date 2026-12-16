"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CircleCheck } from "lucide-react";
import { ButtonElement } from "@/components/ui/Button";
import { useContent } from "@/i18n/provider";

type Status = "idle" | "loading" | "success" | "error";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
};

const initialFields: Fields = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
  phone: "",
  eventType: "",
  eventDate: "",
  location: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-lg border border-line bg-ink/70 px-4 py-3 text-sm text-white placeholder:text-muted/60 outline-none transition focus:border-gold";

const labelOf = (value: string) => value.replace(/\s*\*$/, "").trim();

export function ContactForm() {
  const { dict } = useContent();
  const { form } = dict.contact;
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handleChange =
    (key: keyof Fields) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      update(key, event.target.value);
    };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (fields.name.trim().length < 2) {
      next.name = `Preencha ${labelOf(form.namePlaceholder)}.`;
    }
    if (!emailPattern.test(fields.email.trim())) {
      next.email = "Introduza um email válido.";
    }
    if (!fields.subject) {
      next.subject = `Escolha ${labelOf(form.subjectPlaceholder)}.`;
    }
    if (fields.message.trim().length < 10) {
      next.message = `A ${labelOf(form.messagePlaceholder).toLowerCase()} deve ter pelo menos 10 caracteres.`;
    }
    if (fields.subject === "booking") {
      if (!fields.phone.trim()) {
        next.phone = `Preencha ${labelOf(form.bookingFields.phone)}.`;
      }
      if (!fields.eventType.trim()) {
        next.eventType = `Preencha ${labelOf(form.bookingFields.eventType)}.`;
      }
      if (!fields.eventDate) {
        next.eventDate = `Preencha ${labelOf(form.bookingFields.eventDate)}.`;
      }
      if (!fields.location.trim()) {
        next.location = `Preencha ${labelOf(form.bookingFields.location)}.`;
      }
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          subject: fields.subject,
          message: fields.message.trim(),
          website: fields.website,
          ...(fields.subject === "booking"
            ? {
                phone: fields.phone.trim(),
                eventType: fields.eventType.trim(),
                eventDate: fields.eventDate,
                location: fields.location.trim(),
              }
            : {}),
        }),
      });

      let payload: { ok?: boolean; error?: string } | null = null;
      try {
        payload = (await response.json()) as {
          ok?: boolean;
          error?: string;
        };
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setServerError(payload?.error || form.errorMessage);
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setServerError(form.errorMessage);
    }
  };

  const reset = () => {
    setFields(initialFields);
    setErrors({});
    setServerError("");
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
          <CircleCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base">
          {form.successMessage}
        </p>
        <ButtonElement type="button" variant="ghost" onClick={reset}>
          Enviar outra mensagem
        </ButtonElement>
      </div>
    );
  }

  const selectedLabel = form.subjects.find(
    (subject) => subject.value === fields.subject,
  )?.label;

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      {status === "error" ? (
        <p
          role="alert"
          className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300"
        >
          {serverError}
        </p>
      ) : null}

      <div>
        <label htmlFor="contact-name" className="sr-only">
          {form.namePlaceholder}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={form.namePlaceholder}
          value={fields.name}
          onChange={handleChange("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={inputClass}
        />
        {errors.name ? (
          <p id="contact-name-error" className="mt-1 text-xs text-red-400">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-email" className="sr-only">
          {form.emailPlaceholder}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={form.emailPlaceholder}
          value={fields.email}
          onChange={handleChange("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={inputClass}
        />
        {errors.email ? (
          <p id="contact-email-error" className="mt-1 text-xs text-red-400">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-subject" className="sr-only">
          {form.subjectPlaceholder}
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={fields.subject}
          onChange={handleChange("subject")}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          className={inputClass}
        >
          <option value="" className="bg-ink text-white">
            {form.subjectPlaceholder}
          </option>
          {form.subjects.map((subject) => (
            <option
              key={subject.value}
              value={subject.value}
              className="bg-ink text-white"
            >
              {subject.label}
            </option>
          ))}
        </select>
        {errors.subject ? (
          <p id="contact-subject-error" className="mt-1 text-xs text-red-400">
            {errors.subject}
          </p>
        ) : null}
      </div>

      {fields.subject === "booking" ? (
        <div className="grid gap-4 rounded-xl border border-line bg-ink/40 p-4 sm:grid-cols-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold sm:col-span-2">
            {selectedLabel}
          </p>
          <div>
            <label htmlFor="contact-booking-phone" className="sr-only">
              {form.bookingFields.phone}
            </label>
            <input
              id="contact-booking-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder={form.bookingFields.phone}
              value={fields.phone}
              onChange={handleChange("phone")}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={
                errors.phone ? "contact-booking-phone-error" : undefined
              }
              className={inputClass}
            />
            {errors.phone ? (
              <p
                id="contact-booking-phone-error"
                className="mt-1 text-xs text-red-400"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="contact-booking-event-type" className="sr-only">
              {form.bookingFields.eventType}
            </label>
            <input
              id="contact-booking-event-type"
              name="eventType"
              type="text"
              placeholder={form.bookingFields.eventType}
              value={fields.eventType}
              onChange={handleChange("eventType")}
              aria-invalid={errors.eventType ? true : undefined}
              aria-describedby={
                errors.eventType
                  ? "contact-booking-event-type-error"
                  : undefined
              }
              className={inputClass}
            />
            {errors.eventType ? (
              <p
                id="contact-booking-event-type-error"
                className="mt-1 text-xs text-red-400"
              >
                {errors.eventType}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="contact-booking-event-date" className="sr-only">
              {form.bookingFields.eventDate}
            </label>
            <input
              id="contact-booking-event-date"
              name="eventDate"
              type="date"
              placeholder={form.bookingFields.eventDate}
              value={fields.eventDate}
              onChange={handleChange("eventDate")}
              aria-invalid={errors.eventDate ? true : undefined}
              aria-describedby={
                errors.eventDate
                  ? "contact-booking-event-date-error"
                  : undefined
              }
              className={inputClass}
            />
            {errors.eventDate ? (
              <p
                id="contact-booking-event-date-error"
                className="mt-1 text-xs text-red-400"
              >
                {errors.eventDate}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="contact-booking-location" className="sr-only">
              {form.bookingFields.location}
            </label>
            <input
              id="contact-booking-location"
              name="location"
              type="text"
              placeholder={form.bookingFields.location}
              value={fields.location}
              onChange={handleChange("location")}
              aria-invalid={errors.location ? true : undefined}
              aria-describedby={
                errors.location ? "contact-booking-location-error" : undefined
              }
              className={inputClass}
            />
            {errors.location ? (
              <p
                id="contact-booking-location-error"
                className="mt-1 text-xs text-red-400"
              >
                {errors.location}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor="contact-message" className="sr-only">
          {form.messagePlaceholder}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder={form.messagePlaceholder}
          value={fields.message}
          onChange={handleChange("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={`${inputClass} resize-y`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1 text-xs text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={fields.website}
        onChange={handleChange("website")}
        className="absolute -left-[9999px]"
      />

      <ButtonElement
        type="submit"
        variant="gold"
        className="w-full"
        disabled={status === "loading"}
      >
        {status === "loading"
          ? "A enviar..."
          : `${form.submitLabel} ▸`}
      </ButtonElement>
    </form>
  );
}

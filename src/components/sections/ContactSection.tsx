"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { useContent } from "@/i18n/provider";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

const rowClass =
  "group flex items-center gap-4 text-sm text-muted transition hover:text-gold-light sm:text-base";

const iconClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition group-hover:border-gold/60";

export function ContactSection() {
  const { dict } = useContent();
  const { contact } = dict;
  const { details } = contact;

  return (
    <section
      id="contacto"
      className="relative flex flex-col gap-8 overflow-hidden rounded-3xl border border-line/60 bg-surface/40 p-5 backdrop-blur-sm sm:p-7"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/imagens/imagem-05.jpeg)" }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/65" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/75"
      />

      <Reveal className="relative">
        <SectionHeading title={contact.title} subtitle={contact.subtitle} />
      </Reveal>

      <div className="relative grid items-start gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
        <Reveal delay={0.08} className="flex flex-col gap-4">
          {details.phone && details.phoneHref ? (
            <a href={details.phoneHref} className={rowClass}>
              <span className={iconClass}>
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>{details.phone}</span>
            </a>
          ) : null}
          {details.email ? (
            <a
              href={`mailto:${details.email}?subject=${encodeURIComponent(
                siteConfig.emailSubjectFallback,
              )}`}
              className={rowClass}
            >
              <span className={iconClass}>
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>{details.email}</span>
            </a>
          ) : null}
          <div className="group flex items-center gap-4 text-sm text-muted sm:text-base">
            <span className={iconClass}>
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{details.location}</span>
          </div>
          {details.instagram ? (
            <a
              href={details.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={rowClass}
            >
              <span className={iconClass}>
                <BrandIcon platform="instagram" className="h-5 w-5" />
              </span>
              <span>@laura__humba</span>
            </a>
          ) : null}
          {siteConfig.whatsappUrl ? (
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={rowClass}
            >
              <span className={iconClass}>
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>WhatsApp</span>
            </a>
          ) : null}
        </Reveal>

        <Reveal delay={0.16}>
          <div className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

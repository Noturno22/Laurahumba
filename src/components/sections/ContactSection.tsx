import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { siteContent } from "@/lib/content";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

const { contact } = siteContent;

const rowClass =
  "group flex items-center gap-4 text-sm text-muted transition hover:text-gold-light sm:text-base";

const iconClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition group-hover:border-gold/60";

export function ContactSection() {
  const { details } = contact;

  return (
    <section id="contacto" className="flex flex-col gap-8 rounded-3xl border border-line/60 bg-surface/40 p-5 backdrop-blur-sm sm:p-7">
      <Reveal>
        <SectionHeading title={contact.title} subtitle={contact.subtitle} />
      </Reveal>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto_1.2fr] lg:gap-10">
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

        <Reveal delay={0.12} className="hidden lg:block">
          <div className="relative h-80 w-56 overflow-hidden rounded-2xl border border-line xl:h-96 xl:w-64">
            <Image
              src="/hero.png"
              alt={siteContent.brand.name}
              fill
              sizes="(max-width: 1024px) 0vw, 224px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>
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

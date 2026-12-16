"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useContent, useLocalizedHref } from "@/i18n/provider";

export function PartnersSection() {
  const { dict } = useContent();
  const href = useLocalizedHref();
  const { partners } = dict;

  return (
    <section
      id="parceiros"
      className="relative overflow-hidden border-y border-line bg-surface/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 65% at 50% 0%, rgba(214,166,62,0.14), transparent 70%)",
        }}
      />
      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
          <Reveal>
            <SectionHeading title={partners.title} subtitle={partners.subtitle}>
              <Button href={href(partners.cta.href)} variant="outline">
                {partners.cta.label} ▸
              </Button>
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            {partners.items.length === 0 ? (
              <p className="text-center text-sm leading-relaxed text-muted sm:text-base">
                {dict.ui.partnersEmpty}
              </p>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
                {partners.items.map((partner) => {
                  const wordmark = (
                    <>
                      <span className="font-display font-bold uppercase tracking-[0.18em] text-white/85 text-lg transition group-hover:text-gold-light sm:text-xl">
                        {partner.name}
                      </span>
                      {partner.descriptor ? (
                        <span className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                          {partner.descriptor}
                        </span>
                      ) : null}
                    </>
                  );
                  return partner.url ? (
                    <a
                      key={partner.name}
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-1.5 text-center"
                    >
                      {wordmark}
                    </a>
                  ) : (
                    <div
                      key={partner.name}
                      className="group flex flex-col items-center gap-1.5 text-center"
                    >
                      {wordmark}
                    </div>
                  );
                })}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

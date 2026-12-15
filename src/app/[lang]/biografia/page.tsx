import type { Metadata } from "next";
import Image from "next/image";
import { siteContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Trophy, Music2, Play } from "lucide-react";

export const metadata: Metadata = {
  title: "Biografia",
  description:
    "Conheça a história de Laura Humba, cantora angolana de Luanda que leva a música angolana para o mundo com talento e voz única.",
  alternates: { canonical: "/biografia" },
  openGraph: {
    title: "Biografia | Laura Humba",
    description:
      "Conheça a história de Laura Humba, cantora angolana de Luanda.",
    url: "/biografia",
  },
};

const statIcons = { trophy: Trophy, music: Music2, play: Play };

export default function BiografiaPage() {
  const bio = siteContent.biography;

  return (
    <div className="bg-ink pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              Sobre a artista
            </span>
            <h1 className="font-display text-4xl font-bold text-gold-gradient sm:text-5xl">
              {bio.title}
            </h1>
            <div className="h-px w-24 hairline-gold" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-14">
          <Reveal>
            <div role="img" aria-label={bio.portraitAlt}>
              {bio.portrait ? (
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={bio.portrait}
                    alt={bio.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <MediaPlaceholder
                  label="Retrato oficial"
                  monogram={siteContent.brand.monogram}
                  aspect="aspect-[4/5]"
                  className="rounded-2xl"
                />
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="space-y-5">
              {bio.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-line bg-surface/70 p-6">
              <p className="font-display text-xl font-semibold uppercase leading-tight text-gold-gradient sm:text-2xl">
                {bio.quotePanel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Single «Toma Conta» com Jeje Almeida (2026), presença no
                YouTube e no Instagram — a história continua a ser escrita.
                Novos capítulos em breve.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="/#contacto" variant="gold">
                Entrar em Contacto <span aria-hidden="true">▸</span>
              </Button>
              <Button href="/#musica" variant="outline">
                Ver Discografia <span aria-hidden="true">▸</span>
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {bio.stats.map((stat) => {
            const Icon = statIcons[stat.icon];
            return (
              <Reveal key={stat.label} delay={0.05}>
                <div className="flex items-center gap-4 rounded-xl border border-line bg-surface/70 p-5">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-gold/10 text-gold"
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="font-display text-3xl leading-none text-gold-gradient">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-[11px] uppercase tracking-widest text-muted">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <SectionHeading
            title="A música que transforma"
            subtitle="Uma jornada de emoção, identidade e esperança — do palco de Luanda para o mundo."
            align="center"
          />
          <figure className="mx-auto mt-8 max-w-2xl text-center">
            <blockquote className="font-display text-2xl italic leading-snug text-gold-light sm:text-3xl">
              <span aria-hidden="true">“</span>
              {siteContent.hero.quote.text}
              <span aria-hidden="true">”</span>
            </blockquote>
            <figcaption className="mt-4 font-script text-2xl text-gold sm:text-3xl">
              {siteContent.hero.quote.author}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

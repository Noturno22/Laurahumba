"use client";

import { Music2, Play, Trophy } from "lucide-react";
import Image from "next/image";
import { useContent, useLocalizedHref } from "@/i18n/provider";
import type { StatIcon } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const statIcons: Record<StatIcon, typeof Trophy> = {
  trophy: Trophy,
  music: Music2,
  play: Play,
};

const waveHeights = Array.from({ length: 44 }, (_, i) =>
  Math.round(30 + 70 * Math.abs(Math.sin(i * 0.45) * Math.cos(i * 0.19))),
);

export function BiographySection() {
  const { dict } = useContent();
  const href = useLocalizedHref();
  const { biography: bio } = dict;

  return (
    <section
      id="biografia"
      aria-labelledby="biografia-title"
      className="relative bg-ink pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14"
    >
      <div aria-hidden="true" className="hairline-gold absolute inset-x-0 top-0 h-px" />
      <div aria-hidden="true" className="hairline-gold absolute inset-x-0 bottom-0 h-px" />

      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_auto_auto] lg:items-center lg:gap-8 xl:gap-14">
          <Reveal className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[45%] blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(214, 166, 62, 0.22), rgba(214, 166, 62, 0) 70%)",
              }}
            />
            <div
              role="img"
              aria-label={bio.portraitAlt}
              className="relative aspect-[1027/1449] overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <Image
                src={bio.portrait ?? "/imagens/imagem-01.jpeg"}
                alt={bio.portraitAlt}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 520px"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div id="biografia-title">
              <SectionHeading title={bio.title} />
            </div>
            <div className="mt-6 space-y-4">
              {bio.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-muted sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            <Button variant="outline" href={href(bio.cta.href)} className="mt-8">
              {bio.cta.label} <span aria-hidden="true">▸</span>
            </Button>
          </Reveal>

          <Reveal
            delay={0.2}
            className="flex flex-col justify-center gap-5 lg:self-stretch lg:border-l lg:border-line lg:pl-8 xl:pl-10"
          >
            {bio.stats.map((stat) => {
              const Icon = statIcons[stat.icon];
              return (
                <div key={stat.label} className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gold/10 text-gold"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-3xl font-bold leading-none text-white">{stat.value}</div>
                    <div className="mt-1.5 text-[11px] uppercase tracking-widest text-muted">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <Reveal
            delay={0.3}
            className="flex flex-col justify-center gap-6 lg:self-stretch lg:border-l lg:border-line lg:pl-8 xl:pl-10"
          >
            <p className="max-w-[15rem] font-display text-2xl font-semibold uppercase leading-tight text-gold-gradient sm:text-3xl">
              {bio.quotePanel}
            </p>
            <div className="flex h-16 items-end justify-center gap-[3px]" aria-hidden="true">
              {waveHeights.map((height, index) => (
                <span
                  key={index}
                  className="w-px flex-none origin-bottom rounded-full bg-gold/70 sm:w-0.5"
                  style={{
                    height: `${height}%`,
                    animation: `waveform 1.6s ease-in-out ${index * 0.05}s infinite`,
                  }}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

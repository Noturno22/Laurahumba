"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useContent } from "@/i18n/provider";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const stageLights = [
  "radial-gradient(70% 55% at 70% 15%, rgba(5, 5, 5, 0.55), transparent 65%)",
  "radial-gradient(55% 45% at 25% 8%, rgba(5, 5, 5, 0.45), transparent 70%)",
  "radial-gradient(50% 45% at 88% 85%, rgba(214, 166, 62, 0.28), transparent 70%)",
  "radial-gradient(120% 100% at 50% 50%, transparent 30%, rgba(5, 5, 5, 0.92) 100%)",
].join(", ");

const photoFade = [
  "linear-gradient(rgba(5, 5, 5, 0.3), rgba(5, 5, 5, 0.3))",
  "linear-gradient(270deg, rgba(5, 5, 5, 0.5) 0%, rgba(5, 5, 5, 0.14) 24%, rgba(5, 5, 5, 0) 42%)",
  "linear-gradient(90deg, #050505 0%, rgba(5, 5, 5, 0.94) 14%, rgba(5, 5, 5, 0.52) 36%, rgba(5, 5, 5, 0.12) 62%, rgba(5, 5, 5, 0) 82%)",
  "linear-gradient(180deg, rgba(5, 5, 5, 0.75) 0%, rgba(5, 5, 5, 0.18) 18%, rgba(5, 5, 5, 0) 55%, rgba(5, 5, 5, 0.55) 88%, rgba(5, 5, 5, 0.92) 100%)",
].join(", ");

const cornerGlow =
  "radial-gradient(45% 130% at 92% 100%, rgba(244, 207, 118, 0.5), rgba(214, 166, 62, 0.12) 45%, transparent 70%)";

export function HeroSection() {
  const { dict } = useContent();
  const { hero } = dict;

  const heroImages = hero.portrait
    ? [
        hero.portrait,
        "/imagens/imagem-08.jpeg",
        "/imagens/imagem-07.jpeg",
        "/imagens/imagem-11.jpeg",
      ]
    : [];

  const scriptLines = hero.scriptLines?.length
    ? hero.scriptLines
    : [hero.scriptLine];

  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % scriptLines.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [scriptLines.length]);

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-32 pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: stageLights }}
      />

      {heroImages.length ? (
        <>
          <div aria-hidden="true" className="absolute inset-0">
            <div
              className="hero-rotator__img hero-rotator__lead absolute inset-0"
              style={{
                animation: "hero-image-cycle 24s ease-in-out 0s infinite both",
              }}
            >
              <Image
                src={heroImages[0]}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-[center_15%]"
              />
              <div
                className="absolute inset-0"
                style={{ backgroundImage: photoFade }}
              />
              <div className="absolute inset-0 bg-ink/60 lg:hidden" />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-full lg:w-[70%]"
          >
            {heroImages.slice(1).map((src, i) => (
              <div
                key={src}
                className="hero-rotator__img absolute inset-0"
                style={{
                  animation: `hero-image-cycle 24s ease-in-out ${(i + 1) * 6}s infinite both`,
                }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover object-[center_15%]"
                />
                <div
                  className="absolute inset-0"
                  style={{ backgroundImage: photoFade }}
                />
                <div className="absolute inset-0 bg-ink/60 lg:hidden" />
              </div>
            ))}
          </div>
        </>
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: cornerGlow }}
      />

      <div className="container-x relative z-10 grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-4">
          <Reveal delay={0.05}>
            <h1
              id="inicio-title"
              className="font-display font-bold leading-[0.92] tracking-tight text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              <span className="block text-gold-gradient">{hero.titleLine1}</span>
              <span className="block text-white">{hero.titleLine2}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p
              key={slide}
              className="font-script text-4xl text-gold-light sm:text-5xl"
              style={{ animation: "hero-caption-in 0.6s ease-out both" }}
            >
              {scriptLines[slide]}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
              {hero.lead}
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                href={hero.primaryCta.href}
                variant="gold"
                className="px-7 py-3.5 text-sm font-bold"
              >
                <span aria-hidden="true">▶</span> {hero.primaryCta.label}
              </Button>
              <Button
                href={hero.secondaryCta.href}
                variant="outline-light"
                className="px-7 py-3.5 text-sm font-bold"
              >
                {hero.secondaryCta.label} <span aria-hidden="true">▾</span>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.45} className="hidden lg:mt-14 lg:flex lg:self-start lg:justify-end">
          <figure className="max-w-sm text-right">
            <blockquote className="font-script text-3xl leading-snug text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] xl:text-[2.1rem]">
              <span aria-hidden="true">“</span>
              {hero.quote.text}
              <span aria-hidden="true">”</span>
            </blockquote>
            <figcaption className="mt-4 flex flex-col items-end gap-1">
              <span className="font-script text-2xl text-white/95 xl:text-[1.7rem]">
                {hero.quote.author}
              </span>
              <svg
                aria-hidden="true"
                width="140"
                height="12"
                viewBox="0 0 140 12"
                fill="none"
                className="text-gold-light/80"
              >
                <path
                  d="M3 8.5C32 2.5 96 1.5 137 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="block h-16 w-full sm:h-24"
          style={{ filter: "drop-shadow(0 0 14px rgba(244, 207, 118, 0.55))" }}
        >
          <defs>
            <linearGradient id="hero-curve" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(214, 166, 62, 0.25)" />
              <stop offset="40%" stopColor="#d6a63e" />
              <stop offset="72%" stopColor="#f4cf76" />
              <stop offset="100%" stopColor="#f9e6b2" />
            </linearGradient>
          </defs>
          <path
            d="M0 24 C 380 88, 1000 78, 1440 10"
            fill="none"
            stroke="url(#hero-curve)"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </section>
  );
}

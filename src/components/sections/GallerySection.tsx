"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteContent } from "@/lib/content";
import type { GalleryItem } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const { gallery } = siteContent;

function GalleryMedia({ item, sizes }: { item: GalleryItem; sizes: string }) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    );
  }
  return (
    <MediaPlaceholder
      accent={item.accent}
      aspect="aspect-auto"
      monogram="LH"
      className="h-full w-full"
    />
  );
}

export function GallerySection() {
  const [index, setIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const total = gallery.items.length;

  const step = (direction: number) => {
    setIndex((current) => {
      if (current === null) return current;
      return (current + direction + total) % total;
    });
  };

  useEffect(() => {
    if (index === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const move = (direction: number) => {
      setIndex((current) => {
        if (current === null) return current;
        return (current + direction + total) % total;
      });
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [index, total]);

  const active = index !== null ? gallery.items[index] : null;

  return (
    <section id="galeria" className="flex flex-col gap-6 rounded-3xl border border-line/60 bg-surface/40 p-5 backdrop-blur-sm sm:p-7">
      <Reveal>
        <SectionHeading title={gallery.title} subtitle={gallery.subtitle}>
          <Button href={gallery.cta.href} variant="outline">
            {gallery.cta.label} ▸
          </Button>
        </SectionHeading>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {gallery.items.map((item, itemIndex) => (
            <button
              key={`${item.alt}-${itemIndex}`}
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`Abrir imagem: ${item.caption ?? item.alt}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line transition hover:ring-2 hover:ring-gold/60"
            >
              <span className="absolute inset-0 block transition-transform duration-500 group-hover:scale-[1.02]">
                <GalleryMedia
                  item={item}
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 33vw"
                />
              </span>
              {item.caption ? (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-2 pt-6 text-[11px] uppercase tracking-widest text-white/80">
                  {item.caption}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </Reveal>

      {index !== null && active ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galeria de imagens"
          onClick={() => setIndex(null)}
        >
          <div
            className="flex w-full max-w-5xl flex-col gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                {index + 1} / {total}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIndex(null)}
                aria-label="Fechar"
                className="rounded-full border border-white/20 bg-black/60 p-2 text-white transition hover:text-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-surface sm:aspect-video">
              <GalleryMedia
                item={active}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 64rem"
              />
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Anterior"
                className="shrink-0 rounded-full border border-line bg-surface/80 p-2.5 text-gold transition hover:border-gold/60 hover:text-gold-light"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="min-w-0 flex-1 text-center text-sm text-muted">
                {active.caption ?? active.alt}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Seguinte"
                className="shrink-0 rounded-full border border-line bg-surface/80 p-2.5 text-gold transition hover:border-gold/60 hover:text-gold-light"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useContent } from "@/i18n/provider";
import type { GalleryItem } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function GalleryMedia({
  item,
  sizes,
  fit = "cover",
}: {
  item: GalleryItem;
  sizes: string;
  fit?: "cover" | "contain";
}) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={sizes}
        className={fit === "contain" ? "object-contain" : "object-cover"}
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
  const { dict } = useContent();
  const { gallery } = dict;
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
        <Carousel ariaLabel={gallery.title} className="-mx-1 px-1">
          {gallery.items.map((item, itemIndex) => (
            <button
              key={`${item.alt}-${itemIndex}`}
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`${dict.ui.openImage}: ${item.caption ?? item.alt}`}
              className="group relative aspect-[4/3] w-[74%] shrink-0 snap-start self-start overflow-hidden rounded-xl border border-line bg-surface transition hover:ring-2 hover:ring-gold/60 sm:w-[44%] lg:w-[30%] xl:w-[23%]"
            >
              <span className="absolute inset-0 block transition-transform duration-700 ease-out group-hover:scale-110">
                <GalleryMedia
                  item={item}
                  sizes="(max-width: 640px) 74vw, (max-width: 1024px) 30vw, 23vw"
                />
              </span>
              {item.caption ? (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-2 pt-6 text-[11px] uppercase tracking-widest text-white/80">
                  {item.caption}
                </span>
              ) : null}
            </button>
          ))}
        </Carousel>
      </Reveal>

      {index !== null && active
        ? createPortal(
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/95 p-4 py-8 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-label={dict.ui.galleryLabel}
              onClick={() => setIndex(null)}
            >
              <div
                className="my-auto flex w-full max-w-5xl flex-col gap-3 sm:gap-4"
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
                    aria-label={dict.ui.close}
                    className="rounded-full border border-white/20 bg-black/60 p-2 text-white transition hover:text-gold"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <div className="relative h-[55vh] max-h-[620px] w-full overflow-hidden rounded-2xl border border-line bg-black sm:h-[62vh]">
                  <GalleryMedia
                    item={active}
                    fit="contain"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 64rem"
                  />
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={dict.ui.prev}
                    className="shrink-0 rounded-full border border-line bg-surface/80 p-2.5 text-gold transition hover:border-gold/60 hover:text-gold-light"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <p className="min-w-0 flex-1 text-center text-xs text-muted sm:text-sm">
                    {active.caption ?? active.alt}
                  </p>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={dict.ui.next}
                    className="shrink-0 rounded-full border border-line bg-surface/80 p-2.5 text-gold transition hover:border-gold/60 hover:text-gold-light"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}

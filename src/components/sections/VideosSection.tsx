"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X, ChevronDown, ChevronUp } from "lucide-react";
import { siteContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useContent } from "@/i18n/provider";

const { videos } = siteContent;

type ActiveVideo = { id: string; title: string };

const INITIAL_COUNT = 6;

function thumbUrl(id: string) {
  return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
}

function VideoThumb({
  id,
  title,
  duration,
  className = "",
}: {
  id: string;
  title: string;
  duration?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-xl border border-line bg-surface ${className}`}
    >
      {id ? (
        <Image
          src={thumbUrl(id)}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover"
        />
      ) : (
        <MediaPlaceholder
          aspect="aspect-auto"
          monogram="LH"
          className="h-full w-full"
        />
      )}
      {duration ? (
        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-medium text-white">
          {duration}
        </span>
      ) : null}
    </div>
  );
}

export function VideosSection() {
  const { dict } = useContent();
  const [active, setActive] = useState<ActiveVideo | null>(null);
  const [expanded, setExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active]);

  const featuredId =
    typeof videos.featured.youtubeId === "string"
      ? videos.featured.youtubeId.trim()
      : "";

  const visibleItems = expanded
    ? videos.items
    : videos.items.slice(0, INITIAL_COUNT);
  const hiddenCount = videos.items.length - INITIAL_COUNT;

  const playClasses =
    "flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_30px_-8px_rgba(214,166,62,0.7)] transition duration-300 hover:scale-105 hover:bg-gold-light";

  return (
    <section id="videos" className="flex flex-col gap-6 rounded-3xl border border-line/60 bg-surface/40 p-5 backdrop-blur-sm sm:p-7">
      <Reveal>
        <SectionHeading title={videos.title} subtitle={videos.subtitle}>
          <Button
            href={videos.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            {videos.cta.label} ›
          </Button>
        </SectionHeading>
      </Reveal>

      <Reveal delay={0.08}>
        <button
          type="button"
          className="group relative block w-full overflow-hidden rounded-2xl border border-line text-left"
          onClick={() =>
            featuredId &&
            setActive({ id: featuredId, title: videos.featured.title })
          }
          aria-label={`Reproduzir ${videos.featured.title}`}
        >
          <VideoThumb
            id={featuredId}
            title={videos.featured.title}
            duration={videos.featured.duration}
            className="rounded-2xl"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/40">
            <span className={playClasses}>
              <Play className="h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black via-black/70 to-transparent px-4 pb-3 pt-12">
            <span className="min-w-0 truncate font-display text-sm text-white sm:text-base">
              {videos.featured.title}
            </span>
            {videos.featured.duration ? (
              <span className="shrink-0 text-xs text-gold">
                {videos.featured.duration}
              </span>
            ) : null}
          </span>
        </button>
      </Reveal>

      <Reveal delay={0.14}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {visibleItems.map((item, index) => {
            const itemId =
              typeof item.youtubeId === "string" ? item.youtubeId.trim() : "";
            return (
              <button
                key={`${item.title}-${index}`}
                type="button"
                className="group flex flex-col text-left"
                onClick={() =>
                  itemId && setActive({ id: itemId, title: item.title })
                }
              >
                <VideoThumb
                  id={itemId}
                  title={item.title}
                  duration={item.duration}
                  className="transition group-hover:border-gold/50"
                />
                <span className="mt-1.5 line-clamp-2 text-xs leading-snug text-white/80 transition group-hover:text-gold-light sm:text-sm">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {hiddenCount > 0 || expanded ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mx-auto mt-4 flex items-center gap-2 rounded-full border border-line px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold transition hover:border-gold/60 hover:text-gold-light sm:text-sm"
          >
            {expanded ? (
              <>
                {dict.ui.showLess}
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                {dict.ui.showMore.replace("{count}", String(hiddenCount))}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        ) : null}
      </Reveal>

      {active ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setActive(null)}
              aria-label="Fechar"
              className="absolute -top-11 right-0 z-10 rounded-full border border-white/20 bg-black/80 p-2 text-white transition hover:text-gold sm:-top-12"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

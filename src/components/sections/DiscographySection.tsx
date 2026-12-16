"use client";

import Image from "next/image";
import { useContent } from "@/i18n/provider";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DiscographySection() {
  const { dict } = useContent();
  const { discography } = dict;

  return (
    <section
      id="musica"
      aria-labelledby="musica-title"
      className="bg-ink pt-10 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <Reveal className="min-w-0">
            <div id="musica-title">
              <SectionHeading title={discography.title} subtitle={discography.subtitle} />
            </div>
            <Button variant="outline" href={discography.cta.href} className="mt-7">
              {discography.cta.label} <span aria-hidden="true">▸</span>
            </Button>
          </Reveal>

          <Reveal delay={0.15} className="min-w-0">
            <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 scrollbar-none">
              {discography.albums.map((album) => {
                const media = album.cover ? (
                  <div className="relative aspect-square overflow-hidden rounded-xl ring-1 ring-transparent transition duration-300 group-hover:-translate-y-1 group-hover:ring-gold/50">
                    <Image
                      src={album.cover}
                      alt={dict.ui.albumCover.replace("{title}", album.title)}
                      fill
                      sizes="(max-width: 640px) 44vw, 208px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <MediaPlaceholder
                    aspect="aspect-square"
                    monogram={dict.brand.monogram}
                    accent={album.accent}
                    className="rounded-xl ring-1 ring-transparent transition duration-300 group-hover:-translate-y-1 group-hover:ring-gold/50"
                  />
                );
                const meta = (
                  <div className="mt-3">
                    <p className="truncate font-display text-lg text-white">{album.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-gold">
                      {album.type} • {album.year}
                    </p>
                  </div>
                );

                if (album.url) {
                  return (
                    <a
                      key={album.title}
                      href={album.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={album.title}
                      className="group block w-44 flex-none snap-start sm:w-52"
                    >
                      {media}
                      {meta}
                    </a>
                  );
                }

                return (
                  <div
                    key={album.title}
                    className="group w-44 flex-none snap-start sm:w-52"
                  >
                    {media}
                    {meta}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

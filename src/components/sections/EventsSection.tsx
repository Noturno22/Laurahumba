import { CalendarDays, MapPin } from "lucide-react";
import { siteContent } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

const { events } = siteContent;

export function EventsSection() {
  const cardClass =
    "group flex flex-col gap-3 rounded-2xl border border-line/70 bg-ink/70 p-4 backdrop-blur-sm transition hover:border-gold/60 hover:bg-ink/85 sm:p-5";

  return (
    <section
      id="eventos"
      aria-labelledby="eventos-title"
      className="relative overflow-hidden rounded-3xl border border-line/60 p-5 sm:p-7 lg:p-9"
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

      <div className="relative flex flex-col gap-6 sm:gap-8">
        <Reveal className="flex flex-col gap-1.5">
          <div id="eventos-title" className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold leading-tight text-gold-gradient sm:text-[1.7rem]">
              {events.title}
            </h2>
            <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
              {events.subtitle}
            </p>
          </div>
          <div aria-hidden="true" className="hairline-gold mt-3 h-px w-full" />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {events.items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-ink/60 p-6 text-center text-xs text-muted sm:col-span-2 sm:text-sm lg:col-span-3">
              Novas datas serão anunciadas em breve. Acompanhe o Instagram para
              não perder nenhum show.
            </div>
          ) : null}
          {events.items.map((item, index) => (
            <Reveal key={item.dateISO} delay={index * 0.06} className="h-full w-full">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cardClass} h-full`}
                >
                  <CardContent item={item} />
                </a>
              ) : (
                <div className={`${cardClass} h-full`}>
                  <CardContent item={item} />
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CardContent({ item }: { item: { dateISO: string; dateLabel: string; title: string; venue: string } }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <time
          dateTime={item.dateISO}
          className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold sm:text-[11px]"
        >
          {item.dateLabel}
        </time>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold transition group-hover:bg-gold/25">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div aria-hidden="true" className="h-px w-full bg-line/60" />

      <div className="flex flex-col gap-1">
        <span className="font-display text-sm leading-snug text-white sm:text-[15px]">
          {item.title}
        </span>
        <span className="flex items-center gap-1.5 text-[11px] leading-snug text-muted sm:text-xs">
          <MapPin className="h-3 w-3 shrink-0 text-gold/80" aria-hidden="true" />
          {item.venue}
        </span>
      </div>
    </>
  );
}

import { CalendarDays } from "lucide-react";
import { siteContent } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const { events } = siteContent;

export function EventsSection() {
  const cardClass =
    "flex items-start gap-4 rounded-2xl border border-line bg-surface/60 p-4 transition hover:border-gold/50 sm:p-5";

  return (
    <section id="eventos" className="flex flex-col gap-6 rounded-3xl border border-line/60 bg-surface/40 p-5 backdrop-blur-sm sm:p-7">
      <Reveal>
        <SectionHeading title={events.title} subtitle={events.subtitle} />
      </Reveal>
      <div className="flex flex-col gap-4">
        {events.items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface/40 p-6 text-center text-sm text-muted sm:p-8">
            Novas datas serão anunciadas em breve. Acompanhe o Instagram para
            não perder nenhum show.
          </div>
        ) : null}
        {events.items.map((item, index) => {
          const content = (
            <>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <time
                  dateTime={item.dateISO}
                  className="text-xs font-semibold uppercase tracking-widest text-gold"
                >
                  {item.dateLabel}
                </time>
                <span className="font-display text-base text-white sm:text-lg">
                  {item.title}
                </span>
                <span className="text-sm text-muted">{item.venue}</span>
              </span>
            </>
          );
          return (
            <Reveal key={item.dateISO} delay={index * 0.06} className="w-full">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${cardClass} hover:bg-surface`}
                >
                  {content}
                </a>
              ) : (
                <div className={cardClass}>{content}</div>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

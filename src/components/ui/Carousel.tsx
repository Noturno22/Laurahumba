"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
};

export function Carousel({ children, ariaLabel, className = "" }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const move = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(el.clientWidth * 0.8, 260),
      behavior: "smooth",
    });
  };

  const arrowClass =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-line bg-surface/90 p-2 text-gold backdrop-blur transition hover:border-gold/60 hover:text-gold-light sm:p-2.5";

  return (
    <div className="group/carousel relative">
      <div
        ref={trackRef}
        aria-label={ariaLabel}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 scrollbar-none ${className}`}
      >
        {children}
      </div>

      {!atStart ? (
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Anterior"
          className={`${arrowClass} -left-2 sm:-left-4`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}
      {!atEnd ? (
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Seguinte"
          className={`${arrowClass} -right-2 sm:-right-4`}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

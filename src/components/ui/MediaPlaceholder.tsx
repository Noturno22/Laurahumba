import type { ReactNode } from "react";

type Props = {
  label?: string;
  monogram?: string;
  accent?: string;
  className?: string;
  aspect?: string;
  children?: ReactNode;
};

export function MediaPlaceholder({
  label,
  monogram = "LH",
  accent = "#d6a63e",
  className = "",
  aspect = "aspect-[3/4]",
  children,
}: Props) {
  return (
    <div
      className={`relative overflow-hidden bg-surface ${aspect} ${className}`}
      style={{
        backgroundImage: `linear-gradient(155deg, ${accent}2e 0%, #111111 45%, #050505 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(70% 55% at 50% 30%, rgba(244,207,118,0.16), transparent 70%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span
          className="font-display text-5xl font-bold tracking-widest text-gold-gradient opacity-80 sm:text-6xl"
          aria-hidden="true"
        >
          {monogram}
        </span>
        {label ? (
          <span className="px-4 text-center text-[11px] uppercase tracking-[0.3em] text-muted/70">
            {label}
          </span>
        ) : null}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px hairline-gold" />
      {children}
    </div>
  );
}

import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  align = "left",
  as: Tag = "h2",
  className = "",
  children,
}: Props) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? (
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
          {eyebrow}
        </span>
      ) : null}
      <Tag className="font-display text-3xl font-bold leading-tight text-gold-gradient sm:text-4xl">
        {title}
      </Tag>
      {subtitle ? (
        <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}

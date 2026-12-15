import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "outline" | "outline-light" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  gold:
    "bg-gradient-to-r from-gold-light via-gold to-gold-deep text-ink px-6 py-3 text-sm shadow-[0_6px_24px_-8px_rgba(214,166,62,0.65)] hover:shadow-[0_10px_32px_-8px_rgba(214,166,62,0.85)] hover:brightness-110",
  outline:
    "border border-gold/70 text-gold-light px-6 py-3 text-sm hover:bg-gold/10 hover:border-gold-light",
  "outline-light":
    "border border-white/70 text-white px-6 py-3 text-sm hover:bg-white/10 hover:border-white",
  ghost:
    "text-muted px-4 py-2 text-sm hover:text-gold-light",
};

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type AnchorProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

function classesFor(variant: Variant, className?: string) {
  return [base, variants[variant], className].filter(Boolean).join(" ");
}

export function Button({
  variant = "gold",
  children,
  className,
  ...props
}: AnchorProps) {
  return (
    <a className={classesFor(variant, className)} {...props}>
      {children}
    </a>
  );
}

export function ButtonElement({
  variant = "gold",
  children,
  className,
  ...props
}: NativeButtonProps) {
  return (
    <button className={classesFor(variant, className)} {...props}>
      {children}
    </button>
  );
}

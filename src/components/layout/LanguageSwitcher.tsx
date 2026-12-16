"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  locales,
  localeFlags,
  localeNames,
  type Locale,
} from "@/i18n/config";
import { useContent } from "@/i18n/provider";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, dict } = useContent();
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (value: string) => {
    if (value === locale) return;
    if (!(locales as readonly string[]).includes(value)) return;

    document.cookie = `locale=${value}; path=/; max-age=31536000; samesite=lax`;
    const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
    router.push(`/${value}${rest}`);
  };

  return (
    <select
      value={locale}
      onChange={(event) => handleChange(event.target.value)}
      aria-label={dict.ui.langLabel}
      className={`cursor-pointer rounded-full border border-gold/40 bg-ink/80 px-2.5 py-1.5 text-xs font-medium text-white/90 outline-none transition hover:border-gold hover:text-gold-light ${className}`}
    >
      {locales.map((code: Locale) => (
        <option key={code} value={code} className="bg-ink text-white">
          {localeFlags[code]} {localeNames[code]}
        </option>
      ))}
    </select>
  );
}

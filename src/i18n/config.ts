export const locales = ["pt", "en", "fr", "es", "ln"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const localeNames: Record<Locale, string> = {
  pt: "Português",
  en: "English",
  fr: "Français",
  es: "Español",
  ln: "Lingala",
};

export const localeFlags: Record<Locale, string> = {
  pt: "🇵🇹",
  en: "🇬🇧",
  fr: "🇫🇷",
  es: "🇪🇸",
  ln: "🇨🇩",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

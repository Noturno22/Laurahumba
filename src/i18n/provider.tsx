"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { Locale } from "@/i18n/config";

type ContentContextValue = {
  locale: Locale;
  dict: Dictionary;
};

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({
  locale,
  dict,
  children,
}: ContentContextValue & { children: ReactNode }) {
  return (
    <ContentContext.Provider value={{ locale, dict }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

const EXTERNAL = /^(https?:)?\/\//;

export function useLocalizedHref(): (href: string) => string {
  const { locale } = useContent();
  const pathname = usePathname();
  const isHome = pathname === `/${locale}`;

  return (href: string) => {
    if (EXTERNAL.test(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return href;
    }
    if (href.startsWith("#")) {
      return isHome ? href : `/${locale}${href}`;
    }
    if (href.startsWith("/#")) {
      return isHome ? href.slice(1) : `/${locale}${href.slice(1)}`;
    }
    if (href === "/") {
      return `/${locale}`;
    }
    return `/${locale}${href}`;
  };
}

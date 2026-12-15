"use client";

import { createContext, useContext, type ReactNode } from "react";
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

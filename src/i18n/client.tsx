"use client";

import { createContext, useContext, type ReactNode } from "react";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";

type I18n = { lang: Locale; t: Dictionary; href: (path: string) => string };

const I18nContext = createContext<I18n | null>(null);

/** Gives Client Components the current language and its dictionary (sent once by the layout). */
export function I18nProvider({ lang, dict, children }: { lang: Locale; dict: Dictionary; children: ReactNode }) {
  return <I18nContext value={{ lang, t: dict, href: (path) => localeHref(lang, path) }}>{children}</I18nContext>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>.");
  return ctx;
}

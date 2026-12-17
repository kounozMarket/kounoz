import type { Metadata } from "next";
import { defaultLocale, htmlLang, isLocale, localeHref, locales } from "@/i18n/config";

/**
 * Canonical URL + hreflang links for a site path (D-31): each page declares its
 * French and Arabic versions so search engines serve the right language.
 */
export function alternates(path: string, lang: string): NonNullable<Metadata["alternates"]> {
  const current = isLocale(lang) ? lang : defaultLocale;
  return {
    canonical: localeHref(current, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [htmlLang[l], localeHref(l, path)])),
      "x-default": localeHref(defaultLocale, path),
    },
  };
}

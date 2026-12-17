import "server-only";
import { lang as rootLang } from "next/root-params";
import { defaultLocale, isLocale, localeHref, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}

/**
 * Current language in any Server Component (root param of app/[lang], D-31):
 * no prop drilling. `href` turns a site path into the URL for this language.
 */
export async function getI18n() {
  const value = await rootLang();
  const lang: Locale = isLocale(value) ? value : defaultLocale;
  return { lang, t: dictionaries[lang], href: (path: string) => localeHref(lang, path) };
}

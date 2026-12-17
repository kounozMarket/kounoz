/**
 * Languages (D-31). French is the default and keeps the original URLs
 * (/boutique, /produit/…); Arabic lives under /ar/… and renders right-to-left.
 * src/proxy.ts rewrites unprefixed URLs to the internal /fr segment.
 */
export const locales = ["fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Cookie holding the visitor's explicit language choice (set by the switcher). */
export const LOCALE_COOKIE = "km-lang";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function dirOf(lang: Locale): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** BCP 47 tag for <html lang> and Open Graph. */
export const htmlLang: Record<Locale, string> = { fr: "fr-MA", ar: "ar-MA" };

/** Internal site path ("/boutique", "/#engagements") → public URL for a language. */
export function localeHref(lang: Locale, href: string): string {
  if (lang === defaultLocale || !href.startsWith("/")) return href;
  if (href === "/") return `/${lang}`;
  if (href.startsWith("/#") || href.startsWith("/?")) return `/${lang}${href.slice(1)}`;
  return `/${lang}${href}`;
}

/** Public pathname → site path without the language prefix ("/ar/boutique" → "/boutique"). */
export function stripLocale(pathname: string): string {
  for (const l of locales) {
    if (pathname === `/${l}`) return "/";
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname || "/";
}

/** "{n} produits" style interpolation. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export function plural(forms: { one: string; other: string }, n: number): string {
  return fmt(n > 1 ? forms.other : forms.one, { n });
}

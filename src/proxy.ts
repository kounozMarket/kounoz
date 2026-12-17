import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, locales, type Locale } from "@/i18n/config";

/**
 * 1. Languages (D-31). Pages live in app/[lang]. French keeps the original URLs:
 *    "/boutique" is rewritten to the internal "/fr/boutique"; a public "/fr/…" URL
 *    redirects to its clean form. Arabic is served as is under "/ar/…".
 *    A visitor who picked Arabic with the switcher (cookie km-lang=ar) and opens a
 *    French URL is redirected to the Arabic one.
 *
 * 2. Maintenance mode (D-26). Runs on the Node.js runtime, so env vars are read at
 *    request time: switch on Hostinger without a code change (restart the app).
 *    - MAINTENANCE_MODE: "off" → site live. Anything else / unset → maintenance ON
 *      (default until launch).
 *    - MAINTENANCE_BYPASS_TOKEN: secret (≥ 12 chars). Opening any URL with
 *      `?preview=<token>` sets a cookie and shows the real site to that browser.
 *    Visitors get the maintenance page (in their language) with HTTP 503 + Retry-After.
 */
const COOKIE = "km-preview";
const MAINTENANCE = "/maintenance";

/** Language prefix of a public pathname, or null for French (unprefixed) URLs. */
function prefixOf(pathname: string): Locale | null {
  return locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? null;
}

function withoutPrefix(pathname: string, lang: Locale) {
  return pathname.slice(lang.length + 1) || "/";
}

/** Serve a page: Arabic as is, French through the internal /fr segment. */
function serve(request: NextRequest, lang: Locale, sitePath: string, init?: { status?: number }) {
  if (lang !== defaultLocale && !init) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${sitePath === "/" ? "" : sitePath}`;
  return NextResponse.rewrite(url, init);
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // WooCommerce webhooks must reach the site even during maintenance (signature-checked, D-29).
  if (pathname === "/api/revalidate") return NextResponse.next();

  const prefix = prefixOf(pathname);

  // "/fr/…" is internal only: clean public URL.
  if (prefix === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = withoutPrefix(pathname, prefix);
    return NextResponse.redirect(url, 308);
  }

  const lang: Locale = prefix ?? defaultLocale;
  const sitePath = prefix ? withoutPrefix(pathname, prefix) : pathname;
  const prefixFor = (l: Locale) => (l === defaultLocale ? "" : `/${l}`);

  const on = process.env.MAINTENANCE_MODE !== "off";
  const token = process.env.MAINTENANCE_BYPASS_TOKEN ?? "";
  const tokenValid = token.length >= 12;

  // Preview link: ?preview=<token> → set cookie, then redirect to the clean URL.
  if (on && tokenValid && searchParams.get("preview") === token) {
    const clean = request.nextUrl.clone();
    clean.searchParams.delete("preview");
    const res = NextResponse.redirect(clean);
    res.cookies.set(COOKIE, token, {
      httpOnly: true,
      secure: request.nextUrl.protocol === "https:",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }

  const bypass = !on || (tokenValid && request.cookies.get(COOKIE)?.value === token);

  // API routes are not localized; during maintenance they are closed (no orders).
  if (pathname.startsWith("/api/")) {
    return bypass ? NextResponse.next() : Response.json({ error: "Maintenance" }, { status: 503, headers: { "Retry-After": "86400" } });
  }

  if (!bypass) {
    if (sitePath === MAINTENANCE) return serve(request, lang, MAINTENANCE);
    const res = serve(request, lang, MAINTENANCE, { status: 503 });
    res.headers.set("Retry-After", "86400");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }

  // Site live (or preview): the maintenance page itself is not reachable.
  if (sitePath === MAINTENANCE) return NextResponse.redirect(new URL(prefixFor(lang) || "/", request.url));

  // Remembered Arabic choice on a French URL → same page in Arabic.
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (!prefix && saved && saved !== defaultLocale && locales.includes(saved as Locale)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${saved}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  return serve(request, lang, sitePath);
}

export const config = {
  // Everything except Next assets, image optimisation and files with an extension (icon.png, fonts…).
  matcher: ["/((?!_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)"],
};

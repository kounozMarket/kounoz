"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { LOCALE_COOKIE, localeHref, stripLocale, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { LanguageFlag } from "@/components/ui/LanguageFlag";

/**
 * FR ⇄ عربي switch (D-31). Opens the same page in the other language and
 * remembers the choice (cookie, 1 year) so French links lead back to Arabic.
 */
export function LanguageSwitch({ variant = "icon", onSwitch }: { variant?: "icon" | "row"; onSwitch?: () => void }) {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const other: Locale = lang === "ar" ? "fr" : "ar";
  const href = localeHref(other, stripLocale(pathname));

  function remember(e: MouseEvent<HTMLAnchorElement>) {
    document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
    onSwitch?.();
    // Keep the query string (e.g. the thank-you page key ?cle=) and the #section.
    const { search, hash } = window.location;
    if (search || hash) {
      e.preventDefault();
      window.location.assign(href + search + hash);
    }
  }

  if (variant === "row") {
    return (
      <Link
        href={href}
        hrefLang={other}
        lang={other}
        onClick={remember}
        className="flex items-center justify-between rounded-2xl border border-line bg-surface/60 px-5 py-4 font-bold transition-colors active:bg-surface"
      >
        <span className="flex items-center gap-3">
          <LanguageFlag lang={other} className="size-5" />
          {t.language.name}
        </span>
        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-line-strong px-2 text-sm">
          {t.language.short}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      onClick={remember}
      aria-label={t.language.switchTo}
      title={t.language.name}
      className="inline-flex size-10 items-center justify-center gap-2 rounded-full border border-line-strong text-sm sm:w-auto sm:ps-2.5 sm:pe-3.5 font-bold text-text transition-[border-color,color,background-color] duration-300 hover:border-accent-line hover:bg-accent-soft hover:text-accent"
    >
      <LanguageFlag lang={other} className="size-5" />
      <span className="hidden sm:inline">{t.language.short}</span>
    </Link>
  );
}

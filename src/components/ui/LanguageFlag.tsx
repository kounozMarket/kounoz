import type { Locale } from "@/i18n/config";

/**
 * Round language markers for the FR / AR switch (D-31): France flag for French,
 * Morocco flag (red, green pentagram) for Arabic. Decorative: the link carries the label.
 */
export function LanguageFlag({ lang, className = "size-5" }: { lang: Locale; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`flex-none rounded-full ring-1 ring-line-strong ${className}`}>
      <defs>
        <clipPath id={`flag-${lang}`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${lang})`}>
        {lang === "fr" ? (
          <>
            <rect width="8" height="24" fill="#0055A4" />
            <rect x="8" width="8" height="24" fill="#FFFFFF" />
            <rect x="16" width="8" height="24" fill="#EF4135" />
          </>
        ) : (
          <>
            <rect width="24" height="24" fill="#C1272D" />
            <path
              d="M12 6.5 15.23 16.45 6.77 10.3h10.46L8.77 16.45Z"
              fill="none"
              stroke="#006233"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </>
        )}
      </g>
    </svg>
  );
}

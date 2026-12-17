# Batch 08: bilingual site, French + Arabic (RTL)

Status: **done, to be checked in a browser**. Date: 2026-12-16. Decision: D-31 (supersedes D-15).

## What changed
- **Routing**: every page moved to `src/app/[lang]/` (root layout there). `src/proxy.ts` rewrites unprefixed URLs to `/fr/…` (French keeps its URLs), serves `/ar/…` as is, redirects a public `/fr/…` to the clean URL (308), and redirects French URLs to Arabic when the cookie `km-lang=ar` is set. Maintenance (D-26) now serves `/fr|ar/maintenance` in the visitor's language; `/api/revalidate` still bypasses it; other `/api/*` answer 503 JSON during maintenance (as before, no orders).
- **`<html lang dir>`**: `fr-MA` / `ltr`, `ar-MA` / `rtl`. Unknown paths → `[lang]/[...missing]` → localized `not-found.tsx`.
- **i18n core** `src/i18n/`: `config.ts` (locales, `localeHref`, `stripLocale`, `fmt`, `plural`), `dictionaries/fr.ts` + `ar.ts` (same keys, typed), `server.ts` (`getI18n()` via `next/root-params`, `getDictionary`), `client.tsx` (`I18nProvider` / `useI18n`), `metadata.ts` (canonical + hreflang).
- **`siteConfig`** keeps ids, links and invariant data only; all wording is in the dictionaries.
- **Language switch** `LanguageSwitch.tsx`: « ع » / « FR » round button in the header (≥ sm), full row in the mobile menu. Same page in the other language; keeps `?query` and `#hash`; sets the cookie.
- **RTL**: physical classes replaced by logical ones (ps/pe, start/end, text-start/end, ms). `ArrowRightIcon` flips in RTL; button/card arrow nudges and rotations mirrored. `globals.css`: Readex Pro first, letter-spacing 0 (Arabic letters are joined), taller line-height on headings and `.intro-line`, underline sweep from the right. Phone input, phone number on thank-you page, e-mail and social handles stay LTR. Prices keep Latin digits (`1 299 درهم`); Arabic-Indic digits typed in the phone field are accepted.
- **Products**: `getProducts(lang)` / `getProductBySlug(slug, lang)`. Arabic = WooCommerce ACF fields (product `nom_ar`, `description_ar`; category `nom_ar`) read from `acf` or `meta_data`; French fallback while empty. Plain-text ACF values get paragraphs (`autoParagraphs`). Links are localized.
- **Cart / checkout**: pages pass the catalogue in the page's language, so cart lines show the right names/prices whatever language they were added in. Orders send `lang`: API messages localized, thank-you redirect stays in the language, Woo order gets a visible meta « Langue du client : Arabe/Français ». Thank-you page shows product names in the page's language.
- **Legal pages**: `src/content/legal-ar.ts` (faithful translation, same `todo` markers); `legalContent[lang][id]`; `LegalPage id="…"`.
- `formatPrice` / `discountPercent` moved to `src/lib/price.ts` (callable from server pages).
- CLAUDE.md updated (language rules).

## For the client (WordPress)
Create an ACF field group:
- On **Products**: `nom_ar` (Text), `description_ar` (WYSIWYG or Textarea).
- On **Product categories**: `nom_ar` (Text), next to the existing `presentation` (keep "Show in REST API" on).
The current product names mix Arabic and French in one field (e.g. « باقة العناية الملكية… – Coffret Exclusif… »): move the Arabic part to `nom_ar` so each language shows only its own name (Q-22).

## Verification
- `npx tsc --noEmit`, `npm run lint`, `npm run build`: pass (fr + ar prerendered, 29 pages).
- Production server (curl): `/` and `/boutique` → `lang="fr-MA" dir="ltr"`; `/ar`, `/ar/boutique`, `/ar/produit/…` → `lang="ar-MA" dir="rtl"`; `/fr/boutique` → 308 `/boutique`; cookie `km-lang=ar` on `/boutique` → 307 `/ar/boutique`; `/maintenance` live → redirect home.
- `/api/commande` with invalid fields: Arabic errors with `lang: "ar"`, French otherwise (no order created).
- Found while testing, not changed: Next 16 sends 404 pages as an error shell that the browser fills in (same on the code before this batch).
- **No browser check yet**: look at `/ar` on a phone (header, hero, product page, order form, cart, legal pages) before going live.

## Next
- Browser check of the Arabic pages; client proofreading of the Arabic texts (Q-22); fill `nom_ar` / `description_ar` in WooCommerce.
- Google Sheets + Purchase events (see batch 05).

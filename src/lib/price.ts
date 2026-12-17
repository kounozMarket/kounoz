/**
 * Price helpers, usable on the server and in the browser.
 * French grouping ("1 047") in both languages: Moroccan prices use Latin digits,
 * also on Arabic pages. fr-MA would give "1.047" in some browsers.
 */
export const numberFormat = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** "1 299 DH" / "1 299 درهم" — for totals and summaries. Pass `t.common.currency`. */
export function formatPrice(value: number, currency: string) {
  return `${numberFormat.format(value)} ${currency}`;
}

/** Discount derived from the data (never typed by hand). */
export function discountPercent(price: number, compareAtPrice?: number) {
  return compareAtPrice !== undefined && compareAtPrice > price ? Math.round((1 - price / compareAtPrice) * 100) : 0;
}

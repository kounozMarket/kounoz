"use client";

import { stripLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { useCart, type CartProduct } from "@/lib/cart";
import type { SummaryLine } from "@/components/order/OrderSummary";

/**
 * Cart lines for display. The stored snapshot is in the language the product was
 * added in; `catalog` (current language, from the page) replaces it with fresh
 * names, categories, links and prices (D-31). Unknown ids keep their snapshot.
 */
export function useCartLines(catalog: CartProduct[] = []) {
  const cart = useCart();
  const { href } = useI18n();
  const byId = new Map(catalog.map((p) => [p.id, p]));
  const lines: SummaryLine[] = cart.lines.map((l) => ({
    product: byId.get(l.id) ?? { ...l.product, href: href(stripLocale(l.product.href)) },
    qty: l.qty,
  }));
  return { ...cart, lines };
}

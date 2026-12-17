"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { QtyStepper } from "@/components/order/QtyStepper";
import { formatPrice } from "@/lib/price";
import { CashIcon, ParcelCheckIcon, TruckIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { fmt } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { ProductThumb } from "@/components/product/ProductThumb";
import type { CartProduct } from "@/lib/cart";

export type SummaryLine = { product: CartProduct; qty: number };

const badgeIcons = { delivery: TruckIcon, cod: CashIcon, check: ParcelCheckIcon } as const;

export function subtotalOf(lines: SummaryLine[]) {
  return lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
}

/**
 * "Votre commande": lines, totals, payment method (COD only), reassurance.
 * Delivery fee is NOT specified (Q-04), so it shows "À confirmer" — never "gratuite".
 */
type OrderSummaryProps = {
  lines: SummaryLine[];
  /** Editable quantities (product page); read-only otherwise. */
  onQtyChange?: (id: string, qty: number) => void;
  editHref?: string;
  children?: ReactNode;
  title?: string;
  /** Step number shown before the title (checkout / product form). */
  step?: number;
};

export function OrderSummary({ lines, onQtyChange, editHref, children, title, step }: OrderSummaryProps) {
  const { t } = useI18n();
  const cur = t.common.currency;
  const subtotal = subtotalOf(lines);

  return (
    <div className="card rounded-[1.75rem] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-3 text-xs font-bold tracking-[0.14em] uppercase">
          {step ? (
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent-soft text-[0.6875rem] text-accent">{step}</span>
          ) : null}
          {title ?? t.summary.title}
        </h2>
        {editHref ? (
          <Link href={editHref} className="text-xs font-semibold text-accent hover:underline">
            {t.summary.edit}
          </Link>
        ) : null}
      </div>

      <ul className="mt-5 divide-y divide-line">
        {lines.map(({ product, qty }) => (
          <li key={product.id} className="flex items-center gap-4 py-4 first:pt-0">
            <div className="relative flex-none">
              <ProductThumb media={product.media} className="size-16" />
              {!onQtyChange ? (
                <span className="absolute -end-2 -top-2 inline-flex size-6 items-center justify-center rounded-full bg-text text-[0.6875rem] font-bold text-bg">
                  {qty}
                </span>
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{product.name}</p>
              <p className="mt-0.5 text-xs text-muted">{fmt(t.summary.perUnit, { price: formatPrice(product.price, cur) })}</p>
              {onQtyChange ? (
                <div className="mt-2">
                  <QtyStepper size="sm" value={qty} onChange={(q) => onQtyChange(product.id, q)} />
                </div>
              ) : null}
            </div>
            <p className="text-sm font-bold whitespace-nowrap tabular-nums">{formatPrice(product.price * qty, cur)}</p>
          </li>
        ))}
      </ul>

      <dl className="mt-2 space-y-3 border-t border-line pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.summary.subtotal}</dt>
          <dd className="font-semibold tabular-nums">{formatPrice(subtotal, cur)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.summary.shipping}</dt>
          <dd className="font-semibold text-muted" data-placeholder="shipping-fee" title={t.summary.shippingTodo}>
            {t.summary.toConfirm}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <dt className="font-bold">
            {t.summary.total} <span className="text-xs font-medium text-muted">{t.summary.exclShipping}</span>
          </dt>
          <dd className="text-price font-extrabold tabular-nums text-accent">{formatPrice(subtotal, cur)}</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-accent-line bg-accent-soft/50 p-4">
        <span className="inline-flex size-9 flex-none items-center justify-center rounded-xl bg-accent-soft text-accent">
          <CashIcon className="size-5" />
        </span>
        <div className="text-sm">
          <p className="font-bold">{t.common.cod}</p>
          <p className="text-xs text-muted">{t.summary.noOnline}</p>
        </div>
      </div>

      {children ? <div className="mt-5">{children}</div> : null}

      <ul className="mt-5 space-y-2 text-xs text-muted">
        {siteConfig.reassurance.map((id) => {
          const Icon = badgeIcons[id];
          return (
            <li key={id} className="flex items-center gap-2.5">
              <Icon className="size-4 flex-none text-accent" />
              {t.reassurance[id]}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

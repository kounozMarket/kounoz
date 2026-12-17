"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRightIcon, BagIcon } from "@/components/ui/icons";

export function EmptyCart() {
  const { t, href } = useI18n();
  return (
    <div className="card mx-auto flex max-w-lg flex-col items-center rounded-[2rem] px-6 py-14 text-center">
      <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <BagIcon className="size-8" />
      </span>
      <h2 className="mt-6 text-h3">{t.cart.emptyTitle}</h2>
      <p className="mt-2 max-w-xs text-sm text-muted">{t.cart.emptyText}</p>
      <Link href={href("/boutique")} className={buttonClasses("primary", "mt-8 w-full sm:w-auto")}>
        {t.common.viewShop}
        <ArrowRightIcon />
      </Link>
    </div>
  );
}

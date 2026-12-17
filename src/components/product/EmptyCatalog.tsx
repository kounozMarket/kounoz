import { BagIcon } from "@/components/ui/icons";
import { getI18n } from "@/i18n/server";

/** Shown when WooCommerce has no published product (or is unreachable). */
export async function EmptyCatalog() {
  const { t } = await getI18n();
  return (
    <div className="card mx-auto flex max-w-lg flex-col items-center rounded-[2rem] px-6 py-14 text-center">
      <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-accent-soft text-accent">
        <BagIcon className="size-8" />
      </span>
      <p className="mt-6 text-h3">{t.catalog.emptyTitle}</p>
      <p className="mt-2 max-w-xs text-sm text-muted">{t.catalog.emptyText}</p>
    </div>
  );
}

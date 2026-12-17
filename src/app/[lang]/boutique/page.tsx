import type { Metadata } from "next";
import { PageHeader } from "@/components/page/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { CashIcon, ParcelCheckIcon, TruckIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { EmptyCatalog } from "@/components/product/EmptyCatalog";
import { getProducts } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { isLocale, plural } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { alternates } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/boutique">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "fr");
  return { title: t.shop.title, description: t.shop.description, alternates: alternates("/boutique", lang) };
}

const badgeIcons = { delivery: TruckIcon, cod: CashIcon, check: ParcelCheckIcon } as const;

/**
 * Catalogue page — WooCommerce products (D-27), refreshed every 5 minutes.
 * Masonry columns: each card keeps its product ratio, no forced square crops.
 */
export const revalidate = 300;

export default async function BoutiquePage({ params }: PageProps<"/[lang]/boutique">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const products = await getProducts(lang);
  const count = products.length;

  return (
    <>
      <PageHeader
        eyebrow={t.shop.title}
        title={
          <>
            {t.shop.titleA} <span className="text-gold">{t.shop.titleB}</span>
          </>
        }
        intro={t.shop.intro}
      />

      <div className="container-site pb-section lg:pb-section-lg">
        {/* Toolbar */}
        <div className="card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="font-bold">{plural(t.shop.count, count)}</span>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted">
            {siteConfig.reassurance.slice(0, 2).map((id) => {
              const Icon = badgeIcons[id];
              return (
                <li key={id} className="inline-flex items-center gap-2">
                  <Icon className="size-4 text-accent" />
                  {t.reassurance[id]}
                </li>
              );
            })}
          </ul>
        </div>

        {count ? null : (
          <div className="mt-8">
            <EmptyCatalog />
          </div>
        )}

        <Reveal className="mt-6 columns-2 gap-3 sm:gap-5 lg:mt-10 lg:columns-3 lg:gap-8 [&>article]:mb-8 sm:[&>article]:mb-10 lg:[&>article]:mb-12">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              layout="grid"
              sizes="(min-width: 1024px) 30vw, 48vw"
            />
          ))}
        </Reveal>
      </div>
    </>
  );
}

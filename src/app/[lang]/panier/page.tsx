import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartView } from "@/components/order/CartView";
import { PageHeader } from "@/components/page/PageHeader";
import { isLocale } from "@/i18n/config";
import { alternates } from "@/i18n/metadata";
import { getDictionary } from "@/i18n/server";
import { getProducts } from "@/lib/catalog";
import { toCartProduct } from "@/lib/cart-product";

// The catalogue gives the cart fresh names/prices in this page's language (D-31).
export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/[lang]/panier">): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDictionary(isLocale(lang) ? lang : "fr").cart.title, alternates: alternates("/panier", lang) };
}

export default async function CartPage({ params }: PageProps<"/[lang]/panier">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const catalog = (await getProducts(lang)).map(toCartProduct);

  return (
    <>
      <PageHeader
        eyebrow={t.cart.title}
        title={
          <>
            {t.cart.titleA} <span className="text-gold">{t.cart.titleB}</span>
          </>
        }
      />
      <div className="container-site pb-section lg:pb-section-lg">
        <CartView catalog={catalog} />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckoutView } from "@/components/order/CheckoutView";
import { PageHeader } from "@/components/page/PageHeader";
import { isLocale } from "@/i18n/config";
import { alternates } from "@/i18n/metadata";
import { getDictionary } from "@/i18n/server";
import { getProducts } from "@/lib/catalog";
import { toCartProduct } from "@/lib/cart-product";

// The catalogue gives the cart fresh names/prices in this page's language (D-31).
export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/[lang]/commande">): Promise<Metadata> {
  const { lang } = await params;
  return { title: getDictionary(isLocale(lang) ? lang : "fr").checkout.title, alternates: alternates("/commande", lang) };
}

export default async function CheckoutPage({ params }: PageProps<"/[lang]/commande">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const catalog = (await getProducts(lang)).map(toCartProduct);

  return (
    <>
      <PageHeader
        eyebrow={t.checkout.title}
        title={
          <>
            {t.checkout.titleA} <span className="text-gold">{t.checkout.titleB}</span>
          </>
        }
        intro={t.checkout.intro}
      />
      <div className="container-site pb-section lg:pb-section-lg">
        <CheckoutView catalog={catalog} />
      </div>
    </>
  );
}

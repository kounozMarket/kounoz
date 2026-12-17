import "server-only";
import { cache } from "react";
import { fmt, localeHref, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { autoParagraphs, cleanDescription, decodeEntities } from "@/lib/html";
import { wooConfigured, wooGet, type WooCategory, type WooProduct, type WpMedia } from "@/lib/woo";
import type { Presentation, ProductMedia, ProductSummary } from "@/types/product";

/**
 * Catalogue access point (D-27): WooCommerce products mapped to ProductSummary.
 * Data-driven only (D-12): presentation comes from the category's ACF field
 * `presentation` ("stage" | "studio"); default "studio". Image ratios come from
 * the real media dimensions. On any API failure the catalogue is empty (pages
 * show their empty states) so builds never break.
 *
 * Languages (D-31): French is WooCommerce's own name/description. Arabic comes
 * from ACF fields filled in WordPress — product `nom_ar`, `description_ar`,
 * category `nom_ar` — and falls back to the French text while a field is empty.
 */
const UNCATEGORIZED = new Set(["non-classe", "uncategorized"]);

function acfOf(cat: WooCategory | undefined) {
  const acf = cat?.acf;
  return acf && !Array.isArray(acf) ? (acf as { presentation?: string; nom_ar?: string }) : undefined;
}

function presentationOf(cat: WooCategory | undefined): Presentation {
  return acfOf(cat)?.presentation === "stage" ? "stage" : "studio";
}

/** A text field from the product's `acf` object (if exposed) or its public meta_data. */
function productField(p: WooProduct, key: string): string {
  const acf = p.acf && !Array.isArray(p.acf) ? p.acf[key] : undefined;
  const value = acf ?? p.meta_data?.find((m) => m.key === key)?.value;
  return typeof value === "string" ? value.trim() : "";
}

function toNumber(v: string) {
  const n = Number.parseFloat(v);
  return Number.isFinite(n) ? n : 0;
}

function mapProduct(
  p: WooProduct,
  lang: Locale,
  categories: Map<number, WooCategory>,
  sizes: Map<number, WpMedia>,
): ProductSummary {
  const t = dictionaries[lang];
  const ar = lang === "ar";
  const name = (ar && decodeEntities(productField(p, "nom_ar"))) || decodeEntities(p.name);
  const catRef = p.categories.find((c) => !UNCATEGORIZED.has(c.slug)) ?? p.categories[0];
  const cat = catRef ? categories.get(catRef.id) : undefined;
  const catName = (ar && acfOf(cat)?.nom_ar?.trim()) || (catRef ? decodeEntities(catRef.name) : "");
  const price = toNumber(p.price);
  const regular = toNumber(p.regular_price);

  const media: ProductMedia[] = p.images.map((img, i) => {
    const d = sizes.get(img.id)?.media_details;
    const ratio = d?.width && d?.height ? d.width / d.height : 1;
    // WordPress alt text is French: in Arabic the product name is the better alt.
    const alt = (!ar && img.alt) || (i === 0 ? name : fmt(t.catalog.imageView, { name, n: i + 1 }));
    return { src: img.src, ratio, alt };
  });
  const main = media[0] ?? { ratio: 1, alt: t.catalog.imageSoon };
  const arHtml = ar ? cleanDescription(autoParagraphs(productField(p, "description_ar"))) : "";
  const html = arHtml || cleanDescription(p.description || p.short_description || "");

  return {
    id: String(p.id),
    slug: p.slug,
    name,
    href: localeHref(lang, `/produit/${p.slug}`),
    category: { name: catName, presentation: presentationOf(cat) },
    price,
    compareAtPrice: p.on_sale && regular > price ? regular : undefined,
    media: main,
    gallery: media.slice(1),
    descriptionHtml: html || undefined,
    inStock: p.stock_status !== "outofstock",
  };
}

/** Raw WooCommerce data, fetched once per request whatever the language. */
const getRawCatalog = cache(async () => {
  if (!wooConfigured()) {
    console.warn("[catalog] WooCommerce not configured — empty catalogue.");
    return null;
  }
  try {
    const [products, categories] = await Promise.all([
      wooGet<WooProduct[]>("wc/v3/products?status=publish&per_page=100&orderby=menu_order&order=asc"),
      wooGet<WooCategory[]>("wc/v3/products/categories?per_page=100"),
    ]);
    const visible = products.filter((p) => p.catalog_visibility !== "hidden" && p.catalog_visibility !== "search");
    const ids = [...new Set(visible.flatMap((p) => p.images.map((i) => i.id)))];
    const media = ids.length
      ? await wooGet<WpMedia[]>(`wp/v2/media?include=${ids.join(",")}&per_page=100&_fields=id,media_details`, { auth: false }).catch(
          () => [] as WpMedia[],
        )
      : [];
    return {
      products: visible,
      categories: new Map(categories.map((c) => [c.id, c])),
      sizes: new Map(media.map((m) => [m.id, m])),
    };
  } catch (err) {
    console.error("[catalog] WooCommerce request failed:", err);
    return null;
  }
});

/** All visible, published products in one language (deduplicated per request). */
export const getProducts = cache(async (lang: Locale): Promise<ProductSummary[]> => {
  const raw = await getRawCatalog();
  return raw ? raw.products.map((p) => mapProduct(p, lang, raw.categories, raw.sizes)) : [];
});

export async function getProductBySlug(slug: string, lang: Locale): Promise<ProductSummary | undefined> {
  return (await getProducts(lang)).find((p) => p.slug === slug);
}

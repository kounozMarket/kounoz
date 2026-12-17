import type { CartProduct } from "@/lib/cart";
import type { ProductSummary } from "@/types/product";

/** Product without the heavy page-only fields (description, gallery), as the cart stores it. */
export function toCartProduct({ descriptionHtml: _d, gallery: _g, ...rest }: ProductSummary): CartProduct {
  void _d;
  void _g;
  return rest;
}

/**
 * Site-wide configuration.
 * Values marked PLACEHOLDER are not confirmed by the client yet
 * (see docs/decisions/decisions.md open questions) and must not be treated as final.
 */
export const siteConfig = {
  name: "KONOUZ MARKET",
  domain: "konouzmarket.com",
  /**
   * WhatsApp number in international format without "+" (e.g. 2126XXXXXXXX).
   * PLACEHOLDER: set NEXT_PUBLIC_WHATSAPP_NUMBER once the client provides it (Q-05).
   * While empty, the floating button renders in a non-functional placeholder state.
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",

  /*
   * All visible wording (labels, engagements, badges, addresses…) is translated in
   * src/i18n/dictionaries/{fr,ar}.ts (D-31). Here: ids, links and invariant data only.
   */

  /** Main navigation — items from the project owner. Labels: `t.nav[id]`. */
  mainNav: [
    { id: "home", href: "/" },
    { id: "engagements", href: "/#engagements" },
    { id: "shop", href: "/boutique" },
    { id: "about", href: "/a-propos" },
    { id: "contact", href: "/contact" },
  ],

  /** Required legal pages (CDC §6, D-10). Labels: `t.legalNav[id]`. Content: src/content/legal*.ts. */
  legalPages: [
    { id: "shipping", href: "/politique-de-livraison" },
    { id: "terms", href: "/conditions-generales" },
    { id: "returns", href: "/politique-de-retour" },
    { id: "privacy", href: "/politique-de-confidentialite" },
  ],

  /** Official contact details (client, 2026-10-04). Address/activity text: `t.contact`. */
  contact: {
    company: "Konouz Market",
    postalCode: "10100",
    email: "contact@konouzmarket.com",
  },

  /** Official social accounts (client, 2026-10-11). Tracking params stripped. */
  social: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/marketkonouz" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1F9VkYAgim/" },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@konouzmarket" },
  ],

  /** "Nos engagements" (official client wording, D-30). Text: `t.engagements.items[id]`. */
  engagements: ["quality", "cod", "delivery", "support"],

  /** Confirmed reassurance badges (CDC §3, D-07). Text: `t.reassurance[id]`. */
  reassurance: ["delivery", "cod", "check"],
} as const;

export function whatsappHref(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

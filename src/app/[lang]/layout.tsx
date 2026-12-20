import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans, Readex_Pro } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { I18nProvider } from "@/i18n/client";
import { dirOf, htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { THEME_SCRIPT } from "@/lib/theme";
import "../globals.css";

// One clear, modern sans for the whole store (D-21). Variable font, French accents via latin-ext.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  display: "swap",
});

// Arabic pages (D-31): Readex Pro, a modern geometric Arabic sans that pairs with
// Plus Jakarta Sans. Not preloaded, so French pages never download it.
const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic"],
  weight: "variable",
  display: "swap",
  preload: false,
});

/**
 * Both languages are prebuilt. No `dynamicParams = false` here: it would be inherited
 * by /produit/[slug] and block products added in WooCommerce after the build.
 * An unknown language is rejected below (the proxy never produces one).
 */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return {
    metadataBase: new URL(`https://${siteConfig.domain}`),
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    // Placeholder: final SEO description to be supplied by the client.
    description: siteConfig.name,
    openGraph: { locale: isLocale(lang) ? htmlLang[lang].replace("-", "_") : undefined },
    // Keep the site out of search engines until launch.
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#111215",
  colorScheme: "dark light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // Dark by default (brand reference); a saved choice is applied before first paint (D-20).
    // dir="rtl" in Arabic: the whole layout mirrors through logical CSS (D-31).
    <html
      lang={htmlLang[lang]}
      dir={dirOf(lang)}
      data-theme="dark"
      suppressHydrationWarning
      className={`${jakarta.variable} ${readex.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2234724820726157');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2234724820726157&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <I18nProvider lang={lang} dict={getDictionary(lang)}>
          <SiteHeader />
          <main className="flex-1 pt-header">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/page/LegalPage";
import { legalContent } from "@/content/legal";
import { isLocale } from "@/i18n/config";
import { alternates } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/politique-de-retour">): Promise<Metadata> {
  const { lang } = await params;
  const page = legalContent[isLocale(lang) ? lang : "fr"].returns;
  return { title: page.title, description: page.intro, alternates: alternates("/politique-de-retour", lang) };
}

export default function Page() {
  return <LegalPage id="returns" />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Engagements } from "@/components/home/Engagements";
import { OrderSteps } from "@/components/page/OrderSteps";
import { PageHeader } from "@/components/page/PageHeader";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { notFound } from "next/navigation";
import { isLocale, localeHref } from "@/i18n/config";
import { alternates } from "@/i18n/metadata";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "fr");
  return { title: t.about.title, description: t.about.description, alternates: alternates("/a-propos", lang) };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const href = (path: string) => localeHref(lang, path);

  return (
    <>
      <PageHeader
        eyebrow={t.about.title}
        title={
          <span dir="ltr">
            KONOUZ <span className="text-gold">MARKET</span>
          </span>
        }
        intro={t.about.intro}
      />

      <section aria-label={t.about.brandBlock} className="container-site grid gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="card relative flex min-h-72 items-center justify-center overflow-hidden rounded-[2rem] p-10 lg:col-span-5 lg:min-h-96">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
          <Logo variant="full" className="relative h-28 w-auto lg:h-36" />
        </div>
        <div className="card flex flex-col justify-center gap-5 rounded-[2rem] p-6 sm:p-10 lg:col-span-7">
          <p className="eyebrow self-start">{t.about.missionEyebrow}</p>
          <h2 className="text-h2">
            {t.about.missionTitleA} <span className="text-gold">{t.about.missionTitleB}</span>
          </h2>
          <div className="space-y-4 leading-relaxed text-text/85">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <SocialLinks className="pt-1" />
        </div>
      </section>

      <Engagements title={t.about.whyTitle} />
      <OrderSteps />

      <section className="container-site pb-section lg:pb-section-lg">
        <div className="card flex flex-col items-start gap-6 rounded-[2rem] p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <h2 className="text-h2">
            {t.about.readyA} <span className="text-gold">{t.about.readyB}</span>
            {t.about.readyC}
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href={href("/boutique")} className={buttonClasses("primary", "w-full sm:w-auto")}>
              {t.common.viewShop}
              <ArrowRightIcon />
            </Link>
            <Link href={href("/contact")} className={buttonClasses("secondary", "w-full sm:w-auto")}>
              {t.common.contactUs}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

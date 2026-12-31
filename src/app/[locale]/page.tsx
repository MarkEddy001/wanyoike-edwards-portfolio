import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { JsonLd } from "@/components/site/JsonLd";
import { localizedPageMetadata } from "@/lib/i18n/seo";
import { isLocale } from "@/lib/i18n/locales";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return { robots: { index: false, follow: false } };
  }

  return localizedPageMetadata(locale, "home");
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <>
      {isLocale(locale) ? <JsonLd locale={locale} /> : null}
      <HomeClient />
    </>
  );
}

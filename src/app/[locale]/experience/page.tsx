import type { Metadata } from "next";
import ExperienceClient from "./ExperienceClient";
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

  return localizedPageMetadata(locale, "experience");
}

export default function ExperiencePage() {
  return <ExperienceClient />;
}

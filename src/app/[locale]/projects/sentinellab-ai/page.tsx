import type { Metadata } from "next";
import SentinelLabClient from "./SentinelLabClient";
import { englishOnlyPageMetadata } from "@/lib/i18n/seo";
import { isLocale } from "@/lib/i18n/locales";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const title = "SentinelLab AI — Defensive Security Project";
const description =
  "An offline defensive security-operations prototype exploring asset visibility, agent authentication, policy-controlled actions, structured security events and replayable Wazuh alert fixtures.";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return { robots: { index: false, follow: false } };
  }

  return englishOnlyPageMetadata(
    locale,
    "/projects/sentinellab-ai",
    title,
    description,
  );
}

export default function SentinelLabPage() {
  return <SentinelLabClient />;
}

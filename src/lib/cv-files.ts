import { supportedLanguages, type Locale } from "@/lib/i18n/locales";

export type CvKind = "ai" | "ict";

const translatedLocales = supportedLanguages
  .map((language) => language.code)
  .filter((code): code is Exclude<Locale, "en"> => code !== "en");

export function translatedCvPath(kind: CvKind, locale: Locale): string | null {
  if (locale === "en") return null;
  const stem = kind === "ai" ? "Wanyoike-Mark-AI-Engineer-CV" : "Wanyoike-Mark-ICT-Support-CV";
  return `/cv/translated/${stem}.${locale}.machine-translated.pdf`;
}

export function allTranslatedCvLinks(): Array<{
  locale: Exclude<Locale, "en">;
  kind: CvKind;
  href: string;
}> {
  return translatedLocales.flatMap((locale) =>
    (["ai", "ict"] as const).map((kind) => ({
      locale,
      kind,
      href: translatedCvPath(kind, locale) as string,
    })),
  );
}

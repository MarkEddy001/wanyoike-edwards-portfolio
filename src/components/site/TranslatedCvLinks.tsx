"use client";

import { Download } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getAdditionsCopy } from "@/components/i18n/additions-content";
import { supportedLanguages } from "@/lib/i18n/locales";
import { translatedCvPath } from "@/lib/cv-files";

export function TranslatedCvLinks() {
  const { t, locale } = useLanguage();
  const copy = getAdditionsCopy(locale);
  const currentAi = translatedCvPath("ai", locale);
  const currentIct = translatedCvPath("ict", locale);

  return (
    <div className="mt-4 space-y-3">
      {currentAi && currentIct ? (
        <div className="flex flex-wrap gap-3">
          <a href={currentAi} download className="pill-outline py-2.5">
            {copy.machineTranslatedAi} <Download size={14} />
          </a>
          <a href={currentIct} download className="pill-outline py-2.5">
            {copy.machineTranslatedIct} <Download size={14} />
          </a>
        </div>
      ) : (
        <p className="text-[12px] leading-6 text-muted">{copy.englishOriginals}</p>
      )}
      <p className="font-mono text-[9px] uppercase tracking-[.12em] text-muted">{copy.machineTranslatedNote}</p>
      <ul className="grid gap-1.5 sm:grid-cols-2">
        {supportedLanguages
          .filter((language) => language.code !== "en")
          .map((language) => {
            const ai = translatedCvPath("ai", language.code);
            const ict = translatedCvPath("ict", language.code);
            if (!ai || !ict) return null;
            return (
              <li key={language.code} className="text-[12px] text-muted">
                <span className="text-fg">{language.native}</span>
                {" · "}
                <a href={ai} download className="text-teal hover:text-fg">
                  {t("nav.aiSoftwareCv")}
                </a>
                {" · "}
                <a href={ict} download className="text-teal hover:text-fg">
                  {t("nav.ictSupportCv")}
                </a>
                <span className="ml-1 font-mono text-[9px] uppercase tracking-wider text-subtle">
                  {copy.machineTranslatedBadge}
                </span>
              </li>
            );
          })}
      </ul>
    </div>
  );
}

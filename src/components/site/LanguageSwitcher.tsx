"use client";

import { useState } from "react";
import { Check, Languages } from "lucide-react";
import { supportedLanguages, useLanguage } from "@/components/i18n/LanguageProvider";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const active = supportedLanguages.find((language) => language.code === locale) ?? supportedLanguages[0];

  return (
    <div className="language-switcher relative">
      <button
        type="button"
        className="language-switcher-trigger"
        aria-label={t("controls.language")}
        aria-expanded={open}
        aria-haspopup="menu"
        title={t("controls.language")}
        onClick={() => setOpen((value) => !value)}
      >
        <Languages size={16} />
        <span>{active.code.toUpperCase()}</span>
      </button>
      {open && (
        <div className="language-switcher-menu" role="menu" aria-label={t("controls.language")}>
          <div className="language-switcher-heading">{t("controls.language")}</div>
          {supportedLanguages.map((language) => (
            <button
              type="button"
              key={language.code}
              role="menuitemradio"
              aria-checked={locale === language.code}
              className="language-switcher-option"
              onClick={() => { setLocale(language.code); setOpen(false); }}
            >
              <span className="language-native">{language.native}</span>
              <span className="language-english">{language.label}</span>
              {locale === language.code && <Check size={14} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

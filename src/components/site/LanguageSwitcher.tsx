"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Languages } from "lucide-react";
import {
  supportedLanguages,
  useLanguage,
} from "@/components/i18n/LanguageProvider";

const languageOptions = [...supportedLanguages].sort((a, b) => a.label.localeCompare(b.label, "en", { sensitivity: "base" }));

export function LanguageSwitcher() {
  const { locale, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const active =
    supportedLanguages.find((language) => language.code === locale) ??
    supportedLanguages[0];

  function changeLanguage(nextLocale: (typeof supportedLanguages)[number]["code"]) {
    if (nextLocale === locale) {
      setOpen(false);
      return;
    }

    const segments = pathname.split("/");
    segments[1] = nextLocale;
    const nextPath = segments.join("/") || `/${nextLocale}`;

    setOpen(false);
    router.push(nextPath);
  }

  return (
    <div className="language-switcher relative" ref={rootRef}>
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
        <div
          className="language-switcher-menu"
          role="menu"
          aria-label={t("controls.language")}
        >
          <div className="language-switcher-heading">
            {t("controls.language")}
          </div>

          {languageOptions.map((language) => (
            <button
              type="button"
              key={language.code}
              role="menuitemradio"
              aria-checked={locale === language.code}
              className="language-switcher-option"
              onClick={() => changeLanguage(language.code)}
            >
              <span className="language-native">{language.native}</span>
              <span className="language-english">{language.label}</span>
              {locale === language.code && (
                <Check size={14} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

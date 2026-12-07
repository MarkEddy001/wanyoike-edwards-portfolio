"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getHomeControlsCopy } from "@/components/i18n/home-controls-content";

export function FloatingControls() {
  const { t, locale } = useLanguage();
  const copy = getHomeControlsCopy(locale);
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(true);

  useEffect(() => {
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowTop(window.scrollY > 320);
      setShowBottom(maxScroll - window.scrollY > 320);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside className="floating-site-controls fixed bottom-4 right-4 z-[70] flex flex-row items-center gap-1 rounded-full p-1.5 sm:bottom-5 sm:right-5" aria-label={copy.quickControls}>
      <LanguageSwitcher />
      <ThemeSwitcher className="!bg-transparent !p-0" />
      <div className="flex items-center gap-1">
        {showTop && (
          <button type="button" aria-label={t("controls.backToTop")} title={t("controls.backToTop")} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-elev-2 hover:text-fg">
            <ArrowUp size={16}/>
          </button>
        )}
        {showBottom && (
          <button type="button" aria-label={t("controls.goToBottom")} title={t("controls.goToBottom")} onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })} className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-elev-2 hover:text-fg">
            <ArrowDown size={16}/>
          </button>
        )}
      </div>
    </aside>
  );
}

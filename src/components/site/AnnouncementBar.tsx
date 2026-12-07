"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { LogoMark } from "./Logo";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getHomeUiCopy } from "@/components/i18n/home-ui-content";

export function AnnouncementBar() {
  const [isPaused, setIsPaused] = useState(false);
  const { locale } = useLanguage();
  const ui = getHomeUiCopy(locale);

  return (
    <div className="announcement-bar" role="region" aria-label={ui.announcementAria}>
      <div className="announcement-track-link">
        <a href="#contact" className="announcement-label" aria-label={ui.announcementContact}>
          <LogoMark className="h-[17px] w-[17px]" />
          <span>{ui.announcementLabel}</span>
        </a>
        <span className="announcement-marquee">
          <span className={`announcement-marquee-track ${isPaused ? "is-paused" : ""}`}>
            <span className="announcement-marquee-copy">{ui.announcementMarquee}</span>
            <span className="announcement-marquee-copy" aria-hidden="true">{ui.announcementMarquee}</span>
          </span>
        </span>
        <button
          type="button"
          className="announcement-pause"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? ui.announcementResume : ui.announcementPause}
          title={isPaused ? ui.announcementResume : ui.announcementPause}
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <span className="sr-only">{ui.announcementMarquee}</span>
    </div>
  );
}

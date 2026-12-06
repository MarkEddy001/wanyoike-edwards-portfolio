"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { LogoMark } from "./Logo";

const announcement =
  "MARK WANYOIKE — AVAILABLE FOR SELECT FREELANCE TECHNOLOGY PROJECTS · SOFTWARE DEVELOPMENT · IT SUPPORT · SYSTEMS & AUTOMATION";

export function AnnouncementBar() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="announcement-bar" role="region" aria-label="Professional availability">
      <div className="announcement-track-link">
        <a href="#contact" className="announcement-label" aria-label="Contact Mark Wanyoike about freelance technology projects">
          <LogoMark className="h-[17px] w-[17px]" />
          <span>AVAILABLE</span>
        </a>
        <span className="announcement-marquee">
          <span className={`announcement-marquee-track ${isPaused ? "is-paused" : ""}`}>
            <span className="announcement-marquee-copy">{announcement}</span>
            <span className="announcement-marquee-copy" aria-hidden="true">{announcement}</span>
          </span>
        </span>
        <button
          type="button"
          className="announcement-pause"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? "Resume scrolling announcement" : "Pause scrolling announcement"}
          title={isPaused ? "Resume announcement" : "Pause announcement"}
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <span className="sr-only">{announcement}</span>
    </div>
  );
}

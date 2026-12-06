import { LogoMark } from "./Logo";

const announcement =
  "MARK WANYOIKE — AVAILABLE FOR SELECT FREELANCE TECHNOLOGY PROJECTS · SOFTWARE DEVELOPMENT · IT SUPPORT · SYSTEMS & AUTOMATION";

export function AnnouncementBar() {
  return (
    <div className="announcement-bar" role="region" aria-label="Professional availability">
      <a href="#contact" className="announcement-track-link">
        <span className="announcement-label">
          <LogoMark className="h-[15px] w-[15px]" />
          <span>AVAILABLE</span>
        </span>
        <span className="announcement-marquee">
          <span className="announcement-marquee-track">
            <span className="announcement-marquee-copy">{announcement}</span>
            <span className="announcement-marquee-copy" aria-hidden="true">{announcement}</span>
          </span>
        </span>
        <span className="announcement-arrow" aria-hidden="true">↗</span>
      </a>
      <span className="sr-only">{announcement}</span>
    </div>
  );
}

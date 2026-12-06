"use client";

import { useEffect, useState, type TransitionEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Network,
  Pause,
  Play,
  Server,
} from "lucide-react";

type Technology = {
  readonly name: string;
  readonly icon: string | null;
};

function MicrosoftMark() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Microsoft" className="h-8 w-8" fill="currentColor">
      <rect x="1" y="1" width="10" height="10" />
      <rect x="13" y="1" width="10" height="10" />
      <rect x="1" y="13" width="10" height="10" />
      <rect x="13" y="13" width="10" height="10" />
    </svg>
  );
}

function TechnologyMark({ technology }: { technology: Technology }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (technology.name === "Microsoft") return <MicrosoftMark />;
  if (technology.name === "SQL") return <Database size={32} strokeWidth={1.7} />;
  if (technology.name === "Active Directory") return <Network size={32} strokeWidth={1.7} />;
  if (technology.name === "Hyper-V") return <Server size={32} strokeWidth={1.7} />;

  if (!technology.icon || imageFailed) {
    return <Code2 size={32} strokeWidth={1.7} aria-hidden="true" />;
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${technology.icon}`}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      onError={() => setImageFailed(true)}
    />
  );
}

const platformGroups = [
  {
    label: "APPLICATION DEVELOPMENT",
    range: "01—06",
    items: [
      { name: "Python", icon: "python" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    label: "PLATFORMS & INFRASTRUCTURE",
    range: "07—12",
    items: [
      { name: "Cisco", icon: "cisco" },
      { name: "Microsoft", icon: "microsoft" },
      { name: "SAP", icon: "sap" },
      { name: "Docker", icon: "docker" },
      { name: "SQL", icon: null },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    label: "SYSTEMS & AUTOMATION",
    range: "13—18",
    items: [
      { name: "Flask", icon: "flask" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Zapier", icon: "zapier" },
      { name: "Active Directory", icon: null },
      { name: "Hyper-V", icon: null },
    ],
  },
] as const;

export function LogoFlipShowcase() {
  const [activeFace, setActiveFace] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [fromFace, setFromFace] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setMotionAllowed(!motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);

    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!motionAllowed || isPaused) return;

    const flipInterval = window.setInterval(() => {
      setFromFace(activeFace);
      setActiveFace((activeFace + 1) % platformGroups.length);
      setIsFlipping(true);
    }, 6500);

    return () => window.clearInterval(flipInterval);
  }, [activeFace, isPaused, motionAllowed]);

  const selectFace = (nextFace: number) => {
    if (isFlipping || nextFace === activeFace) return;
    if (!motionAllowed) {
      setActiveFace(nextFace);
      setFromFace(nextFace);
      setIsFlipping(false);
      return;
    }
    setFromFace(activeFace);
    setActiveFace(nextFace);
    setIsFlipping(true);
  };

  const finishFlip = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || !isFlipping) return;
    setFromFace(activeFace);
    setIsFlipping(false);
  };

  const showPreviousFace = () => {
    selectFace((activeFace + platformGroups.length - 1) % platformGroups.length);
  };

  const showNextFace = () => {
    selectFace((activeFace + 1) % platformGroups.length);
  };

  const activeGroup = platformGroups[activeFace];
  const previousGroup = platformGroups[fromFace];

  return (
    <section aria-labelledby="platform-showcase-title" className="border-y border-line bg-elev/35 py-10 sm:py-14">
      <div className="container-narrow">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">TOOLS / TECHNOLOGY / PLATFORMS</p>
            <h2 id="platform-showcase-title" className="mt-2 font-display text-[clamp(1.55rem,4vw,2.25rem)] leading-tight tracking-[-.04em] text-fg">
              Technologies behind the work.
            </h2>
            <p className="mt-2 max-w-[590px] text-[12px] leading-6 text-muted">
              Eighteen technologies across application development, infrastructure, systems and automation.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="font-mono text-[9px] uppercase tracking-wider text-subtle">
              {motionAllowed ? (isPaused ? "AUTO-FLIP PAUSED" : "AUTO-FLIPPING · 6.5 SEC / FACE") : "MANUAL FLIP"}
            </span>
            <button
              type="button"
              className="showcase-control"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? "Resume technology showcase flipping" : "Pause technology showcase flipping"}
              title={isPaused ? "Resume flipping" : "Pause flipping"}
              disabled={!motionAllowed}
            >
              {isPaused || !motionAllowed ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[.13em] text-muted">{activeGroup.label}</p>
            <span className="font-mono text-[9px] text-subtle">{activeGroup.range} / 18</span>
          </div>
          <div className="flex items-center gap-1.5" aria-label={`Technology group ${activeFace + 1} of 3`}>
            {platformGroups.map((group, index) => (
              <span
                key={group.label}
                className={`showcase-progress-dot ${index === activeFace ? "is-active" : ""}`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div className="logo-flip-stage" aria-live="polite">
          <div
            className={`logo-flip-panel ${isFlipping && motionAllowed ? "is-flipping" : ""}`}
            onTransitionEnd={finishFlip}
          >
            <div className="logo-flip-face logo-flip-front">
              {previousGroup.items.map((technology) => (
                <div className="technology-showcase-card" key={technology.name}>
                  <span className="logo-brand-icon">
                    <TechnologyMark technology={technology} />
                  </span>
                  <span className="logo-card-name">{technology.name}</span>
                </div>
              ))}
            </div>
            <div className="logo-flip-face logo-flip-back">
              {activeGroup.items.map((technology) => (
                <div className="technology-showcase-card" key={technology.name}>
                  <span className="logo-brand-icon">
                    <TechnologyMark technology={technology} />
                  </span>
                  <span className="logo-card-name">{technology.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[10px] leading-5 text-muted">
            {motionAllowed ? "Each complete set flips as one panel. Pause or browse the groups at any time." : "Automatic flipping is off because reduced motion is enabled. Browse the groups manually."}
          </p>
          <div className="flex shrink-0 items-center gap-1.5">
            <button type="button" className="showcase-control" onClick={showPreviousFace} disabled={isFlipping} aria-label="Previous technology group" title="Previous group">
              <ChevronLeft size={15} />
            </button>
            <button type="button" className="showcase-control" onClick={showNextFace} disabled={isFlipping} aria-label="Next technology group" title="Next group">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-5 text-muted">
          A selection of technologies represented across my projects, learning and professional experience—not a list of client endorsements or formal vendor partnerships.
        </p>
      </div>
    </section>
  );
}

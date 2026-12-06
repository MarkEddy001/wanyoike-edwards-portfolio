"use client";

import { useEffect, useState } from "react";
import { Database } from "lucide-react";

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

const platformGroups = [
  {
    label: "CORE BUILD STACK",
    range: "01—06",
    items: [
      { name: "Python", icon: "python", category: "LANGUAGE", detail: "Backend services, automation scripts and practical AI workflows." },
      { name: "React", icon: "react", category: "INTERFACES", detail: "Component-driven interfaces for responsive web applications." },
      { name: "TypeScript", icon: "typescript", category: "LANGUAGE", detail: "Typed application code that makes larger interfaces easier to maintain." },
      { name: "Next.js", icon: "nextdotjs", category: "WEB PLATFORM", detail: "Full-stack web experiences, routing and production-ready portfolio builds." },
      { name: "FastAPI", icon: "fastapi", category: "BACKEND", detail: "Python APIs, service integrations and structured application endpoints." },
      { name: "GitHub", icon: "github", category: "DEVELOPMENT", detail: "Version control, collaboration and the source history behind project work." },
    ],
  },
  {
    label: "PLATFORMS & INFRASTRUCTURE",
    range: "07—12",
    items: [
      { name: "Cisco", icon: "cisco", category: "NETWORKING", detail: "Networking and cybersecurity foundations, supported by Cisco learning credentials." },
      { name: "Microsoft", icon: "microsoft", category: "SYSTEMS", detail: "Enterprise productivity, identity and IT support environments." },
      { name: "SAP", icon: "sap", category: "ENTERPRISE", detail: "Enterprise workflows and business-system support experience." },
      { name: "Docker", icon: "docker", category: "INFRASTRUCTURE", detail: "Container concepts for repeatable development and deployment environments." },
      { name: "SQL", icon: null, category: "DATA", detail: "Working with structured data, queries and application persistence." },
      { name: "Tailwind CSS", icon: "tailwindcss", category: "STYLING", detail: "Utility-first styling for consistent, responsive user interfaces." },
    ],
  },
] as const;

const platformCardCount = 12;

export function LogoFlipShowcase() {
  const [autoIndex, setAutoIndex] = useState(0);
  const [autoFlipped, setAutoFlipped] = useState(false);
  const [manualFlipped, setManualFlipped] = useState<string[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let flipBackTimeout: number | undefined;

    // Each card gets a five-second turn; its description remains visible for 2.2 seconds.
    const flipInterval = window.setInterval(() => {
      setAutoFlipped(true);
      flipBackTimeout = window.setTimeout(() => {
        setAutoFlipped(false);
        setAutoIndex((current) => (current + 1) % platformCardCount);
      }, 2200);
    }, 5000);

    return () => {
      window.clearInterval(flipInterval);
      if (flipBackTimeout !== undefined) window.clearTimeout(flipBackTimeout);
    };
  }, []);

  const toggleCard = (name: string) => {
    setManualFlipped((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  };

  let cardIndex = 0;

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
              A selection of languages, platforms and tools represented across my projects, learning and professional experience.
            </p>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-subtle">AUTO-ROTATING · 5 SEC / CARD</span>
        </div>

        {platformGroups.map((group, groupIndex) => (
          <div key={group.label} className={groupIndex === 0 ? "" : "mt-6"}>
            <div className="mb-2.5 flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[.13em] text-muted">{group.label}</p>
              <span className="font-mono text-[9px] text-subtle">{group.range}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
              {group.items.map((platform) => {
                const index = cardIndex++;
                const isFlipped = manualFlipped.includes(platform.name) || (autoFlipped && autoIndex === index);
                return (
                  <button
                    key={platform.name}
                    type="button"
                    className={`logo-flip-card text-left ${isFlipped ? "is-flipped" : ""}`}
                    aria-label={isFlipped ? `Show ${platform.name} logo` : `Show how ${platform.name} is used`}
                    aria-pressed={isFlipped}
                    onClick={() => toggleCard(platform.name)}
                  >
                    <span className="logo-flip-card-inner">
                      <span className="logo-flip-card-face logo-flip-card-front" aria-hidden={isFlipped}>
                        <span className="logo-brand-icon" aria-hidden="true">
                          {platform.name === "Microsoft" ? (
                            <MicrosoftMark />
                          ) : platform.icon ? (
                            <img
                              src={`https://cdn.simpleicons.org/${platform.icon}`}
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <Database size={32} strokeWidth={1.7} />
                          )}
                        </span>
                        <span className="logo-card-name">{platform.name}</span>
                      </span>
                      <span className="logo-flip-card-face logo-flip-card-back" aria-hidden={!isFlipped}>
                        <span className="logo-card-category">{platform.category}</span>
                        <span className="logo-card-back-title">{platform.name}</span>
                        <span className="logo-card-detail">{platform.detail}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <p className="mt-3 text-[10px] leading-5 text-muted">
          This is a skills and platform showcase, not a list of client endorsements or formal vendor partnerships.
        </p>
      </div>
    </section>
  );
}

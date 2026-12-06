"use client";

import { useState } from "react";

const platformCards = [
  { name: "Python", mark: "Py", tone: "python", category: "LANGUAGE", detail: "Backend services, automation scripts and practical AI workflows." },
  { name: "React", mark: "React", tone: "react", category: "INTERFACES", detail: "Component-driven interfaces for responsive web applications." },
  { name: "TypeScript", mark: "TS", tone: "typescript", category: "LANGUAGE", detail: "Typed application code that makes larger interfaces easier to maintain." },
  { name: "Next.js", mark: "Next.js", tone: "next", category: "WEB PLATFORM", detail: "Full-stack web experiences, routing and production-ready portfolio builds." },
  { name: "FastAPI", mark: "FastAPI", tone: "fastapi", category: "BACKEND", detail: "Python APIs, service integrations and structured application endpoints." },
  { name: "GitHub", mark: "GitHub", tone: "github", category: "DEVELOPMENT", detail: "Version control, collaboration and the source history behind project work." },
  { name: "Cisco", mark: "cisco", tone: "cisco", category: "NETWORKING", detail: "Networking and cybersecurity foundations, supported by Cisco learning credentials." },
  { name: "Microsoft", mark: "Microsoft", tone: "microsoft", category: "SYSTEMS", detail: "Enterprise productivity, identity and IT support environments." },
  { name: "SAP", mark: "SAP", tone: "sap", category: "ENTERPRISE", detail: "Enterprise workflows and business-system support experience." },
  { name: "Docker", mark: "Docker", tone: "docker", category: "INFRASTRUCTURE", detail: "Container concepts for repeatable development and deployment environments." },
  { name: "SQL", mark: "SQL", tone: "sql", category: "DATA", detail: "Working with structured data, queries and application persistence." },
  { name: "Tailwind CSS", mark: "Tailwind", tone: "tailwind", category: "STYLING", detail: "Utility-first styling for consistent, responsive user interfaces." },
];

export function LogoFlipShowcase() {
  const [flipped, setFlipped] = useState<string[]>([]);

  const toggleCard = (name: string) => {
    setFlipped((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  };

  return (
    <section aria-labelledby="platform-showcase-title" className="border-y border-line bg-elev/35 py-12 sm:py-16">
      <div className="container-narrow">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">TOOLS / TECHNOLOGY / PLATFORMS</p>
            <h2 id="platform-showcase-title" className="mt-2 font-display text-[clamp(1.55rem,4vw,2.25rem)] leading-tight tracking-[-.04em] text-fg">
              Technologies behind the work.
            </h2>
            <p className="mt-2 max-w-[590px] text-[12px] leading-6 text-muted">
              A selection of languages, platforms and tools represented across my projects, learning and professional experience.
            </p>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-subtle">Select a card to explore</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {platformCards.map((platform) => {
            const isFlipped = flipped.includes(platform.name);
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
                    <span className={`logo-wordmark logo-wordmark-${platform.tone}`}>{platform.mark}</span>
                    <span className="logo-card-name">{platform.name}</span>
                    <span className="logo-card-hint">TAP TO EXPLORE <span aria-hidden="true">↗</span></span>
                  </span>
                  <span className="logo-flip-card-face logo-flip-card-back" aria-hidden={!isFlipped}>
                    <span className="logo-card-category">{platform.category}</span>
                    <span className="logo-card-back-title">{platform.name}</span>
                    <span className="logo-card-detail">{platform.detail}</span>
                    <span className="logo-card-hint">TAP TO FLIP BACK <span aria-hidden="true">↶</span></span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-[10px] leading-5 text-muted">
          This is a skills and platform showcase, not a list of client endorsements or formal vendor partnerships.
        </p>
      </div>
    </section>
  );
}

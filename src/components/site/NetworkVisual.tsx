"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getHomeExtraCopy } from "@/components/i18n/home-extra-content";
import { getHomeUiCopy } from "@/components/i18n/home-ui-content";
import { localizeHref } from "@/lib/i18n/locale-path";

const skillGroups = [
  { id: "languages", title: "Languages & data", detail: "Programming and query languages used across application and data work.", items: ["Python", "JavaScript", "TypeScript", "SQL"], evidence: "Explore software projects", evidenceHref: "#work" },
  { id: "ai", title: "AI & intelligent systems", detail: "Building blocks for LLM-powered products and assistant workflows.", items: ["LLM API integration", "Prompt engineering", "RAG concepts", "AI agents"], evidence: "Explore AI-related projects", evidenceHref: "#work" },
  { id: "frontend", title: "Frontend engineering", detail: "Interfaces and responsive web applications.", items: ["React", "Next.js", "Tailwind CSS", "Radix UI"], evidence: "Explore the Afya project", evidenceHref: "#work" },
  { id: "backend", title: "Backend & APIs", detail: "Application services, integrations and data-backed endpoints.", items: ["FastAPI", "Flask", "Node.js", "REST APIs"], evidence: "Explore SentinelLab AI", evidenceHref: "/projects/sentinellab-ai" },
  { id: "automation", title: "Automation & delivery", detail: "Connecting tools and improving repeatable workflows.", items: ["Make", "Zapier", "Git", "CI/CD"], evidence: "Explore independent project work", evidenceHref: "/projects/sentinellab-ai" },
  { id: "infrastructure", title: "Infrastructure & systems", detail: "Core IT operations, network services and virtualized environments.", items: ["DNS / DHCP", "Active Directory", "Hyper-V", "Docker / Kubernetes"], evidence: "Explore professional experience", evidenceHref: "/experience" },
  { id: "security", title: "Security & cryptography", detail: "Security fundamentals, secure application practices and foundational cryptography concepts.", items: ["Cybersecurity fundamentals", "API security", "Hashing concepts", "RSA concepts"], evidence: "Explore SentinelLab AI and security credentials", evidenceHref: "/projects/sentinellab-ai" },
  { id: "web3", title: "Web3 & digital assets", detail: "A project-based introduction to decentralized application patterns.", items: ["ERC-20", "DEX prototype", "Smart-contract integration concepts"], evidence: "Explore selected projects", evidenceHref: "#work" },
] as const;

const networkNodes = [
  { x: 50, y: 50 },
  ...[6, 10, 12, 13].flatMap((count, ringIndex) =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + ringIndex * 0.16;
      const radius = [13, 24, 35, 45][ringIndex];
      return { x: 50 + Math.cos(angle) * radius, y: 50 + Math.sin(angle) * radius };
    }),
  ),
];

const networkEdges = networkNodes.flatMap((node, index) =>
  networkNodes.slice(index + 1).flatMap((other, offset) =>
    Math.hypot(node.x - other.x, node.y - other.y) <= 22.5
      ? [[index, index + offset + 1] as const]
      : [],
  ),
);

const skillNodeIndexes = [1, 7, 13, 19, 25, 31, 36, 41];

export function NetworkVisual() {
  const { locale } = useLanguage();
  const ui = getHomeUiCopy(locale);
  const extra = getHomeExtraCopy(locale);
  const localizedSkillGroups = skillGroups.map((group, index) => ({
    ...group,
    title: extra.skills[index]?.[0] ?? group.title,
    detail: extra.skills[index]?.[1] ?? group.detail,
    evidence: extra.skills[index]?.[2] ?? group.evidence,
  }));
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const activeNodes = networkNodes.map((node) => {
    if (!pointer) return node;
    const dx = node.x - pointer.x;
    const dy = node.y - pointer.y;
    const distance = Math.hypot(dx, dy) || 1;
    const influence = Math.max(0, 1 - distance / 22);
    const movement = influence * 2.5;
    return { x: node.x + (dx / distance) * movement, y: node.y + (dy / distance) * movement };
  });
  const selected = localizedSkillGroups.find((group) => group.id === selectedSkill);
  const route = "M50 5 A45 45 0 1 1 49.99 5";
  const chips = [
    ["DNS", "infrastructure"],
    ["API", "backend"],
    ["SAP", "automation"],
    ["LLM", "ai"],
    ["SQL", "languages"],
    ["CI/CD", "automation"],
  ] as const;

  return (
    <div
      className="network-visual relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[8px] border border-line bg-[#020b0b] cursor-crosshair"
      aria-label={ui.networkAria}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((event.clientX - bounds.left) / bounds.width) * 100,
          y: ((event.clientY - bounds.top) / bounds.height) * 100,
        });
      }}
      onPointerLeave={() => setPointer(null)}
    >
      <div className="absolute inset-0 network-orbit-glow" />
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-teal pulse-dot" />
        <span className="font-mono text-[10px] uppercase tracking-[.12em] text-white/75">{ui.networkInteractive}</span>
      </div>
      <div className="absolute right-4 top-4 z-10 text-right">
        <div className="font-display text-[28px] leading-none text-teal">08</div>
        <div className="font-mono text-[9px] uppercase tracking-[.12em] text-white/65">{ui.skillClusters}</div>
      </div>
      <svg viewBox="0 0 100 100" className="network-signal absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="group" aria-label={ui.nodeHint}>
        {networkEdges.map(([from, to]) => (
          <line key={`${from}-${to}`} x1={activeNodes[from].x} y1={activeNodes[from].y} x2={activeNodes[to].x} y2={activeNodes[to].y} className="network-line network-line-soft" />
        ))}
        {activeNodes.map((node, index) => {
          const groupIndex = skillNodeIndexes.indexOf(index);
          const group = groupIndex >= 0 ? localizedSkillGroups[groupIndex] : null;
          const isSelected = group?.id === selectedSkill;
          return group ? (
            <g
              key={index}
              className="skill-node"
              role="button"
              tabIndex={0}
              aria-label={group.title}
              aria-pressed={isSelected}
              onClick={() => setSelectedSkill(group.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedSkill(group.id);
                }
              }}
            >
              <circle cx={node.x} cy={node.y} r="5.2" fill="transparent" />
              <circle cx={node.x} cy={node.y} r={isSelected ? 3.1 : 2.5} className={isSelected ? "skill-node-ring selected" : "skill-node-ring"} />
              <circle cx={node.x} cy={node.y} r="0.9" className="skill-node-core" />
            </g>
          ) : (
            <circle key={index} cx={node.x} cy={node.y} r={index % 5 === 0 ? 0.9 : 0.55} className={index % 5 === 0 ? "network-node active" : "network-node"} />
          );
        })}
        {pointer && <circle cx={pointer.x} cy={pointer.y} r="4.2" className="network-cursor" />}
        <path d={route} className="network-route" />
        <path d={route} className="network-signal-trail" />
        <circle r="1.3" className="network-packet"><animateMotion dur="8s" repeatCount="indefinite" path={route} /></circle>
        <circle r="0.9" className="network-packet packet-secondary"><animateMotion dur="11s" begin="-5s" repeatCount="indefinite" path={route} /></circle>
      </svg>
      <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap justify-center gap-2">
        {chips.map(([label, group]) => (
          <button
            key={label}
            type="button"
            aria-pressed={selectedSkill === group}
            aria-label={`${label} · ${localizedSkillGroups.find((item) => item.id === group)?.title ?? ui.selectedCapability}`}
            onClick={() => setSelectedSkill(group)}
            className={"rounded-[3px] border min-h-[36px] px-2.5 py-2 font-mono text-[9px] backdrop-blur-sm transition-colors " + (selectedSkill === group ? "border-teal bg-teal/20 text-white" : "border-white/20 bg-[#03100f]/85 text-white/80 hover:border-teal hover:text-white")}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="absolute bottom-[58px] left-4 z-10 font-mono text-[8px] uppercase tracking-[.12em] text-white/60">{ui.nodeHint}</div>
      {selected && (
        <div className="skill-detail absolute left-4 right-4 top-14 z-20 max-w-[340px] rounded-[4px] border border-teal/40 bg-[#03100f]/95 p-4 text-white shadow-2xl backdrop-blur-md sm:left-auto sm:right-5 sm:top-14">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">{ui.selectedCapability}</div>
              <h3 className="mt-1 text-[15px] font-semibold">{selected.title}</h3>
            </div>
            <button type="button" onClick={() => setSelectedSkill(null)} aria-label={ui.close} className="rounded border border-white/20 px-2 py-1 text-xs text-white/70 hover:border-teal hover:text-white">{ui.close}</button>
          </div>
          <p className="mt-2 text-[11px] leading-5 text-white/70">{selected.detail}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{selected.items.map((item) => <span key={item} className="rounded-[3px] border border-white/15 bg-white/[.06] px-2 py-1 font-mono text-[9px] text-white/85">{item}</span>)}</div>
          <Link href={localizeHref(locale, selected.evidenceHref)} className="mt-4 inline-flex min-h-[32px] items-center gap-2 border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#9be8d9] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70cdbb]">
            {selected.evidence} <ArrowUpRight size={11} />
          </Link>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 network-scanline" />
    </div>
  );
}

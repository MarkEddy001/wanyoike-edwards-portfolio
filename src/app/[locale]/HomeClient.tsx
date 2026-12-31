"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Bot, Braces, Check, Code2, Database, Download, Github, Linkedin,
  GraduationCap, Mail, MapPin, MessageCircle, Network, ShieldCheck, Terminal, Workflow,
} from "lucide-react";
import { profile, projects, capabilities, impact, timeline, experience, education, certifications, ciscoBadges, interests } from "@/lib/data";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Navbar } from "@/components/site/Navbar";
import { Reveal } from "@/components/site/Reveal";
import { LogoFlipShowcase } from "@/components/site/LogoFlipShowcase";
import { WorldGlobe } from "@/components/site/WorldGlobe";
import { NameLetterFlip } from "@/components/site/NameLetterFlip";
import { PortfolioQr } from "@/components/site/PortfolioQr";
import { CoffeeTip } from "@/components/site/CoffeeTip";
import { TranslatedCvLinks } from "@/components/site/TranslatedCvLinks";
import { getAdditionsCopy } from "@/components/i18n/additions-content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeHref } from "@/lib/i18n/locale-path";
import { getHomeDataCopy } from "@/components/i18n/home-data-content";
import { getHomeUiCopy } from "@/components/i18n/home-ui-content";
import { getHomeExtraCopy, getHomeResearchSource } from "@/components/i18n/home-extra-content";
import { getHomeLayoutCopy } from "@/components/i18n/home-layout-content";
import { getHomeControlsCopy } from "@/components/i18n/home-controls-content";
import { engineeringSteps, services, stackCategories } from "@/lib/homepage-content";

const sectionClass = "container-narrow";
const mono = "font-mono text-[11px] uppercase tracking-[.12em] text-muted";

const skillGroups = [
  { id: "languages", title: "Languages & data", detail: "Programming and query languages used across application and data work.", items: ["Python", "JavaScript", "TypeScript", "SQL"], evidence: "Explore software projects", evidenceHref: "#work" },
  { id: "ai", title: "AI & intelligent systems", detail: "Building blocks for LLM-powered products and assistant workflows.", items: ["LLM API integration", "Prompt engineering", "RAG concepts", "AI agents"], evidence: "Explore AI-related projects", evidenceHref: "#work" },
  { id: "frontend", title: "Frontend engineering", detail: "Interfaces and responsive web applications.", items: ["React", "Next.js", "Tailwind CSS", "Radix UI"], evidence: "Explore the Afya project", evidenceHref: "#work" },
  { id: "backend", title: "Backend & APIs", detail: "Application services, integrations and data-backed endpoints.", items: ["FastAPI", "Flask", "Node.js", "REST APIs"], evidence: "Explore SentinelLab AI", evidenceHref: "/projects/sentinellab-ai" },
  { id: "automation", title: "Automation & delivery", detail: "Connecting tools and improving repeatable workflows.", items: ["Make", "Zapier", "Git", "CI/CD"], evidence: "Explore independent project work", evidenceHref: "/projects/sentinellab-ai" },
  { id: "infrastructure", title: "Infrastructure & systems", detail: "Core IT operations, network services and virtualized environments.", items: ["DNS / DHCP", "Active Directory", "Hyper-V", "Docker / Kubernetes"], evidence: "Explore professional experience", evidenceHref: "/experience" },
  { id: "security", title: "Security & cryptography", detail: "Security fundamentals, secure application practices and foundational cryptography concepts.", items: ["Cybersecurity fundamentals", "API security", "Hashing concepts", "RSA concepts"], evidence: "Explore SentinelLab AI and security credentials", evidenceHref: "/projects/sentinellab-ai" },
  { id: "web3", title: "Web3 & digital assets", detail: "A project-based introduction to decentralized application patterns.", items: ["ERC-20", "DEX prototype", "Smart-contract integration concepts"], evidence: "Explore selected projects", evidenceHref: "#work" },
];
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

function NetworkVisual() {
  const { locale } = useLanguage();
  const ui = getHomeUiCopy(locale);
  const extra = getHomeExtraCopy(locale);
  const localizedSkillGroups = skillGroups.map((group, index) => ({ ...group, title: extra.skills[index]?.[0] ?? group.title, detail: extra.skills[index]?.[1] ?? group.detail, evidence: extra.skills[index]?.[2] ?? group.evidence }));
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
    ["DNS", "infrastructure"], ["API", "backend"], ["SAP", "automation"],
    ["LLM", "ai"], ["SQL", "languages"], ["CI/CD", "automation"],
  ] as const;
  return (
    <div
      className="network-visual relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[8px] border border-line bg-[#020b0b] cursor-crosshair"
      aria-label={ui.networkAria}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        setPointer({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 });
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
        {networkEdges.map(([from, to]) => <line key={`${from}-${to}`} x1={activeNodes[from].x} y1={activeNodes[from].y} x2={activeNodes[to].x} y2={activeNodes[to].y} className="network-line network-line-soft" />)}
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
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedSkill(group.id); } }}
            >
              <circle cx={node.x} cy={node.y} r="5.2" fill="transparent" />
              <circle cx={node.x} cy={node.y} r={isSelected ? 3.1 : 2.5} className={isSelected ? "skill-node-ring selected" : "skill-node-ring"} />
              <circle cx={node.x} cy={node.y} r="0.9" className="skill-node-core" />
            </g>
          ) : <circle key={index} cx={node.x} cy={node.y} r={index % 5 === 0 ? 0.9 : 0.55} className={index % 5 === 0 ? "network-node active" : "network-node"} />;
        })}
        {pointer && <circle cx={pointer.x} cy={pointer.y} r="4.2" className="network-cursor" />}
        <path d={route} className="network-route" />
        <path d={route} className="network-signal-trail" />
        <circle r="1.3" className="network-packet"><animateMotion dur="8s" repeatCount="indefinite" path={route} /></circle>
        <circle r="0.9" className="network-packet packet-secondary"><animateMotion dur="11s" begin="-5s" repeatCount="indefinite" path={route} /></circle>
      </svg>
      <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap justify-center gap-2">
        {chips.map(([label, group]) => <button key={label} type="button" aria-pressed={selectedSkill === group} aria-label={`${label} · ${localizedSkillGroups.find((item) => item.id === group)?.title ?? ui.selectedCapability}`} onClick={() => setSelectedSkill(group)} className={"rounded-[3px] border min-h-[36px] px-2.5 py-2 font-mono text-[9px] backdrop-blur-sm transition-colors " + (selectedSkill === group ? "border-teal bg-teal/20 text-white" : "border-white/20 bg-[#03100f]/85 text-white/80 hover:border-teal hover:text-white")}>{label}</button>)}
      </div>
      <div className="absolute bottom-[58px] left-4 z-10 font-mono text-[8px] uppercase tracking-[.12em] text-white/60">{ui.nodeHint}</div>
      {selected && <div className="skill-detail absolute left-4 right-4 top-14 z-20 max-w-[340px] rounded-[4px] border border-teal/40 bg-[#03100f]/95 p-4 text-white shadow-2xl backdrop-blur-md sm:left-auto sm:right-5 sm:top-14">
        <div className="flex items-start justify-between gap-3">
          <div><div className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">{ui.selectedCapability}</div><h3 className="mt-1 text-[15px] font-semibold">{selected.title}</h3></div>
          <button type="button" onClick={() => setSelectedSkill(null)} aria-label={ui.close} className="rounded border border-white/20 px-2 py-1 text-xs text-white/70 hover:border-teal hover:text-white">{ui.close}</button>
        </div>
        <p className="mt-2 text-[11px] leading-5 text-white/70">{selected.detail}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{selected.items.map((item) => <span key={item} className="rounded-[3px] border border-white/15 bg-white/[.06] px-2 py-1 font-mono text-[9px] text-white/85">{item}</span>)}</div>
        <Link href={localizeHref(locale, selected.evidenceHref)} className="mt-4 inline-flex min-h-[32px] items-center gap-2 border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#9be8d9] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70cdbb]">
          {selected.evidence} <ArrowUpRight size={11}/>
        </Link>
      </div>}
      <div className="pointer-events-none absolute inset-0 network-scanline" />
    </div>
  );
}

const rotatingNamePairs = [
  ["WANYOIKE", "MARK"],
  ["MARK", "EDWARDS"],
  ["EDWARDS", "WANYOIKE"],
] as const;

function RotatingName() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % rotatingNamePairs.length), 2800);
    return () => window.clearInterval(timer);
  }, []);
  const renderWord = (word: string, line: number) => (
    <span className={"name-slot " + (line === 1 ? "text-muted" : "")} aria-hidden="true">
      <NameLetterFlip text={word} />
    </span>
  );
  return (
    <h1 aria-label="Wanyoike Mark Edwards" className="mt-4 font-display text-[clamp(3rem,8.2vw,6.1rem)] uppercase leading-[.9] tracking-[-.055em] text-fg">
      {renderWord(rotatingNamePairs[index][0], 0)}
      {renderWord(rotatingNamePairs[index][1], 1)}
    </h1>
  );
}

function ImpactMetric({ row }: { row: (typeof impact)[number] }) {
  const { locale } = useLanguage();
  const controls = getHomeControlsCopy(locale);
  const [display, setDisplay] = useState(row.result);
  const frame = useRef<number | null>(null);
  const started = useRef(false);
  const runCount = useCallback(() => {
    const parsed = row.result.match(/^([+]?)([0-9,]+)(.*)$/);
    if (!parsed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDisplay(row.result); return; }
    const prefix = parsed[1] ?? "";
    const target = Number(parsed[2].replace(/,/g, ""));
    const suffix = parsed[3] ?? "";
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    setDisplay(prefix + "0" + suffix);
    const start = performance.now();
    const duration = 1250;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      const value = Math.round(target * eased);
      setDisplay(prefix + new Intl.NumberFormat(locale).format(value) + suffix);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else frame.current = null;
    };
    frame.current = requestAnimationFrame(tick);
  }, [row.result, locale]);
  useEffect(() => {
    const element = document.getElementById("impact");
    if (!element || started.current) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && !started.current) {
        started.current = true;
        runCount();
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [runCount]);
  useEffect(() => () => { if (frame.current !== null) cancelAnimationFrame(frame.current); }, []);
  return <button type="button" onClick={runCount} className="impact-card group text-left" aria-label={`${controls.replayCount} ${row.label}: ${row.result}`}>
    <div className="flex items-start justify-between gap-3"><span className="font-mono text-[9px] uppercase tracking-[.13em] text-muted">{row.org} · {row.period}</span><span className="text-[10px] text-teal opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{controls.replay}</span></div>
    <div className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] leading-none tracking-[-.04em] text-fg tabular-nums">{display}</div>
    <h3 className="mt-3 text-[13px] font-semibold">{row.label}</h3>
    <p className="mt-1 text-[11px] leading-5 text-muted">{row.sub}</p>
    {row.resultNote && <p className="mt-2 text-[10px] text-teal">{row.resultNote}</p>}
    <div className="mt-4 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-wider text-muted">{row.stack}</div>
  </button>;
}

const technologyItems = [
  { name: "Python", group: "Backend & AI" }, { name: "TypeScript", group: "Application development" },
  { name: "JavaScript", group: "Application development" }, { name: "React", group: "Frontend" },
  { name: "Next.js", group: "Frontend" }, { name: "FastAPI", group: "Backend & APIs" },
  { name: "Node.js", group: "Backend & APIs" }, { name: "SQL", group: "Data" },
  { name: "Solidity", group: "Web3 exploration" }, { name: "Tailwind CSS", group: "Frontend" },
  { name: "Git", group: "Development workflow" }, { name: "Docker", group: "Infrastructure" },
];

function TechConstellation() {
  const { locale } = useLanguage();
  const ui = getHomeUiCopy(locale);
  const extra = getHomeExtraCopy(locale);
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const activeTech = technologyItems[active];
  return (
    <div className="grid items-center gap-5 lg:grid-cols-[1.1fr_.9fr]">
      <div className="tech-scene relative mx-auto flex h-[300px] w-full max-w-[520px] items-center justify-center overflow-hidden rounded-[5px] border border-line bg-elev/45 sm:h-[360px]"
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - .5;
          const y = (event.clientY - rect.top) / rect.height - .5;
          setTilt({ x: Math.max(-8, Math.min(8, y * -14)), y: Math.max(-10, Math.min(10, x * 18)) });
        }}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        aria-label={ui.techAria}>
        <div className="tech-scene-grid" aria-hidden="true" />
        <div className="tech-orbit orbit-one" aria-hidden="true" />
        <div className="tech-orbit orbit-two" aria-hidden="true" />
        <div className="tech-core" style={{ transform: `translate(-50%, -50%) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <div className="tech-core-inner"><span className="font-mono text-[8px] uppercase tracking-[.18em] text-muted">{ui.technologyStack}</span><span className="mt-2 font-display text-[25px] tracking-[-.05em] text-fg">{ui.buildConnect}</span><span className="mt-1 font-mono text-[8px] uppercase tracking-wider text-muted">{ui.selectNode}</span></div>
        </div>
        {technologyItems.map((tech, index) => {
          const angle = (index / technologyItems.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * 39;
          const y = 50 + Math.sin(angle) * 38;
          return <button key={tech.name} type="button" onClick={() => setActive(index)} aria-pressed={active === index} aria-label={`${tech.name} · ${ui.selectNode}`}
            className={"tech-orb absolute z-10 flex min-h-[34px] items-center justify-center rounded-full border px-3 font-mono text-[9px] shadow-sm transition-all duration-300 " + (active === index ? "tech-orb-active border-fg bg-bg text-fg" : "border-line-strong bg-bg/95 text-muted hover:-translate-y-1 hover:border-fg/50 hover:text-fg")}
            style={{ left: x + "%", top: y + "%", animationDelay: (index * -.31) + "s" }}>{tech.name}</button>;
        })}
      </div>
      <div className="rounded-[5px] border border-line bg-elev/45 p-5 sm:p-6">
        <div className={mono}>{ui.selectedTechnology.toUpperCase()} / {String(active + 1).padStart(2, "0")}</div>
        <div className="mt-4 font-display text-[clamp(1.8rem,4vw,2.6rem)] tracking-[-.045em] text-fg">{activeTech.name}</div>
        <p className="mt-2 text-[12px] leading-6 text-muted">{extra.techGroups[activeTech.group] ?? activeTech.group}. {ui.techDescription}</p>
        <div className="mt-5 border-t border-line pt-4"><div className="font-mono text-[9px] uppercase tracking-wider text-muted">{ui.relatedAreas}</div><div className="mt-2 flex flex-wrap gap-2">{[ui.relatedProjects, ui.relatedCapabilities, ui.relatedWorkflows].map((label) => <span key={label} className="rounded-[3px] border border-line px-2.5 py-1.5 font-mono text-[9px] text-muted">{label}</span>)}</div></div>
        <p className="mt-5 text-[10px] leading-5 text-muted">{ui.techNotes}</p>
      </div>
    </div>
  );
}

function AgentPreview() {
  const { locale } = useLanguage();
  const ui = getHomeUiCopy(locale);
  const extra = getHomeExtraCopy(locale);
  const [mode, setMode] = useState<"software" | "support" | "network">("software");
  const [networkFocus, setNetworkFocus] = useState<"dns" | "dhcp" | "directory">("dns");
  const focusCopy = {
    dns: extra.network[0][2],
    dhcp: extra.network[1][2],
    directory: extra.network[2][2],
  };
  const tabs = [
    ["software", ui.tabSoftware],
    ["support", ui.tabSupport],
    ["network", ui.tabNetwork],
  ] as const;
  return (
    <div className="overflow-hidden rounded-[4px] border border-line bg-[#11110e] text-[#e8e7df] shadow-[0_18px_60px_-30px_rgba(0,0,0,.65)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f36b42]" /><span className="h-2 w-2 rounded-full bg-[#d9b45b]" /><span className="h-2 w-2 rounded-full bg-[#65b98c]" /><span className="ml-2 font-mono text-[10px] text-white/55">mark / technical-lab</span></div>
        <span className="font-mono text-[9px] text-[#70cdbb]">{ui.demoStatus} · {ui.sampleData}</span>
      </div>
      <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-3">
        {tabs.map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={"min-h-[36px] rounded-[3px] border px-3 py-2 font-mono text-[9px] uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70cdbb] " + (mode === id ? "border-[#70cdbb]/70 bg-[#70cdbb]/10 text-[#9be8d9]" : "border-white/10 text-white/55 hover:border-white/30 hover:text-white/85")}>{label}</button>)}
      </div>
      {mode === "software" && <div className="grid md:grid-cols-[1fr_1.08fr]">
        <div className="border-b border-white/10 p-4 md:border-b-0 md:border-r">
          <div className="mb-4 flex items-center gap-2 text-[11px] text-white/50"><Terminal size={13}/> {ui.workspace}</div>
          {["src", "  automation", "  integrations", "  workflows", "docs", "  system-map.md", "tests", "  validation.spec.ts"].map((f, i) => <div key={f} className={"flex items-center gap-2 py-1.5 font-mono text-[11px] " + (i === 3 || i === 6 ? "text-[#70cdbb]" : "text-white/60")}><span className="text-white/25">{f.trim().startsWith(" ") ? "↳" : "▸"}</span>{f.trim()}</div>)}
          <div className="mt-5 rounded-[3px] border border-white/10 bg-white/[.035] p-3"><div className="mb-2 flex items-center gap-2 font-mono text-[10px] text-white/45"><Braces size={12}/> workflow.ts</div><div className="space-y-1 font-mono text-[10px] leading-relaxed sm:text-[11px]"><p><span className="text-[#c792ea]">async function</span> <span className="text-[#82aaff]">runWorkflow</span>() {"{"}</p><p className="pl-3 text-[#89ddff]">const context = await inspect();</p><p className="pl-3 text-[#89ddff]">const plan = map(context);</p><p className="pl-3 text-[#c3e88d]">return verify(plan);</p><p>{"}"}</p></div></div>
        </div>
        <div className="p-4"><div className="mb-4 flex items-center gap-2 text-[11px] text-white/50"><Bot size={14}/> {ui.buildPlan} <span className="ml-auto rounded-full bg-[#70cdbb]/10 px-2 py-1 text-[9px] text-[#70cdbb]">{ui.inProgress}</span></div><p className="mb-4 text-[13px] leading-relaxed text-white/80">{ui.workflowIntro}</p><div className="space-y-3">{[["01",ui.stage1],["02",ui.stage2],["03",ui.stage3],["04",ui.stage4]].map(([n,label],i)=><div key={n} className="flex items-center gap-3 text-[11px]"><span className="font-mono text-white/30">{n}</span><span className={"grid h-4 w-4 place-items-center rounded-full border " + (i<2 ? "border-[#70cdbb] bg-[#70cdbb] text-[#11110e]" : "border-white/25 text-white/35")}>{i<2 ? <Check size={10}/> : <span className="h-1 w-1 rounded-full bg-current"/>}</span><span className="text-white/75">{label}</span></div>)}</div><div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] text-white/40">{ui.stagesNote}</div></div>
      </div>}
      {mode === "support" && <div className="grid gap-5 p-4 md:grid-cols-[1fr_1fr]">
        <div><div className="mb-3 flex items-center gap-2 text-[11px] text-white/50"><Terminal size={13}/> {ui.serviceDesk}</div><div className="rounded border border-white/10 bg-white/[.035] p-3"><div className="flex justify-between gap-3"><span className="font-mono text-[10px] text-[#70cdbb]">TICKET #IT-014</span><span className="font-mono text-[9px] text-white/40">{ui.simulated}</span></div><h3 className="mt-2 text-[13px] font-semibold">{ui.ticketTitle}</h3><p className="mt-2 text-[11px] leading-5 text-white/55">{ui.ticketDescription}</p></div></div>
        <div><div className="mb-3 text-[11px] text-white/50">{ui.resolutionPath}</div><div className="space-y-2">{[ui.support1,ui.support2,ui.support3,ui.support4,ui.support5].map((step,i)=><div key={step} className="flex items-center gap-3 rounded border border-white/10 px-3 py-2"><span className="font-mono text-[9px] text-[#70cdbb]">0{i+1}</span><span className="text-[10px] text-white/75">{step}</span></div>)}</div></div>
      </div>}
      {mode === "network" && <div className="p-4">
        <div className="mb-4 text-[11px] text-white/50">{ui.networkSelect}</div>
        <div className="grid gap-2 sm:grid-cols-3">{[["dns",extra.network[0][0],extra.network[0][1]],["dhcp",extra.network[1][0],extra.network[1][1]],["directory",extra.network[2][0],extra.network[2][1]]].map(([id,label,sub])=><button key={id} type="button" aria-pressed={networkFocus===id} aria-label={`${label}: ${sub}`} onClick={() => setNetworkFocus(id as typeof networkFocus)} className={"rounded border p-3 text-left transition-colors " + (networkFocus===id ? "border-[#70cdbb]/70 bg-[#70cdbb]/10" : "border-white/10 bg-white/[.025] hover:border-white/30")}><span className="block font-mono text-[11px] text-[#9be8d9]">{label}</span><span className="mt-1 block text-[10px] text-white/45">{sub}</span></button>)}</div>
        <div className="mt-4 rounded border border-white/10 bg-white/[.035] p-4"><div className="font-mono text-[9px] uppercase tracking-wider text-[#70cdbb]">{ui.serviceExplanation}</div><p className="mt-2 text-[12px] leading-6 text-white/75">{focusCopy[networkFocus]}</p><div className="mt-3 flex flex-wrap items-center gap-2 text-[9px] font-mono text-white/40"><span>{extra.networkFlow[0]}</span><span>→</span><span>{networkFocus==="dns" ? extra.networkFlow[1] : networkFocus==="dhcp" ? extra.networkFlow[2] : extra.networkFlow[3]}</span><span>→</span><span>{extra.networkFlow[4]}</span></div></div>
      </div>}
      <div className="border-t border-white/10 px-4 py-3 font-mono text-[9px] text-white/35">{ui.illustrativeFooter}</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-7 flex flex-col gap-2"><span className={mono}>{eyebrow}</span><h2 className="section-title text-[22px] sm:text-[25px]">{title}</h2>{description && <p className="max-w-[620px] text-[14px] leading-7 text-muted">{description}</p>}</div>;
}

export default function Home() {
  const { t, locale } = useLanguage();
  const dataCopy = getHomeDataCopy(locale);
  const ui = getHomeUiCopy(locale);
  const extra = getHomeExtraCopy(locale);
  const layout = getHomeLayoutCopy(locale);
  const controls = getHomeControlsCopy(locale);
  const additions = getAdditionsCopy(locale);
  const [contactStatus, setContactStatus] = useState("");
  const [timelineFilter, setTimelineFilter] = useState<"all" | "work" | "learning">("all");
  const [activeTimeline, setActiveTimeline] = useState("nssf");
  const [contactFocused, setContactFocused] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const website = (new FormData(form).get("website") ?? "").toString();
    if (website) return;
    setContactStatus(t("contactSending"));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: contactName.trim(), email: contactEmail.trim(), message: contactMessage.trim(), website }),
      });
      if (response.ok) {
        setContactStatus(t("contactSent"));
        setContactName("");
        setContactEmail("");
        setContactMessage("");
        form.reset();
        return;
      }
      if (response.status === 503) setContactStatus(t("contactFallback"));
      else throw new Error("Message delivery is temporarily unavailable.");
    } catch {
      setContactStatus(t("contactFallback"));
    }
    const subject = `${layout.mailSubject} ${contactName.trim()}`;
    const body = `${layout.mailName}: ${contactName.trim()}\n${layout.mailEmail}: ${contactEmail.trim()}\n\n${contactMessage.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const filteredTimeline = useMemo(() => timeline.filter((item) => timelineFilter === "all" || item.kind === timelineFilter), [timelineFilter]);
  const selectedTimeline = timeline.find((item) => item.id === activeTimeline) ?? timeline[0];

  return (
    <main id="top">
      <AnnouncementBar />
      <Navbar />

      <section className={sectionClass + " pb-16 pt-14 sm:pb-24 sm:pt-24"}>
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <a href="#contact" className="hero-meta-chip inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] text-muted"><MapPin size={12} className="text-teal" aria-hidden="true"/><span className="h-1.5 w-1.5 rounded-full bg-teal pulse-dot"/> {layout.heroLocation} <ArrowUpRight size={11}/></a>
          <a href="#contact" className="hero-meta-chip font-mono text-[10px] text-subtle">{layout.heroAvailability} <ArrowUpRight size={10}/></a>
        </div>
        <div className="grid gap-9 md:grid-cols-[minmax(0,1fr)_minmax(300px,.82fr)] md:items-center xl:gap-12">
          <div className="min-w-0">
            <p className={mono}>{t("footer.descriptor")}</p>
            <RotatingName />
            <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-muted">{t("home.tagline")}</p>
            <p className="mt-3 max-w-[520px] text-[13px] leading-6 text-muted">{t("identityLead")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#work" className="pill-primary">Explore my work <ArrowUpRight size={15}/></a>
              <a href={profile.cvAi} download className="pill-outline py-2.5">{t("nav.aiSoftwareCv")} <Download size={14}/></a>
              <a href={profile.cvIct} download className="pill-outline py-2.5">{t("nav.ictSupportCv")} <Download size={14}/></a>
              <a href="#contact" className="pill-outline py-2.5">{t("home.startConversation")} <ArrowUpRight size={14}/></a>
            </div>
            <TranslatedCvLinks />
          </div>
          <div className="min-w-0 w-full max-w-[420px] justify-self-center md:justify-self-end">
            <NetworkVisual />
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
          {layout.heroFocus.map((focus,i) => [String(i+1).padStart(2,"0"),focus]).map(([n,t]) => <div key={n} className="flex items-center gap-3"><span className="font-mono text-[10px] text-teal">{n}</span><span className="text-[12px] text-muted">{t}</span></div>)}
        </div>
      </section>

      <LogoFlipShowcase />

      <section id="systems" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="SYSTEMS MAP" title={t("systemsTitle")} description={t("systemsDescription")} /></Reveal>
          <WorldGlobe />
        </div>
      </section>

      <section className="border-y border-line bg-elev/45 py-16 sm:py-20">
        <div className={sectionClass}>
          <div className="mb-6 flex items-end justify-between gap-4"><div><span className={mono}>{t("methodEyebrow")}</span><h2 className="mt-2 font-display text-[clamp(1.8rem,5vw,3rem)] leading-tight tracking-[-.04em]">{t("methodTitle")}</h2></div><span className="hidden font-mono text-[10px] text-muted sm:block">{layout.processFigure}</span></div>
          <AgentPreview />
          <p className="mt-4 max-w-[650px] text-[12px] leading-6 text-muted">{t("methodDescription")}</p>
          <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {engineeringSteps.map((step, index) => <Reveal key={step.title} delay={index * 35}>
              <article className="h-full rounded-[4px] border border-line bg-bg p-5">
                <div className="font-mono text-[10px] text-teal">0{index + 1}</div>
                <h3 className="mt-3 text-[14px] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[12px] leading-6 text-muted">{step.body}</p>
              </article>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section id="work" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow={layout.eyebrows[0]} title={t("section.projects")} description={t("projectsDescription")} /></Reveal>
        <p className="mb-5 max-w-[720px] text-[12px] leading-6 text-muted">{t("projectsDescriptionExtra")}</p>
        <div className="grid gap-3">
          {projects.map((project, index) => { const [projectLabel, projectSummary] = dataCopy.projects[project.id] ?? [project.label, project.summary]; return <Reveal key={project.id} delay={index * 70}>
            <article
              className="project-card group relative grid gap-5 overflow-hidden rounded-[4px] border border-line bg-elev/55 p-4 transition-colors hover:bg-elev sm:grid-cols-[.78fr_1.22fr] sm:items-center sm:p-5"
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
                event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
              }}
            >
              <div className={"project-tile tile-" + project.tileVariant}>
                <div className="relative z-10 flex h-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-widest opacity-60">PROJECT / 0{index + 1}</span><ArrowUpRight size={16}/></div>
                  <div><div className="font-display text-[clamp(2rem,5vw,3.5rem)] tracking-[-.05em]">{project.tile}</div><div className="mt-1 font-mono text-[9px] uppercase tracking-[.15em] opacity-60">{project.stack.slice(0,3).join(" · ")}</div></div>
                  <p className="mt-3 font-mono text-[8px] uppercase tracking-wider opacity-70">TODO: verified project image not supplied</p>
                </div>
              </div>
              <div className="py-1">
                <div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-teal/40 bg-teal/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-teal">{project.status === "Deployed" ? t("statusDeployed") : project.status === "In development" ? t("statusInDevelopment") : t("statusPrototype")}</span><span className={mono}>{projectLabel}</span></div><h3 className="mt-2 text-[17px] font-semibold tracking-tight">{project.title}</h3><p className="mt-2 text-[13px] leading-6 text-muted">{projectSummary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{project.stack.map((tech) => <span key={tech} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{tech}</span>)}</div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {project.href && <a className="link-accent text-[12px]" href={localizeHref(locale, project.href)} target={project.href.startsWith("/") ? undefined : "_blank"} rel={project.href.startsWith("/") ? undefined : "noreferrer"}>{project.hrefLabel || t("actionOpenProject")} <ArrowUpRight size={13}/></a>}
                  {project.demo && <a className="link-accent text-[12px]" href={project.demo} target="_blank" rel="noreferrer">{t("actionLiveDemo")} <ArrowUpRight size={13}/></a>}
                  {project.repo && <a className="link-accent text-[12px]" href={project.repo} target="_blank" rel="noreferrer"><Github size={13}/> {t("actionSourceCode")} <ArrowUpRight size={13}/></a>}
                  {project.repoPublic === false && <span className="text-[12px] text-muted">{t("privateRepoNote")}</span>}
                  {project.presentation && <a className="link-accent text-[12px]" href={project.presentation} target="_blank" rel="noreferrer">{t("actionPresentation")} <ArrowUpRight size={13}/></a>}
                  {!project.presentation && <span className="text-[12px] text-muted">TODO: presentation link not supplied</span>}
                  {project.video && <a className="link-accent text-[12px]" href={project.video} target="_blank" rel="noreferrer">{t("actionDemoVideo")} <ArrowUpRight size={13}/></a>}
                  {!project.video && <span className="text-[12px] text-muted">TODO: demo video not supplied</span>}
                </div>
              </div>
            </article>
          </Reveal>; })}
        </div>
      </section>

      <section id="capabilities" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow={layout.eyebrows[1]} title={t("section.capabilities")} description={t("capabilitiesDescription")} /></Reveal>
          <p className="mb-5 max-w-[720px] text-[12px] leading-6 text-muted">{t("capabilitiesDescriptionExtra")}</p>
          <div className="divide-y divide-line border-y border-line">
            {capabilities.map((item, i) => { const [title, body] = dataCopy.capabilities[i] ?? [item.title.join(" "), item.body]; return <Reveal key={i} delay={i * 35} className="grid gap-2 py-5 sm:grid-cols-[.65fr_1.35fr] sm:gap-8"><div className="flex items-start gap-3"><span className="font-mono text-[10px] text-teal">0{i+1}</span><h3 className="text-[14px] font-semibold">{title}</h3></div><p className="text-[13px] leading-6 text-muted">{body}</p></Reveal>; })}
          </div>
        </div>
      </section>


      <section id="services" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal>
            <SectionHeading
              eyebrow="SERVICES / HOW I CAN HELP"
              title="Practical technology for the work that matters."
              description="I bring software engineering together with hands-on ICT operations experience. I work with teams and organizations to improve workflows, connect systems and build dependable tools around the people who use them."
            />
          </Reveal>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { icon: Bot, title: "AI & workflow automation", description: "Map repetitive work, connect existing tools and build AI-assisted workflows for intake, document handling, reporting and internal operations—with human review where it matters.", tags: ["LLM integrations", "Workflow mapping", "Process automation"] },
              { icon: Code2, title: "Custom software & integrations", description: "Design and build web applications, internal tools, APIs and dashboards that make information easier to capture, manage and exchange.", tags: ["Web applications", "APIs", "System integration"] },
              { icon: Network, title: "ICT infrastructure & support", description: "Support the foundations teams rely on: networks, identity, devices, business applications, troubleshooting and clear user documentation.", tags: ["Network services", "End-user support", "Business systems"] },
              { icon: ShieldCheck, title: "Security & system reliability", description: "Improve authentication, access controls, application configuration and operational visibility through careful, defensive engineering and clear documentation.", tags: ["Authentication", "Access controls", "Security visibility"] },
            ].map((service, index) => <Reveal key={service.title} delay={index * 45}>
              <article className="h-full rounded-[4px] border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50">
                <div className="mb-6 flex items-center justify-between">
                  <service.icon size={19} className="text-teal"/>
                  <span className="font-mono text-[9px] text-muted">0{index + 1} / 04</span>
                </div>
                <h3 className="text-[15px] font-semibold">{service.title}</h3>
                <p className="mt-2 min-h-[78px] text-[12px] leading-6 text-muted">{service.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => <span key={tag} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{tag}</span>)}
                </div>
              </article>
            </Reveal>)}
          </div>
          <div className="mt-9 border-t border-line pt-6">
            <p className={mono}>WHAT MAKES THE APPROACH DISTINCT</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Cross-layer perspective", "Understand how applications, data, networks and users depend on one another."],
                ["Workflow before tools", "Start with the actual process and constraints, then choose the simplest useful technology."],
                ["Evidence-led delivery", "Test, document and communicate what is complete, in progress or still a prototype."],
                ["Human-centred automation", "Keep people involved in important decisions and design automation around real working practices."],
              ].map(([title, description], index) => <div key={title} className="border-l border-line-strong pl-4">
                <div className="font-mono text-[9px] text-teal">0{index + 1}</div>
                <h3 className="mt-2 text-[12px] font-semibold">{title}</h3>
                <p className="mt-1 text-[11px] leading-5 text-muted">{description}</p>
              </div>)}
            </div>
          </div>
          <div className="mt-10 border-t border-line pt-8">
            <Reveal>
              <SectionHeading
                eyebrow="SERVICES / KENYAN BUSINESSES AND TEAMS"
                title={t("servicesTitle")}
                description={t("servicesDescription")}
              />
            </Reveal>
            <div className="grid gap-3 md:grid-cols-2">
              {services.map((service, index) => <Reveal key={service.id} delay={index * 45}>
                <article id={service.id} data-service-path={service.futurePath} className="h-full rounded-[4px] border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-muted">0{index + 1} / 06</span>
                  </div>
                  <h3 className="text-[15px] font-semibold">{service.title}</h3>
                  <dl className="mt-3 space-y-2 text-[12px] leading-6 text-muted">
                    <div><dt className="font-mono text-[9px] uppercase tracking-wider text-teal">Problem</dt><dd>{service.problem}</dd></div>
                    <div><dt className="font-mono text-[9px] uppercase tracking-wider text-teal">Solution</dt><dd>{service.solution}</dd></div>
                    <div><dt className="font-mono text-[9px] uppercase tracking-wider text-teal">Business value</dt><dd>{service.value}</dd></div>
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => <span key={tag} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{tag}</span>)}
                  </div>
                  <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-[11px] text-teal hover:text-fg">{t("discussService")} <ArrowUpRight size={12}/></a>
                </article>
              </Reveal>)}
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="pill-primary">Discuss a project <ArrowUpRight size={14}/></a>
            <a href={localizeHref(locale, "/services")} className="pill-outline py-2.5">Open services page <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </section>

      <section id="impact" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow={layout.eyebrows[2]} title={t("section.impact")} description={ui.impactDescription} /></Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {impact.map((row, index) => <ImpactMetric key={row.label} row={{ ...row, label: dataCopy.impact[index]?.[0] ?? row.label, sub: dataCopy.impact[index]?.[1] ?? row.sub, resultNote: row.resultNote && locale !== "en" ? (locale === "zh-CN" ? "区域站点" : locale === "ja" ? "地域拠点" : locale === "ar" ? "موقع إقليمي" : locale === "es" ? "sede regional" : locale === "fr" ? "site régional" : locale === "pt" ? "local regional" : locale === "ko" ? "지역 거점" : locale === "de" ? "regionaler Standort" : locale === "hi" ? "क्षेत्रीय साइट" : "sede regionale") : row.resultNote }} />)}
        </div>
        <p className="mt-4 text-[10px] leading-5 text-muted">{t("impactNote")}</p>
        <p className="mt-2 text-[10px] leading-5 text-muted">{t("impactNoteExtra")}</p>
      </section>

      <section id="timeline" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow={layout.eyebrows[3]} title={t("section.timeline")} description={ui.timelineDescription} /></Reveal>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {(["all","work","learning"] as const).map((f) => <button key={f} type="button" aria-pressed={timelineFilter===f} onClick={() => setTimelineFilter(f)} className={"rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors " + (timelineFilter === f ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong")}>{f === "all" ? t("timelineAll") : f === "work" ? t("timelineWork") : t("timelineLearning")}</button>)}
          </div>
          <div className="rounded-[4px] border border-line bg-bg p-4 sm:p-6">
            <div className="mb-5 flex justify-between font-mono text-[9px] text-muted"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div>
            <div className="space-y-4">{filteredTimeline.map((item) => { const [, localizedShort] = dataCopy.timeline[item.id] ?? [item.role, item.short];
              const left = Math.max(0, ((item.start - 2021) / 5.95) * 100);
              const width = Math.max(item.end === item.start ? 1.5 : 2.5, ((item.end - item.start) / 5.95) * 100);
              return <button key={item.id} type="button" aria-pressed={activeTimeline===item.id} onClick={() => setActiveTimeline(item.id)} className="group grid w-full grid-cols-[105px_1fr] items-center gap-3 text-left sm:grid-cols-[145px_1fr]">
                <span className={"truncate text-[10px] " + (activeTimeline === item.id ? "font-semibold text-fg" : "text-muted")}>{localizedShort}</span>
                <span className="relative h-5 rounded-[2px] bg-elev-2"><span className={"absolute top-0 h-full rounded-[2px] transition-all " + (activeTimeline === item.id ? "bg-teal" : item.kind === "work" ? "bg-fg/45 group-hover:bg-fg/70" : "bg-accent/55 group-hover:bg-accent")} style={{left: left + "%", width: width + "%"}} /></span>
              </button>;
            })}</div>
            <div className="mt-6 border-t border-line pt-4 sm:flex sm:items-start sm:justify-between">
              <div><div className={mono}>{selectedTimeline.kind === "work" ? layout.timelineWorkType : layout.timelineLearningType}</div><h3 className="mt-1 text-[15px] font-semibold">{dataCopy.timeline[selectedTimeline.id]?.[0] ?? selectedTimeline.role}</h3><p className="mt-1 text-[12px] text-muted">{selectedTimeline.org}</p></div>
              <div className="mt-3 text-left sm:mt-0 sm:text-right"><div className="font-mono text-[11px] text-teal">{selectedTimeline.startLabel} — {selectedTimeline.endLabel}</div><div className="mt-1 text-[10px] text-muted">{selectedTimeline.duration === "Graduated" ? controls.graduated : selectedTimeline.duration === "Ongoing" ? controls.ongoing : selectedTimeline.duration.replace("mo", controls.monthAbbr).replace("yr", controls.yearAbbr)}</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow={layout.eyebrows[4]} title={t("section.stack")} description={ui.stackDescription} /></Reveal>
        <TechConstellation />
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            {icon: Bot,title:"AI & workflow automation",desc:"LLM integrations, prompt design, workflow mapping and practical automations.",tags:["LLM APIs","RAG concepts","Make","Zapier"]},
            {icon: Network,title:"Infrastructure & operations",desc:"Networks, identity, virtualisation, disaster recovery and technical support.",tags:["DNS / DHCP","Active Directory","Hyper-V","Docker"]},
            {icon: Code2,title:"Full-stack engineering",desc:"Web applications, APIs, data models and deployment workflows.",tags:["Python","FastAPI","React","TypeScript"]},
            {icon: Database,title:"Enterprise & data systems",desc:"ERP/CRM support, SAP workflows, data quality, documentation and training.",tags:["SAP","SQL","Postman","Data QA"]},
          ].map((card,i) => <Reveal key={card.title} delay={i*50}><article className="h-full rounded-[4px] border border-line bg-elev/60 p-5"><div className="mb-7 flex items-center justify-between"><card.icon size={19} className="text-teal"/><span className={mono}>0{i+1} / 04</span></div><h3 className="text-[15px] font-semibold">{layout.stackCards[i]?.[0] ?? card.title}</h3><p className="mt-2 min-h-[48px] text-[12px] leading-6 text-muted">{layout.stackCards[i]?.[1] ?? card.desc}</p><div className="mt-5 flex flex-wrap gap-1.5">{card.tags.map(t=><span key={t} className="rounded-[3px] bg-elev-2 px-2 py-1 font-mono text-[9px] text-muted">{t}</span>)}</div></article></Reveal>)}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stackCategories.map((card,i) => <Reveal key={card.title} delay={i*50}><article className="h-full rounded-[4px] border border-line bg-elev/60 p-5"><div className="mb-7 flex items-center justify-between"><span className={mono}>0{i+1} / 06</span></div><h3 className="text-[15px] font-semibold">{card.title}</h3><p className="mt-2 min-h-[48px] text-[12px] leading-6 text-muted">{card.detail}</p><div className="mt-5 flex flex-wrap gap-1.5">{card.items.map(item=><span key={item} className="rounded-[3px] bg-elev-2 px-2 py-1 font-mono text-[9px] text-muted">{item}</span>)}</div></article></Reveal>)}
        </div>
      </section>

      <section id="experience" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow={layout.eyebrows[5]} title={t("section.experience")} description={ui.experienceDescription} /></Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {experience.map((role,i)=>{ const [localizedTitle, localizedBullet] = dataCopy.experience[role.id] ?? [role.title, role.bullets[0]]; return <Reveal key={role.id} delay={i*45}><article className="h-full rounded-[4px] border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40"><div className="font-mono text-[9px] uppercase tracking-wider text-teal">{role.period}</div><h3 className="mt-2 text-[15px] font-semibold">{localizedTitle}</h3><p className="mt-1 text-[11px] text-muted">{role.org} · {role.place}</p><p className="mt-4 text-[11px] leading-5 text-muted">{localizedBullet}</p><span className="mt-4 inline-flex items-center gap-1 text-[10px] text-teal">{t("actionExploreRole")} <ArrowUpRight size={12}/></span></article></Reveal>; })}
          </div>
          <div className="mt-6"><a href={localizeHref(locale, "/experience")} className="pill-outline inline-flex">{t("actionViewExperience")} <ArrowUpRight size={14}/></a></div>
        </div>
      </section>


      <section id="direction" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal>
            <SectionHeading
              eyebrow="PURPOSE / DIRECTION"
              title="Build technology that makes people and organizations more capable."
              description="The direction behind my work: practical engineering, responsible use of technology and systems that create lasting value."
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Vision", "A world where technology makes businesses and communities more capable, connected and productive."],
              ["Mission", "Design and build practical software, AI-enabled solutions and dependable digital systems that solve real-world problems."],
              ["Goals", "Build useful automation; deliver reliable and secure products; apply AI responsibly; keep growing as an engineer; and contribute to practical technology for African markets."],
              ["Principles", "Understand the problem before choosing tools. Build for maintainability and real constraints. Verify with tests and evidence. Respect users, data and human oversight."],
            ].map(([title, description], index) => <Reveal key={title} delay={index * 40}>
              <article className="h-full rounded-[4px] border border-line bg-bg p-5">
                <div className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">0{index + 1} / DIRECTION</div>
                <h3 className="mt-3 text-[15px] font-semibold">{title}</h3>
                <p className="mt-2 text-[12px] leading-6 text-muted">{description}</p>
              </article>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section id="foundation" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow={layout.eyebrows[6]} title={t("section.foundation")} description={ui.foundationDescription} /></Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          <div><div className="mb-4 flex items-center gap-2"><GraduationCap size={16} className="text-teal"/><h3 className="text-[13px] font-semibold">{ui.education}</h3></div><div className="space-y-3">{education.map((e,i)=>{ const [title,detail] = dataCopy.education[i] ?? [e.title,e.detail]; return <div key={e.title} className="border-l border-line-strong pl-4"><div className={mono}>{e.date}</div><h4 className="mt-1 text-[13px] font-semibold">{title}</h4><p className="mt-1 text-[11px] text-muted">{e.org}</p><p className="mt-2 text-[11px] leading-5 text-muted">{detail}</p></div>; })}</div></div>
          <div className="md:col-span-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-teal"/><h3 className="text-[13px] font-semibold">{ui.ciscoBadges}</h3><span className="font-mono text-[9px] text-muted">{layout.credentialCount}</span></div>
              <a href="https://www.credly.com/users/wanyoike-edwards" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-teal hover:text-fg">{ui.viewCredly} <ArrowUpRight size={12}/></a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ciscoBadges.map((badge,i)=><Reveal key={badge.title} delay={i*35}>
                <a href="https://www.credly.com/users/wanyoike-edwards" target="_blank" rel="noreferrer" className="group flex h-full gap-3 rounded-[5px] border border-line bg-bg p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_12px_32px_rgba(20,184,166,.08)]">
                  <img src={badge.image} alt={badge.title + " · " + layout.credentialType} loading="lazy" className="h-[76px] w-[76px] shrink-0 object-contain transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-105"/>
                  <div className="min-w-0">
                    <h4 className="text-[12px] font-semibold leading-5">{badge.title}</h4>
                    <p className="mt-1 text-[10px] text-muted">{badge.issuer} · {layout.issuedLabel} {badge.issued}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-teal">{layout.credentialType}</p>
                    <p className="mt-2 text-[10px] leading-5 text-muted">{layout.badgeSkills[i]?.join(" · ") ?? badge.skills.join(" · ")}</p>
                    <span className="mt-2 inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-teal">{layout.viewOnCredly} <ArrowUpRight size={10}/></span>
                  </div>
                </a>
              </Reveal>)}
            </div>
            <div className="mt-7 border-t border-line pt-5">
              <h3 className="mb-3 text-[12px] font-semibold">{ui.additionalProgrammes}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {certifications.map((c,i)=>{ const [title,detail] = dataCopy.certifications[i] ?? [c.title,c.detail]; return <div key={c.title} className="rounded-[4px] border border-line bg-bg p-4"><h4 className="text-[12px] font-semibold">{title}</h4><p className="mt-1 text-[10px] text-muted">{c.org}</p><p className="mt-2 text-[11px] leading-5 text-muted">{detail}</p></div>; })}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-6"><div className={mono}>{ui.areasToBuild}</div><div className="mt-3 flex flex-wrap gap-2">{interests.map((x,i)=><span key={x} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">{dataCopy.interests[i] ?? x}</span>)}</div></div>
      </section>

      <section className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow={layout.eyebrows[7]} title={t("section.beyondCode")} description={ui.beyondCodeDescription} /></Reveal>
          <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {icon:Bot,title:"AI, AGI & intelligent agents",desc:"Reasoning systems, agent workflows, model evaluation, human oversight and the open research questions around general intelligence.",tags:["LLMs","AI agents","Evaluation"]},
              {icon:Network,title:"Blockchain & Web3",desc:"Decentralized applications, Solidity, smart-contract patterns, token standards and exchange mechanisms.",tags:["Solidity","Smart contracts","DEX"]},
              {icon:ShieldCheck,title:"Cryptography & security",desc:"The foundations of digital trust: hashing, public-key concepts, signatures, secure APIs and post-quantum migration.",tags:["RSA concepts","SHA-256","PQC"]},
              {icon:Code2,title:"Software engineering",desc:"Reliable application architecture, maintainable APIs, testing, developer experience and full-stack product delivery.",tags:["Python","TypeScript","FastAPI"]},
              {icon:Workflow,title:"DevOps & automation",desc:"Connecting development and operations through repeatable workflows, CI/CD, observability and supervised automation.",tags:["CI/CD","AIOps","Workflows"]},
              {icon:Database,title:"Data & digital infrastructure",desc:"Information systems, data quality, interoperability and technology that helps essential services operate more reliably.",tags:["Data systems","APIs","Integration"]},
            ].map((item,i)=><Reveal key={item.title} delay={i*35}><article className="beyond-card h-full rounded-[4px] border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_14px_36px_-28px_var(--teal)]"><div className="flex items-center justify-between"><item.icon size={18} className="beyond-icon text-teal"/><span className="font-mono text-[9px] text-muted">0{i+1} / 06</span></div><h3 className="mt-5 text-[14px] font-semibold">{extra.beyondCode[i]?.[0] ?? item.title}</h3><p className="mt-2 min-h-[76px] text-[11px] leading-6 text-muted">{extra.beyondCode[i]?.[1] ?? item.desc}</p><div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map(tag=><span key={tag} className="rounded border border-line px-2 py-1 font-mono text-[8px] text-muted">{tag}</span>)}</div></article></Reveal>)}
          </div>
          <Accordion type="single" collapsible className="border-t border-line">
            {[[ui.faq1q,ui.faq1a],[ui.faq2q,ui.faq2a],[ui.faq3q,ui.faq3a],[ui.faq4q,ui.faq4a]].map(([q,a],i)=><AccordionItem key={q} value={"item-"+i} className="border-line"><AccordionTrigger className="text-left text-[13px] hover:no-underline">{q}</AccordionTrigger><AccordionContent className="max-w-[650px] text-[12px] leading-6 text-muted">{a}</AccordionContent></AccordionItem>)}
          </Accordion>
        </div>
      </section>

      <section id="research" className="border-y border-line bg-elev/35 py-20 sm:py-24">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow={layout.eyebrows[8]} title={t("section.research")} description={t("researchDescription")} /></Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
            <span className="font-mono text-[9px] uppercase tracking-[.14em] text-muted">{ui.researchFeed}</span>
            <span className="inline-flex items-center gap-2 font-mono text-[9px] text-teal"><span className="h-1.5 w-1.5 rounded-full bg-teal"/> {ui.sourceLinkedUpdates}</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {date:"03 DEC 2026",source:"NIST · POST-QUANTUM SECURITY",tag:"CRYPTOGRAPHY",title:"NIST responds to new research on cryptographic security",desc:"NIST says its current post-quantum standards remain sound while urging organizations to accelerate careful migration away from quantum-vulnerable cryptography.",url:"https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security"},
              {date:"03 DEC 2026",source:"OPENAI · SAFETY & ALIGNMENT",tag:"AI EVALUATION",title:"How AI alignment is measured",desc:"A practical overview of static evaluations, monitoring during training and deployment, and adversarial auditing—along with the limits of each method.",url:"https://openai.com/index/how-we-measure-alignment/"},
              {date:"02 DEC 2026",source:"OPENAI · ECONOMIC RESEARCH",tag:"AI IN THE WORKPLACE",title:"The demand for frontier intelligence",desc:"OpenAI reports increased business use of large reasoning models and examines how usage varies across technical roles and task categories.",url:"https://openai.com/index/the-demand-for-frontier-intelligence/"},
              {date:"27 OCT 2026",source:"NIST · NISTIR 8547",tag:"POST-QUANTUM MIGRATION",title:"Transitioning to post-quantum cryptography standards",desc:"NIST's finalized migration report describes the move from quantum-vulnerable public-key standards toward post-quantum signature and key-establishment schemes.",url:"https://www.nist.gov/publications/transition-post-quantum-cryptography-standards"},
            ].map((item,i)=><Reveal key={item.url} delay={i*45}>
              <article className="research-card group flex h-full flex-col rounded-[5px] border border-line bg-bg p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3"><span className="font-mono text-[9px] text-teal">{item.date}</span><span className="font-mono text-[9px] tracking-[.12em] text-muted">{extra.researchTags[i] ?? item.tag}</span></div>
                <div className="mt-5 font-mono text-[9px] uppercase tracking-[.12em] text-muted">{getHomeResearchSource(locale, i)}</div>
                <h3 className="mt-2 text-[17px] font-semibold tracking-tight">{extra.research[i]?.[0] ?? item.title}</h3>
                <p className="mt-3 flex-1 text-[12px] leading-6 text-muted">{extra.research[i]?.[1] ?? item.desc}</p>
                <div className="mt-4 rounded border border-line bg-elev/40 p-3" aria-hidden="true">
                  <svg viewBox="0 0 220 46" className="h-10 w-full text-teal">
                    <circle cx="18" cy="23" r="6" fill="currentColor" opacity=".85"/>
                    <circle cx="110" cy="23" r="6" fill="currentColor" opacity=".55"/>
                    <circle cx="202" cy="23" r="6" fill="currentColor" opacity=".85"/>
                    <path d="M24 23 H104 M116 23 H196" stroke="currentColor" strokeWidth="1.2" opacity=".45"/>
                  </svg>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-muted">Source → portfolio note → original publisher</p>
                </div>
                <p className="mt-3 text-[11px] leading-5 text-muted">Portfolio note: this card summarises the linked publisher update. It is not an original research paper and does not add findings beyond the source.</p>
                <a href={item.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-wider text-teal transition-colors hover:text-fg">{t("actionReadSource")} <ArrowUpRight size={12}/></a>
              </article>
            </Reveal>)}
          </div>
          <p className="mt-5 text-[10px] leading-5 text-muted">{t("researchEditorialNote")}</p>
          <p className="mt-2 text-[10px] leading-5 text-muted">TODO: a live research feed is not connected. These four entries remain the dated, source-linked updates already published on this portfolio. No newer confirmed updates have been added.</p>
        </div>
      </section>

      <section id="contact" className={sectionClass + " py-20 sm:py-28"}>
        <div className="overflow-hidden rounded-[6px] border border-line bg-elev p-6 sm:p-9 lg:p-10">
          <div className={mono}>{layout.eyebrows[9]}</div>
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(250px,.85fr)] lg:gap-12">
            <div>
              <h2 className="max-w-[560px] font-display text-[clamp(2.3rem,6vw,4.1rem)] leading-[1.02] tracking-[-.05em]">{t("home.haveSystem")}</h2>
              <p className="mt-4 max-w-[520px] text-[14px] leading-7 text-muted">{t("contactIntro")}</p>
              <p className="mt-3 max-w-[520px] text-[13px] leading-6 text-muted">{t("contactIntroExtra")}</p>
              <form className="contact-form mt-7 space-y-4" onSubmit={handleContactSubmit} onFocus={() => setContactFocused(true)} onBlur={() => setContactFocused(false)}>
                <label className="sr-only" aria-hidden="true">{layout.honeypotLabel}<input type="text" name="website" tabIndex={-1} autoComplete="off"/></label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{t("contact.yourName")}</span><input required autoComplete="name" value={contactName} onChange={(event) => setContactName(event.target.value)} placeholder={t("contactNamePlaceholder")} className="contact-input"/></label>
                  <label className="block"><span className="mb-2 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{t("contact.email")}</span><input required type="email" autoComplete="email" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} placeholder="you@example.com" className="contact-input"/></label>
                </div>
                <label className="block"><span className="mb-2 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{t("contact.message")}</span><textarea required rows={4} value={contactMessage} onChange={(event) => setContactMessage(event.target.value)} placeholder={t("contactMessagePlaceholder")} className="contact-input resize-y"/></label>
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className="pill-primary">{t("contact.prepare")} <ArrowUpRight size={15}/></button>
                  <span role="status" aria-live="polite" className="text-[12px] leading-5 text-muted">{contactStatus || t("contact.mailHint")}</span>
                </div>
              </form>
            </div>
            <aside className={"contact-companion flex min-h-[260px] flex-col items-center justify-center rounded-[5px] border border-line bg-bg px-5 py-7 text-center " + (contactFocused ? "is-focused " : "") + (contactMessage.trim() ? "has-message" : "")} aria-live="polite">
              <div className="contact-art relative flex h-[190px] w-full max-w-[290px] items-center justify-center">
                <div className="contact-art-halo" aria-hidden="true"/>
                <svg viewBox="0 0 80 90" className="contact-walker absolute left-2 top-8 z-20 h-[72px] w-[64px] text-teal" aria-hidden="true">
                  <circle cx="40" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M40 24 V52 M40 34 L26 46 M40 34 L54 46 M40 52 L28 74 M40 52 L54 74" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <p className="absolute bottom-1 left-2 right-2 z-20 text-center font-mono text-[8px] uppercase tracking-wider text-muted">TODO: Lottie file not supplied · walking figure is a local SVG stand-in</p>
                <svg viewBox="0 0 280 190" role="img" aria-label={ui.contactArtAlt} className="relative z-10 h-full w-full overflow-visible">
                  <path className="contact-flight-path" d="M28 42 C76 4 198 4 244 56 C273 90 234 146 185 145" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" opacity=".35"/>
                  <g className="contact-plane"><path d="M198 39 L254 18 L233 72 L220 52 Z" fill="var(--bg-elev-2)" stroke="var(--fg-muted)" strokeWidth="1.4" strokeLinejoin="round"/><path d="M220 52 L254 18" fill="none" stroke="var(--fg-muted)" strokeWidth="1.2"/><path d="M220 52 L218 66 L229 58" fill="none" stroke="var(--fg-muted)" strokeWidth="1.2" strokeLinejoin="round"/></g>
                  <g className="contact-envelope">
                    <rect x="48" y="77" width="150" height="91" rx="5" fill="var(--bg-elev)" stroke="var(--line-strong)" strokeWidth="1.5"/>
                    <path d="M50 82 L123 137 L196 82" fill="none" stroke="var(--fg-muted)" strokeWidth="1.6" strokeLinejoin="round"/>
                    <path className="contact-flap" d="M50 83 L123 135 L196 83" fill="var(--bg-elev-2)" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M53 164 L102 122 M193 164 L144 122" fill="none" stroke="var(--line-strong)" strokeWidth="1.2"/>
                    <circle cx="123" cy="137" r="3.5" fill="var(--teal)"/>
                  </g>
                  <circle className="contact-spark spark-one" cx="40" cy="113" r="3" fill="var(--teal)"/>
                  <circle className="contact-spark spark-two" cx="228" cy="127" r="2.5" fill="var(--fg-muted)"/>
                  <path className="contact-spark spark-three" d="M75 37 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4z" fill="var(--teal)" opacity=".75"/>
                </svg>
              </div>
              <p className="font-display text-[21px] tracking-[-.03em] text-fg">{contactMessage.trim() ? ui.contactVisualMessage : contactFocused ? ui.contactVisualFocused : ui.contactVisualStart}</p>
              <p className="mt-2 max-w-[270px] text-[13px] leading-6 text-muted">{contactMessage.trim() ? t("contactPreviewAdd") : t("contactPreviewSmall")}</p>
            </aside>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-line pt-5 sm:gap-2" aria-label={ui.contactLinks}>
            <a href={"mailto:"+profile.email} aria-label={ui.sendEmail} title={ui.sendEmail} className="contact-social-icon"><Mail size={19}/></a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="contact-social-icon"><MessageCircle size={19}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={ui.visitLinkedIn} title={ui.visitLinkedIn} className="contact-social-icon"><Linkedin size={19}/></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label={ui.visitGitHub} title={ui.visitGitHub} className="contact-social-icon"><Github size={19}/></a>
            <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(profile.location)} target="_blank" rel="noreferrer" aria-label={layout.heroLocation} title={profile.location} className="contact-social-icon"><MapPin size={19}/></a>
          </div>
          <CoffeeTip />
        </div>
      </section>

      <footer className="border-t border-line py-7">
        <div className={sectionClass + " flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"}>
          <div className="order-1"><div className="font-display text-[15px] uppercase tracking-wide"><NameLetterFlip text="WANYOIKE EDWARDS" /></div><p className="mt-1 font-mono text-[9px] text-muted">{t("footer.descriptor")}</p></div>
          <div className="order-2 flex flex-wrap items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label={ui.visitGitHub} title={ui.visitGitHub} className="footer-social-icon"><Github size={18}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={ui.visitLinkedIn} title={ui.visitLinkedIn} className="footer-social-icon"><Linkedin size={18}/></a>
            <Link href={localizeHref(locale, "/about")} className="font-mono text-[9px] uppercase tracking-wider text-muted hover:text-fg">{additions.about}</Link>
          </div>
          <PortfolioQr caption={additions.qrCaption} alt={additions.qrAlt} />
          <p className="order-3 font-mono text-[9px] text-muted">© {new Date().getFullYear()} WANYOIKE MARK EDWARDS</p>
        </div>
      </footer>
    </main>
  );
}
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Bot, Braces, Check, Code2, Database, Download, Github, Linkedin,
  GraduationCap, Mail, MapPin, Network, ShieldCheck, Terminal, Workflow,
} from "lucide-react";
import { profile, projects, capabilities, impact, timeline, experience, education, certifications, ciscoBadges, interests } from "@/lib/data";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Navbar } from "@/components/site/Navbar";
import { Reveal } from "@/components/site/Reveal";
import { LogoFlipShowcase } from "@/components/site/LogoFlipShowcase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/components/i18n/LanguageProvider";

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
  const selected = skillGroups.find((group) => group.id === selectedSkill);
  const route = "M50 5 A45 45 0 1 1 49.99 5";
  const chips = [
    ["DNS", "infrastructure"], ["API", "backend"], ["SAP", "automation"],
    ["LLM", "ai"], ["SQL", "languages"], ["CI/CD", "automation"],
  ] as const;
  return (
    <div
      className="network-visual relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[8px] border border-line bg-[#020b0b] cursor-crosshair"
      aria-label="Interactive circular skills network. Select a highlighted node or capability tag to explore skills."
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
        <span className="font-mono text-[10px] uppercase tracking-[.12em] text-white/75">Capability network / interactive</span>
      </div>
      <div className="absolute right-4 top-4 z-10 text-right">
        <div className="font-display text-[28px] leading-none text-teal">08</div>
        <div className="font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Skill clusters</div>
      </div>
      <svg viewBox="0 0 100 100" className="network-signal absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Select a highlighted node to inspect its skills">
        {networkEdges.map(([from, to]) => <line key={`${from}-${to}`} x1={activeNodes[from].x} y1={activeNodes[from].y} x2={activeNodes[to].x} y2={activeNodes[to].y} className="network-line network-line-soft" />)}
        {activeNodes.map((node, index) => {
          const groupIndex = skillNodeIndexes.indexOf(index);
          const group = groupIndex >= 0 ? skillGroups[groupIndex] : null;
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
        {chips.map(([label, group]) => <button key={label} type="button" onClick={() => setSelectedSkill(group)} className={"rounded-[3px] border min-h-[36px] px-2.5 py-2 font-mono text-[9px] backdrop-blur-sm transition-colors " + (selectedSkill === group ? "border-teal bg-teal/20 text-white" : "border-white/20 bg-[#03100f]/85 text-white/80 hover:border-teal hover:text-white")}>{label}</button>)}
      </div>
      <div className="absolute bottom-[58px] left-4 z-10 font-mono text-[8px] uppercase tracking-[.12em] text-white/60">Select a glowing node or tag</div>
      {selected && <div className="skill-detail absolute left-4 right-4 top-14 z-20 max-w-[340px] rounded-[4px] border border-teal/40 bg-[#03100f]/95 p-4 text-white shadow-2xl backdrop-blur-md sm:left-auto sm:right-5 sm:top-14">
        <div className="flex items-start justify-between gap-3">
          <div><div className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">Capability / selected</div><h3 className="mt-1 text-[15px] font-semibold">{selected.title}</h3></div>
          <button type="button" onClick={() => setSelectedSkill(null)} aria-label="Close skill details" className="rounded border border-white/20 px-2 py-1 text-xs text-white/70 hover:border-teal hover:text-white">Close</button>
        </div>
        <p className="mt-2 text-[11px] leading-5 text-white/70">{selected.detail}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{selected.items.map((item) => <span key={item} className="rounded-[3px] border border-white/15 bg-white/[.06] px-2 py-1 font-mono text-[9px] text-white/85">{item}</span>)}</div>
        <Link href={selected.evidenceHref} className="mt-4 inline-flex min-h-[32px] items-center gap-2 border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#9be8d9] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70cdbb]">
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
      <span className="name-letter-row" key={word}>
        {Array.from(word).map((letter, position) => (
          <span key={word + "-" + position} className="name-letter" style={{ animationDelay: (position * 38) + "ms" }}>{letter}</span>
        ))}
      </span>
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
      setDisplay(prefix + value.toLocaleString("en-US") + suffix);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else frame.current = null;
    };
    frame.current = requestAnimationFrame(tick);
  }, [row.result]);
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
  return <button type="button" onClick={runCount} className="impact-card group text-left" aria-label={`Replay count-up for ${row.label}: ${row.result}`}>
    <div className="flex items-start justify-between gap-3"><span className="font-mono text-[9px] uppercase tracking-[.13em] text-muted">{row.org} · {row.period}</span><span className="text-[10px] text-teal opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Replay ↻</span></div>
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
        aria-label="Interactive technology constellation. Select a technology to view its area of use.">
        <div className="tech-scene-grid" aria-hidden="true" />
        <div className="tech-orbit orbit-one" aria-hidden="true" />
        <div className="tech-orbit orbit-two" aria-hidden="true" />
        <div className="tech-core" style={{ transform: `translate(-50%, -50%) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <div className="tech-core-inner"><span className="font-mono text-[8px] uppercase tracking-[.18em] text-muted">Technology stack</span><span className="mt-2 font-display text-[25px] tracking-[-.05em] text-fg">Build / connect</span><span className="mt-1 font-mono text-[8px] uppercase tracking-wider text-muted">Select a node</span></div>
        </div>
        {technologyItems.map((tech, index) => {
          const angle = (index / technologyItems.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * 39;
          const y = 50 + Math.sin(angle) * 38;
          return <button key={tech.name} type="button" onClick={() => setActive(index)} aria-pressed={active === index}
            className={"tech-orb absolute z-10 flex min-h-[34px] items-center justify-center rounded-full border px-3 font-mono text-[9px] shadow-sm transition-all duration-300 " + (active === index ? "tech-orb-active border-fg bg-bg text-fg" : "border-line-strong bg-bg/95 text-muted hover:-translate-y-1 hover:border-fg/50 hover:text-fg")}
            style={{ left: x + "%", top: y + "%", animationDelay: (index * -.31) + "s" }}>{tech.name}</button>;
        })}
      </div>
      <div className="rounded-[5px] border border-line bg-elev/45 p-5 sm:p-6">
        <div className={mono}>SELECTED TECHNOLOGY / {String(active + 1).padStart(2, "0")}</div>
        <div className="mt-4 font-display text-[clamp(1.8rem,4vw,2.6rem)] tracking-[-.045em] text-fg">{activeTech.name}</div>
        <p className="mt-2 text-[12px] leading-6 text-muted">{activeTech.group}. Explore how this technology fits into the software, automation and infrastructure work represented across the portfolio.</p>
        <div className="mt-5 border-t border-line pt-4"><div className="font-mono text-[9px] uppercase tracking-wider text-muted">Related areas</div><div className="mt-2 flex flex-wrap gap-2">{["Projects", "Capabilities", "Technical workflows"].map((label) => <span key={label} className="rounded-[3px] border border-line px-2.5 py-1.5 font-mono text-[9px] text-muted">{label}</span>)}</div></div>
        <p className="mt-5 text-[10px] leading-5 text-muted">Technology labels reflect tools and concepts represented in the listed projects and experience. Select a node using a mouse, touch or keyboard.</p>
      </div>
    </div>
  );
}

function AgentPreview() {
  const [mode, setMode] = useState<"software" | "support" | "network">("software");
  const [networkFocus, setNetworkFocus] = useState<"dns" | "dhcp" | "directory">("dns");
  const focusCopy = {
    dns: "DNS translates a service name into the network address a client needs to reach it.",
    dhcp: "DHCP provides clients with network configuration such as an IP address, gateway and DNS server.",
    directory: "Directory services centralise identity, authentication and access to managed resources.",
  };
  const tabs = [
    ["software", "Software workflow"],
    ["support", "IT support"],
    ["network", "Network services"],
  ] as const;
  return (
    <div className="overflow-hidden rounded-[4px] border border-line bg-[#11110e] text-[#e8e7df] shadow-[0_18px_60px_-30px_rgba(0,0,0,.65)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f36b42]" /><span className="h-2 w-2 rounded-full bg-[#d9b45b]" /><span className="h-2 w-2 rounded-full bg-[#65b98c]" /><span className="ml-2 font-mono text-[10px] text-white/55">mark / technical-lab</span></div>
        <span className="font-mono text-[9px] text-[#70cdbb]">INTERACTIVE DEMO · SAMPLE DATA</span>
      </div>
      <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-3">
        {tabs.map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={"min-h-[36px] rounded-[3px] border px-3 py-2 font-mono text-[9px] uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70cdbb] " + (mode === id ? "border-[#70cdbb]/70 bg-[#70cdbb]/10 text-[#9be8d9]" : "border-white/10 text-white/55 hover:border-white/30 hover:text-white/85")}>{label}</button>)}
      </div>
      {mode === "software" && <div className="grid md:grid-cols-[1fr_1.08fr]">
        <div className="border-b border-white/10 p-4 md:border-b-0 md:border-r">
          <div className="mb-4 flex items-center gap-2 text-[11px] text-white/50"><Terminal size={13}/> WORKSPACE</div>
          {["src", "  automation", "  integrations", "  workflows", "docs", "  system-map.md", "tests", "  validation.spec.ts"].map((f, i) => <div key={f} className={"flex items-center gap-2 py-1.5 font-mono text-[11px] " + (i === 3 || i === 6 ? "text-[#70cdbb]" : "text-white/60")}><span className="text-white/25">{f.trim().startsWith(" ") ? "↳" : "▸"}</span>{f.trim()}</div>)}
          <div className="mt-5 rounded-[3px] border border-white/10 bg-white/[.035] p-3"><div className="mb-2 flex items-center gap-2 font-mono text-[10px] text-white/45"><Braces size={12}/> workflow.ts</div><div className="space-y-1 font-mono text-[10px] leading-relaxed sm:text-[11px]"><p><span className="text-[#c792ea]">async function</span> <span className="text-[#82aaff]">runWorkflow</span>() {"{"}</p><p className="pl-3 text-[#89ddff]">const context = await inspect();</p><p className="pl-3 text-[#89ddff]">const plan = map(context);</p><p className="pl-3 text-[#c3e88d]">return verify(plan);</p><p>{"}"}</p></div></div>
        </div>
        <div className="p-4"><div className="mb-4 flex items-center gap-2 text-[11px] text-white/50"><Bot size={14}/> BUILD PLAN <span className="ml-auto rounded-full bg-[#70cdbb]/10 px-2 py-1 text-[9px] text-[#70cdbb]">IN PROGRESS</span></div><p className="mb-4 text-[13px] leading-relaxed text-white/80">Turn a loosely defined task into a repeatable, testable workflow.</p><div className="space-y-3">{[["01","Inspect the current system"],["02","Map the required workflow"],["03","Implement the smallest useful change"],["04","Test, verify and document"]].map(([n,label],i)=><div key={n} className="flex items-center gap-3 text-[11px]"><span className="font-mono text-white/30">{n}</span><span className={"grid h-4 w-4 place-items-center rounded-full border " + (i<2 ? "border-[#70cdbb] bg-[#70cdbb] text-[#11110e]" : "border-white/25 text-white/35")}>{i<2 ? <Check size={10}/> : <span className="h-1 w-1 rounded-full bg-current"/>}</span><span className="text-white/75">{label}</span></div>)}</div><div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] text-white/40">4 stages · human-reviewed · documented</div></div>
      </div>}
      {mode === "support" && <div className="grid gap-5 p-4 md:grid-cols-[1fr_1fr]">
        <div><div className="mb-3 flex items-center gap-2 text-[11px] text-white/50"><Terminal size={13}/> SERVICE DESK / SAMPLE TICKET</div><div className="rounded border border-white/10 bg-white/[.035] p-3"><div className="flex justify-between gap-3"><span className="font-mono text-[10px] text-[#70cdbb]">TICKET #IT-014</span><span className="font-mono text-[9px] text-white/40">SIMULATED</span></div><h3 className="mt-2 text-[13px] font-semibold">User cannot access an internal service</h3><p className="mt-2 text-[11px] leading-5 text-white/55">Example workflow for structured troubleshooting. No live company systems are connected.</p></div></div>
        <div><div className="mb-3 text-[11px] text-white/50">RESOLUTION PATH</div><div className="space-y-2">{["Capture the issue and affected user","Check device, network and name resolution","Test access and isolate the failing layer","Apply approved fix or escalate","Confirm service restored and document"].map((step,i)=><div key={step} className="flex items-center gap-3 rounded border border-white/10 px-3 py-2"><span className="font-mono text-[9px] text-[#70cdbb]">0{i+1}</span><span className="text-[10px] text-white/75">{step}</span></div>)}</div></div>
      </div>}
      {mode === "network" && <div className="p-4">
        <div className="mb-4 text-[11px] text-white/50">SELECT A NETWORK SERVICE TO EXPLORE</div>
        <div className="grid gap-2 sm:grid-cols-3">{[["dns","DNS","Name resolution"],["dhcp","DHCP","Address assignment"],["directory","Active Directory","Identity & access"]].map(([id,label,sub])=><button key={id} type="button" onClick={() => setNetworkFocus(id as typeof networkFocus)} className={"rounded border p-3 text-left transition-colors " + (networkFocus===id ? "border-[#70cdbb]/70 bg-[#70cdbb]/10" : "border-white/10 bg-white/[.025] hover:border-white/30")}><span className="block font-mono text-[11px] text-[#9be8d9]">{label}</span><span className="mt-1 block text-[10px] text-white/45">{sub}</span></button>)}</div>
        <div className="mt-4 rounded border border-white/10 bg-white/[.035] p-4"><div className="font-mono text-[9px] uppercase tracking-wider text-[#70cdbb]">Service explanation</div><p className="mt-2 text-[12px] leading-6 text-white/75">{focusCopy[networkFocus]}</p><div className="mt-3 flex flex-wrap items-center gap-2 text-[9px] font-mono text-white/40"><span>CLIENT</span><span>→</span><span>{networkFocus==="dns" ? "DNS SERVER" : networkFocus==="dhcp" ? "DHCP SERVER" : "DIRECTORY SERVICE"}</span><span>→</span><span>NETWORK RESOURCE</span></div></div>
      </div>}
      <div className="border-t border-white/10 px-4 py-3 font-mono text-[9px] text-white/35">Illustrative learning demos · sample scenarios · no production environment access</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-7 flex flex-col gap-2"><span className={mono}>{eyebrow}</span><h2 className="section-title text-[22px] sm:text-[25px]">{title}</h2>{description && <p className="max-w-[620px] text-[14px] leading-7 text-muted">{description}</p>}</div>;
}

export default function Home() {
  const { t } = useLanguage();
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
    setContactStatus("Sending your message…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: contactName.trim(), email: contactEmail.trim(), message: contactMessage.trim(), website }),
      });
      if (response.ok) {
        setContactStatus("Your message has been sent. Thank you.");
        setContactName("");
        setContactEmail("");
        setContactMessage("");
        form.reset();
        return;
      }
      if (response.status === 503) setContactStatus("Direct delivery is not configured yet. Opening your email app instead.");
      else throw new Error("Message delivery is temporarily unavailable.");
    } catch {
      setContactStatus("Direct delivery is unavailable. Opening your email app instead.");
    }
    const subject = `Portfolio enquiry from ${contactName.trim()}`;
    const body = `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\n${contactMessage.trim()}`;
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
          <a href="#contact" className="hero-meta-chip inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-teal pulse-dot"/> NAIROBI, KENYA <ArrowUpRight size={11}/></a>
          <a href="#contact" className="hero-meta-chip font-mono text-[10px] text-subtle">AVAILABLE FOR SELECT PROJECTS · 2026 <ArrowUpRight size={10}/></a>
        </div>
        <div className="grid gap-9 md:grid-cols-[minmax(0,1fr)_minmax(300px,.82fr)] md:items-center xl:gap-12">
          <div className="min-w-0">
            <p className={mono}>{t("footer.descriptor")}</p>
            <RotatingName />
            <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-muted">{profile.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="pill-primary">Start a conversation <ArrowUpRight size={15}/></a>
              <a href={profile.cvAi} download className="pill-outline py-2.5">{t("nav.downloadCv")} <Download size={14}/></a>
              <a href="/experience" className="pill-outline py-2.5">{t("home.exploreExperience")} <ArrowUpRight size={14}/></a>
            </div>
          </div>
          <div className="min-w-0 w-full max-w-[420px] justify-self-center md:justify-self-end">
            <NetworkVisual />
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
          {[["01","AI & automation"],["02","Full-stack builds"],["03","ICT infrastructure"],["04","Enterprise systems"]].map(([n,t]) => <div key={n} className="flex items-center gap-3"><span className="font-mono text-[10px] text-teal">{n}</span><span className="text-[12px] text-muted">{t}</span></div>)}
        </div>
      </section>

      <LogoFlipShowcase />

      <section className="border-y border-line bg-elev/45 py-16 sm:py-20">
        <div className={sectionClass}>
          <div className="mb-6 flex items-end justify-between gap-4"><div><span className={mono}>A WORKING METHOD</span><h2 className="mt-2 font-display text-[clamp(1.8rem,5vw,3rem)] leading-tight tracking-[-.04em]">From a messy problem<br/>to a working system.</h2></div><span className="hidden font-mono text-[10px] text-muted sm:block">FIG. 01 / PROCESS</span></div>
          <AgentPreview />
          <p className="mt-4 max-w-[650px] text-[12px] leading-6 text-muted">A visual concept for how I approach technical work: understand the existing environment, make a plan, implement carefully, then verify and document. This is a portfolio illustration, not a live agent session.</p>
        </div>
      </section>

      <section id="work" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow="01 / SELECTED WORK" title="Projects built to solve real problems." description="A portfolio of independent builds and explorations across cultural AI, health information, application security, Web3, defensive security and energy-efficiency systems." /></Reveal>
        <div className="grid gap-3">
          {projects.map((project, index) => <Reveal key={project.id} delay={index * 70}>
            <article className="group grid gap-5 rounded-[4px] border border-line bg-elev/55 p-4 transition-colors hover:bg-elev sm:grid-cols-[.78fr_1.22fr] sm:items-center sm:p-5">
              <div className={"project-tile tile-" + project.tileVariant}>
                <div className="relative z-10 flex h-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-widest opacity-60">PROJECT / 0{index + 1}</span><ArrowUpRight size={16}/></div>
                  <div><div className="font-display text-[clamp(2rem,5vw,3.5rem)] tracking-[-.05em]">{project.tile}</div><div className="mt-1 font-mono text-[9px] uppercase tracking-[.15em] opacity-60">{project.stack.slice(0,3).join(" · ")}</div></div>
                </div>
              </div>
              <div className="py-1">
                <div className={mono}>{project.label}</div><h3 className="mt-2 text-[17px] font-semibold tracking-tight">{project.title}</h3><p className="mt-2 text-[13px] leading-6 text-muted">{project.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{project.stack.map((tech) => <span key={tech} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{tech}</span>)}</div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {project.href && <a className="link-accent text-[12px]" href={project.href} target={project.href.startsWith("/") ? undefined : "_blank"} rel={project.href.startsWith("/") ? undefined : "noreferrer"}>{project.hrefLabel || "Open project"} <ArrowUpRight size={13}/></a>}
                  {project.demo && <a className="link-accent text-[12px]" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={13}/></a>}
                  {project.repo && <a className="link-accent text-[12px]" href={project.repo} target="_blank" rel="noreferrer"><Github size={13}/> Source code <ArrowUpRight size={13}/></a>}
                  {project.presentation && <a className="link-accent text-[12px]" href={project.presentation} target="_blank" rel="noreferrer">Presentation <ArrowUpRight size={13}/></a>}
                  {project.video && <a className="link-accent text-[12px]" href={project.video} target="_blank" rel="noreferrer">Demo video <ArrowUpRight size={13}/></a>}
                </div>
              </div>
            </article>
          </Reveal>)}
        </div>
      </section>

      <section id="capabilities" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="02 / CAPABILITIES" title="Built for software and the systems around it." description="A practical mix of engineering, infrastructure and operational experience—connecting the application layer to the people and processes that depend on it." /></Reveal>
          <div className="divide-y divide-line border-y border-line">
            {capabilities.map((item, i) => <Reveal key={i} delay={i * 35} className="grid gap-2 py-5 sm:grid-cols-[.65fr_1.35fr] sm:gap-8"><div className="flex items-start gap-3"><span className="font-mono text-[10px] text-teal">0{i+1}</span><h3 className="text-[14px] font-semibold">{item.title.join(" ")}</h3></div><p className="text-[13px] leading-6 text-muted">{item.body}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section id="impact" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow="03 / SELECTED IMPACT" title="Evidence over adjectives." description="A few concrete outcomes and scale indicators drawn from the roles and projects documented in my CV." /></Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {impact.map((row) => <ImpactMetric key={row.label} row={row} />)}
        </div>
        <p className="mt-4 text-[10px] leading-5 text-muted">Figures reflect the experience and project details supplied in the CVs; they are not independently audited benchmarks. Select any metric to replay its count-up animation.</p>
      </section>

      <section id="timeline" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="04 / CAREER TIMELINE" title="A path across support, systems and software." description="Select a milestone to see the role or learning experience behind it." /></Reveal>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {(["all","work","learning"] as const).map((f) => <button key={f} onClick={() => setTimelineFilter(f)} className={"rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors " + (timelineFilter === f ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong")}>{f === "all" ? "All milestones" : f}</button>)}
          </div>
          <div className="rounded-[4px] border border-line bg-bg p-4 sm:p-6">
            <div className="mb-5 flex justify-between font-mono text-[9px] text-muted"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div>
            <div className="space-y-4">{filteredTimeline.map((item) => {
              const left = Math.max(0, ((item.start - 2021) / 5.95) * 100);
              const width = Math.max(item.end === item.start ? 1.5 : 2.5, ((item.end - item.start) / 5.95) * 100);
              return <button key={item.id} onClick={() => setActiveTimeline(item.id)} className="group grid w-full grid-cols-[105px_1fr] items-center gap-3 text-left sm:grid-cols-[145px_1fr]">
                <span className={"truncate text-[10px] " + (activeTimeline === item.id ? "font-semibold text-fg" : "text-muted")}>{item.short}</span>
                <span className="relative h-5 rounded-[2px] bg-elev-2"><span className={"absolute top-0 h-full rounded-[2px] transition-all " + (activeTimeline === item.id ? "bg-teal" : item.kind === "work" ? "bg-fg/45 group-hover:bg-fg/70" : "bg-accent/55 group-hover:bg-accent")} style={{left: left + "%", width: width + "%"}} /></span>
              </button>;
            })}</div>
            <div className="mt-6 border-t border-line pt-4 sm:flex sm:items-start sm:justify-between">
              <div><div className={mono}>{selectedTimeline.kind === "work" ? "WORK EXPERIENCE" : "EDUCATION / PROJECT"}</div><h3 className="mt-1 text-[15px] font-semibold">{selectedTimeline.role}</h3><p className="mt-1 text-[12px] text-muted">{selectedTimeline.org}</p></div>
              <div className="mt-3 text-left sm:mt-0 sm:text-right"><div className="font-mono text-[11px] text-teal">{selectedTimeline.startLabel} — {selectedTimeline.endLabel}</div><div className="mt-1 text-[10px] text-muted">{selectedTimeline.duration}</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow="05 / ACROSS THE STACK" title="Technology is useful when it connects." description="I enjoy working between the layers: building interfaces, integrating services, supporting infrastructure and making systems usable." /></Reveal>
        <TechConstellation />
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            {icon: Bot,title:"AI & workflow automation",desc:"LLM integrations, prompt design, workflow mapping and practical automations.",tags:["LLM APIs","RAG concepts","Make","Zapier"]},
            {icon: Network,title:"Infrastructure & operations",desc:"Networks, identity, virtualisation, disaster recovery and technical support.",tags:["DNS / DHCP","Active Directory","Hyper-V","Docker"]},
            {icon: Code2,title:"Full-stack engineering",desc:"Web applications, APIs, data models and deployment workflows.",tags:["Python","FastAPI","React","TypeScript"]},
            {icon: Database,title:"Enterprise & data systems",desc:"ERP/CRM support, SAP workflows, data quality, documentation and training.",tags:["SAP","SQL","Postman","Data QA"]},
          ].map((card,i) => <Reveal key={card.title} delay={i*50}><article className="h-full rounded-[4px] border border-line bg-elev/60 p-5"><div className="mb-7 flex items-center justify-between"><card.icon size={19} className="text-teal"/><span className={mono}>0{i+1} / 04</span></div><h3 className="text-[15px] font-semibold">{card.title}</h3><p className="mt-2 min-h-[48px] text-[12px] leading-6 text-muted">{card.desc}</p><div className="mt-5 flex flex-wrap gap-1.5">{card.tags.map(t=><span key={t} className="rounded-[3px] bg-elev-2 px-2 py-1 font-mono text-[9px] text-muted">{t}</span>)}</div></article></Reveal>)}
        </div>
      </section>

      <section id="experience" className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="06 / EXPERIENCE" title="Experience across people, platforms and infrastructure." description="From enterprise IT support and registration operations to SAP workflows and independent software development. Explore the responsibilities, systems and technical context behind each role." /></Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {experience.map((role,i)=><Reveal key={role.id} delay={i*45}><article className="h-full rounded-[4px] border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40"><div className="font-mono text-[9px] uppercase tracking-wider text-teal">{role.period}</div><h3 className="mt-2 text-[15px] font-semibold">{role.title}</h3><p className="mt-1 text-[11px] text-muted">{role.org} · {role.place}</p><p className="mt-4 text-[11px] leading-5 text-muted">{role.bullets[0]}</p><span className="mt-4 inline-flex items-center gap-1 text-[10px] text-teal">Explore role details <ArrowUpRight size={12}/></span></article></Reveal>)}
          </div>
          <div className="mt-6"><a href="/experience" className="pill-outline inline-flex">View detailed professional experience <ArrowUpRight size={14}/></a></div>
        </div>
      </section>

      <section id="foundation" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow="07 / FOUNDATION" title="Learning, credentials and direction." description="Formal training and focused learning have supported a career that moves between software, infrastructure and service delivery." /></Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          <div><div className="mb-4 flex items-center gap-2"><GraduationCap size={16} className="text-teal"/><h3 className="text-[13px] font-semibold">Education</h3></div><div className="space-y-3">{education.map(e=><div key={e.title} className="border-l border-line-strong pl-4"><div className={mono}>{e.date}</div><h4 className="mt-1 text-[13px] font-semibold">{e.title}</h4><p className="mt-1 text-[11px] text-muted">{e.org}</p><p className="mt-2 text-[11px] leading-5 text-muted">{e.detail}</p></div>)}</div></div>
          <div className="md:col-span-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-teal"/><h3 className="text-[13px] font-semibold">Cisco cybersecurity badges</h3><span className="font-mono text-[9px] text-muted">05 CREDENTIALS</span></div>
              <a href="https://www.credly.com/users/wanyoike-edwards" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-teal hover:text-fg">View Credly profile <ArrowUpRight size={12}/></a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ciscoBadges.map((badge,i)=><Reveal key={badge.title} delay={i*35}>
                <a href="https://www.credly.com/users/wanyoike-edwards" target="_blank" rel="noreferrer" className="group flex h-full gap-3 rounded-[5px] border border-line bg-bg p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_12px_32px_rgba(20,184,166,.08)]">
                  <img src={badge.image} alt={badge.title + " Cisco Credly badge"} loading="lazy" className="h-[76px] w-[76px] shrink-0 object-contain transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-105"/>
                  <div className="min-w-0">
                    <h4 className="text-[12px] font-semibold leading-5">{badge.title}</h4>
                    <p className="mt-1 text-[10px] text-muted">{badge.issuer} · Issued {badge.issued}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-teal">{badge.credentialType}</p>
                    <p className="mt-2 text-[10px] leading-5 text-muted">{badge.skills.join(" · ")}</p>
                    <span className="mt-2 inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-teal">View on Credly <ArrowUpRight size={10}/></span>
                  </div>
                </a>
              </Reveal>)}
            </div>
            <div className="mt-7 border-t border-line pt-5">
              <h3 className="mb-3 text-[12px] font-semibold">Additional programmes</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {certifications.map(c=><div key={c.title} className="rounded-[4px] border border-line bg-bg p-4"><h4 className="text-[12px] font-semibold">{c.title}</h4><p className="mt-1 text-[10px] text-muted">{c.org}</p><p className="mt-2 text-[11px] leading-5 text-muted">{c.detail}</p></div>)}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-6"><div className={mono}>AREAS I WANT TO BUILD IN</div><div className="mt-3 flex flex-wrap gap-2">{interests.map(x=><span key={x} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">{x}</span>)}</div></div>
      </section>

      <section className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="08 / BEYOND THE CODE" title="A practical, curious builder." description="The questions and technologies I keep exploring beyond day-to-day delivery—from intelligent systems to cryptography and decentralized software." /></Reveal>
          <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {icon:Bot,title:"AI, AGI & intelligent agents",desc:"Reasoning systems, agent workflows, model evaluation, human oversight and the open research questions around general intelligence.",tags:["LLMs","AI agents","Evaluation"]},
              {icon:Network,title:"Blockchain & Web3",desc:"Decentralized applications, Solidity, smart-contract patterns, token standards and exchange mechanisms.",tags:["Solidity","Smart contracts","DEX"]},
              {icon:ShieldCheck,title:"Cryptography & security",desc:"The foundations of digital trust: hashing, public-key concepts, signatures, secure APIs and post-quantum migration.",tags:["RSA concepts","SHA-256","PQC"]},
              {icon:Code2,title:"Software engineering",desc:"Reliable application architecture, maintainable APIs, testing, developer experience and full-stack product delivery.",tags:["Python","TypeScript","FastAPI"]},
              {icon:Workflow,title:"DevOps & automation",desc:"Connecting development and operations through repeatable workflows, CI/CD, observability and supervised automation.",tags:["CI/CD","AIOps","Workflows"]},
              {icon:Database,title:"Data & digital infrastructure",desc:"Information systems, data quality, interoperability and technology that helps essential services operate more reliably.",tags:["Data systems","APIs","Integration"]},
            ].map((item,i)=><Reveal key={item.title} delay={i*35}><article className="h-full rounded-[4px] border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_14px_36px_-28px_var(--teal)]"><div className="flex items-center justify-between"><item.icon size={18} className="text-teal"/><span className="font-mono text-[9px] text-muted">0{i+1} / 06</span></div><h3 className="mt-5 text-[14px] font-semibold">{item.title}</h3><p className="mt-2 min-h-[76px] text-[11px] leading-6 text-muted">{item.desc}</p><div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map(tag=><span key={tag} className="rounded border border-line px-2 py-1 font-mono text-[8px] text-muted">{tag}</span>)}</div></article></Reveal>)}
          </div>
          <Accordion type="single" collapsible className="border-t border-line">
            {[
              ["Who is Wanyoike Mark Edwards?","A Nairobi-based software and ICT systems professional with experience across IT support, enterprise systems, compliance and full-stack software projects."],
              ["What kind of work is Mark interested in?","Software engineering, AI-enabled workflow automation, ICT systems, technical support, enterprise applications and technology projects with practical social impact."],
              ["Can I request references?","Professional references are available on request. Referees’ personal contact details are intentionally not published on this public portfolio."],
              ["Which CV should I download?","The AI & Software CV focuses on software, automation and engineering work. The ICT Support CV focuses on infrastructure, end-user support and enterprise systems."],
            ].map(([q,a],i)=><AccordionItem key={q} value={"item-"+i} className="border-line"><AccordionTrigger className="text-left text-[13px] hover:no-underline">{q}</AccordionTrigger><AccordionContent className="max-w-[650px] text-[12px] leading-6 text-muted">{a}</AccordionContent></AccordionItem>)}
          </Accordion>
        </div>
      </section>

      <section id="research" className="border-y border-line bg-elev/35 py-20 sm:py-24">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="08 / RESEARCH & INTELLIGENCE" title="Research, grounded in primary sources." description="A curated research desk covering intelligent systems, AI evaluation and cryptographic resilience. Each update links to its original publisher and carries its publication date." /></Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
            <span className="font-mono text-[9px] uppercase tracking-[.14em] text-muted">Editorial feed / verified sources</span>
            <span className="inline-flex items-center gap-2 font-mono text-[9px] text-teal"><span className="h-1.5 w-1.5 rounded-full bg-teal"/> SOURCE-LINKED UPDATES</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {date:"03 DEC 2026",source:"NIST · POST-QUANTUM SECURITY",tag:"CRYPTOGRAPHY",title:"NIST responds to new research on cryptographic security",desc:"NIST says its current post-quantum standards remain sound while urging organizations to accelerate careful migration away from quantum-vulnerable cryptography.",url:"https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security"},
              {date:"03 DEC 2026",source:"OPENAI · SAFETY & ALIGNMENT",tag:"AI EVALUATION",title:"How AI alignment is measured",desc:"A practical overview of static evaluations, monitoring during training and deployment, and adversarial auditing—along with the limits of each method.",url:"https://openai.com/index/how-we-measure-alignment/"},
              {date:"02 DEC 2026",source:"OPENAI · ECONOMIC RESEARCH",tag:"AI IN THE WORKPLACE",title:"The demand for frontier intelligence",desc:"OpenAI reports increased business use of large reasoning models and examines how usage varies across technical roles and task categories.",url:"https://openai.com/index/the-demand-for-frontier-intelligence/"},
              {date:"27 OCT 2026",source:"NIST · NISTIR 8547",tag:"POST-QUANTUM MIGRATION",title:"Transitioning to post-quantum cryptography standards",desc:"NIST's finalized migration report describes the move from quantum-vulnerable public-key standards toward post-quantum signature and key-establishment schemes.",url:"https://www.nist.gov/publications/transition-post-quantum-cryptography-standards"},
            ].map((item,i)=><Reveal key={item.url} delay={i*45}>
              <article className="research-card group flex h-full flex-col rounded-[5px] border border-line bg-bg p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3"><span className="font-mono text-[9px] text-teal">{item.date}</span><span className="font-mono text-[9px] tracking-[.12em] text-muted">{item.tag}</span></div>
                <div className="mt-5 font-mono text-[9px] uppercase tracking-[.12em] text-muted">{item.source}</div>
                <h3 className="mt-2 text-[17px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 flex-1 text-[12px] leading-6 text-muted">{item.desc}</p>
                <a href={item.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-wider text-teal transition-colors hover:text-fg">Read original source <ArrowUpRight size={12}/></a>
              </article>
            </Reveal>)}
          </div>
          <p className="mt-5 text-[10px] leading-5 text-muted">Editorial note: summaries are written for this portfolio; original findings, publication dates and claims belong to the linked publishers. This page is a curated feed, not an autonomous live research agent.</p>
        </div>
      </section>

      <section id="contact" className={sectionClass + " py-20 sm:py-28"}>
        <div className="overflow-hidden rounded-[6px] border border-line bg-elev p-6 sm:p-9 lg:p-10">
          <div className={mono}>09 / CONTACT</div>
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(250px,.85fr)] lg:gap-12">
            <div>
              <h2 className="max-w-[560px] font-display text-[clamp(2.3rem,6vw,4.1rem)] leading-[1.02] tracking-[-.05em]">{t("home.haveSystem")}</h2>
              <p className="mt-4 max-w-[520px] text-[14px] leading-7 text-muted">Tell me what you’re working on, what feels difficult and what a useful outcome would look like. I’m interested in thoughtful work across software, AI, automation and systems.</p>
              <form className="contact-form mt-7 space-y-4" onSubmit={handleContactSubmit} onFocus={() => setContactFocused(true)} onBlur={() => setContactFocused(false)}>
                <label className="sr-only" aria-hidden="true">Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off"/></label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{t("contact.yourName")}</span><input required autoComplete="name" value={contactName} onChange={(event) => setContactName(event.target.value)} placeholder="How should I address you?" className="contact-input"/></label>
                  <label className="block"><span className="mb-2 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{t("contact.email")}</span><input required type="email" autoComplete="email" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} placeholder="you@example.com" className="contact-input"/></label>
                </div>
                <label className="block"><span className="mb-2 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{t("contact.message")}</span><textarea required rows={4} value={contactMessage} onChange={(event) => setContactMessage(event.target.value)} placeholder="A little context about what you have in mind..." className="contact-input resize-y"/></label>
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className="pill-primary">{t("contact.prepare")} <ArrowUpRight size={15}/></button>
                  <span className="text-[12px] leading-5 text-muted">{contactStatus || t("contact.mailHint")}</span>
                </div>
              </form>
            </div>
            <aside className={"contact-companion flex min-h-[260px] flex-col items-center justify-center rounded-[5px] border border-line bg-bg px-5 py-7 text-center " + (contactFocused ? "is-focused " : "") + (contactMessage.trim() ? "has-message" : "")} aria-live="polite">
              <div className="contact-art relative flex h-[190px] w-full max-w-[290px] items-center justify-center">
                <div className="contact-art-halo" aria-hidden="true"/>
                <svg viewBox="0 0 280 190" role="img" aria-label="An illustrated envelope and paper plane representing a message being sent" className="relative z-10 h-full w-full overflow-visible">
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
              <p className="font-display text-[21px] tracking-[-.03em] text-fg">{contactMessage.trim() ? "A message is taking shape." : contactFocused ? "I'm following along." : "A good conversation starts here."}</p>
              <p className="mt-2 max-w-[270px] text-[13px] leading-6 text-muted">{contactMessage.trim() ? "Add any final details, then prepare your message." : "A small note is enough to get the conversation moving."}</p>
            </aside>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-line pt-5 sm:gap-2" aria-label="Contact and profile links">
            <a href={"mailto:"+profile.email} aria-label="Send email" title="Email" className="contact-social-icon"><Mail size={19}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Visit LinkedIn profile" title="LinkedIn" className="contact-social-icon"><Linkedin size={19}/></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub profile" title="GitHub" className="contact-social-icon"><Github size={19}/></a>
            <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(profile.location)} target="_blank" rel="noreferrer" aria-label={"Location: "+profile.location} title={profile.location} className="contact-social-icon"><MapPin size={19}/></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-7">
        <div className={sectionClass + " flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"}>
          <div className="order-1"><div className="font-display text-[15px] uppercase tracking-wide">WANYOIKE EDWARDS</div><p className="mt-1 font-mono text-[9px] text-muted">SOFTWARE · SYSTEMS · AUTOMATION</p></div>
          <div className="order-2 flex flex-wrap items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub profile" title="GitHub" className="footer-social-icon"><Github size={18}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Visit LinkedIn profile" title="LinkedIn" className="footer-social-icon"><Linkedin size={18}/></a>

          </div>
          <p className="order-3 font-mono text-[9px] text-muted">© {new Date().getFullYear()} WANYOIKE MARK EDWARDS</p>
        </div>
      </footer>
    </main>
  );
}
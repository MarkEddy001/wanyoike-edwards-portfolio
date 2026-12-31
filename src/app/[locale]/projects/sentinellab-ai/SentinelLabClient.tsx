"use client";


import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeHref } from "@/lib/i18n/locale-path";
import {
  ArrowLeft, ArrowUpRight, CheckCircle2, Database, FileSearch,
  LockKeyhole, Network, Server, ShieldCheck, Workflow,
} from "lucide-react";

const layers = [
  ["API layer", "FastAPI endpoints expose controlled operations for assets, events and findings."],
  ["Authentication", "Agent credentials are checked before protected operations are accepted."],
  ["Policy gateway", "Asset scope and permitted actions are evaluated before an operation proceeds."],
  ["Data layer", "SQLite stores the local lab records used by the offline-first prototype."],
  ["Replay & analysis", "Wazuh-shaped alert fixtures can be replayed for repeatable connector and parser tests."],
] as const;

const modules = {
  inventory: {
    title: "Asset inventory",
    body: "Maintains a scoped view of lab assets and their permitted capabilities. This helps keep activity tied to explicitly defined systems.",
    tags: ["Asset records", "Lab scope", "Read inventory"],
  },
  policy: {
    title: "Authentication and policy",
    body: "Checks the identity of an agent and evaluates whether the requested operation is allowed for the selected asset and scope.",
    tags: ["API authentication", "Role permissions", "Action allowlists"],
  },
  events: {
    title: "Events and findings",
    body: "Accepts structured events and stores findings for review. The current prototype focuses on traceable, controlled ingestion rather than autonomous response.",
    tags: ["Event ingestion", "Finding records", "Audit context"],
  },
  replay: {
    title: "Offline Wazuh replay",
    body: "Uses supplied alert fixtures to exercise parsing and connector behaviour without requiring a live Wazuh manager or external security environment.",
    tags: ["JSON fixtures", "Replay tests", "Repeatable validation"],
  },
} as const;

export default function SentinelLabPage() {
  const { locale } = useLanguage();
  const [activeModule, setActiveModule] = useState<keyof typeof modules>("inventory");
  const selected = modules[activeModule];

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line"><div className="container-narrow flex items-center justify-between py-4"><Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-2 text-[12px] text-muted hover:text-fg"><ArrowLeft size={14}/> Portfolio</Link><Link href={localizeHref(locale, "/experience")} className="text-[12px] text-teal hover:text-fg">Experience <ArrowUpRight size={13}/></Link></div></header>
      <section className="container-narrow py-16 sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-teal">INDEPENDENT PROJECT / DEFENSIVE SECURITY</p>
        <div className="mt-5 flex flex-wrap items-center gap-3"><h1 className="font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-none tracking-[-.06em]">SentinelLab AI</h1><span className="rounded-full border border-teal/40 bg-teal/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-teal">Prototype</span><span className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-muted">Offline defensive lab · not a live SOC</span></div>
        <p className="mt-6 max-w-[760px] text-[15px] leading-7 text-muted">An offline defensive security-operations prototype exploring how asset visibility, agent authentication, policy-controlled actions, structured security events, audit history and approval gates can fit into one reviewable workflow.</p>
        <div className="mt-9 flex flex-wrap gap-2">{["Python","FastAPI","SQLite","API authentication","Policy controls","Wazuh replay"].map(x=><span key={x} className="rounded border border-line px-3 py-1.5 font-mono text-[9px] text-muted">{x}</span>)}</div>
        <p className="mt-5 max-w-[760px] text-[12px] leading-6 text-muted">No public GitHub repository named SentinelLab was found under MarkEddy001 during this update. The case study therefore describes the documented offline prototype and does not invent a source link. If the repository is private or named differently, that URL should be added after it is confirmed.</p>
      </section>
      <section className="border-y border-line bg-elev/30"><div className="container-narrow py-14 sm:py-20">
        <div className="mb-8"><p className="font-mono text-[10px] uppercase tracking-wider text-muted">01 / SYSTEM ARCHITECTURE</p><h2 className="mt-2 text-2xl font-semibold">A controlled path from agent to finding.</h2><p className="mt-3 max-w-[700px] text-[13px] leading-6 text-muted">The architecture is intentionally layered so identity, permission checks, storage and event processing remain understandable and testable.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{layers.map(([title,body],i)=><article key={title} className="rounded border border-line bg-bg p-4"><div className="font-mono text-[10px] text-teal">0{i+1}</div><h3 className="mt-3 text-[13px] font-semibold">{title}</h3><p className="mt-2 text-[11px] leading-5 text-muted">{body}</p>{i<layers.length-1&&<div className="mt-4 hidden text-teal lg:block">↓</div>}</article>)}</div>
      </div></section>
      <section className="container-narrow py-14 sm:py-20">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">02 / INTERACTIVE MODULE EXPLORER</p><h2 className="mt-2 text-2xl font-semibold">Explore the main components.</h2>
        <div className="mt-7 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="grid grid-cols-2 gap-2">{([[ "inventory","Inventory",Database],["policy","Policy & auth",LockKeyhole],["events","Events & findings",FileSearch],["replay","Alert replay",Workflow]] as const).map(([id,label,Icon])=><button key={id} type="button" onClick={()=>setActiveModule(id)} className={"flex min-h-[104px] flex-col items-start justify-between rounded border p-4 text-left transition-all "+(activeModule===id?"border-teal/60 bg-elev":"border-line bg-bg hover:border-line-strong")}><Icon size={18} className="text-teal"/><span className="text-[12px] font-semibold">{label}</span></button>)}</div>
          <div className="rounded border border-line bg-elev/50 p-5 sm:p-7"><p className="font-mono text-[9px] uppercase tracking-wider text-teal">Selected module</p><h3 className="mt-3 text-xl font-semibold">{selected.title}</h3><p className="mt-3 text-[13px] leading-7 text-muted">{selected.body}</p><div className="mt-5 flex flex-wrap gap-2">{selected.tags.map(t=><span key={t} className="rounded border border-line bg-bg px-2.5 py-1.5 font-mono text-[9px] text-muted">{t}</span>)}</div></div>
        </div>
      </section>
      <section className="border-y border-line bg-elev/30"><div className="container-narrow py-14 sm:py-20">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">03 / DEVELOPMENT AND VALIDATION</p><h2 className="mt-2 text-2xl font-semibold">Built offline, tested in controlled stages.</h2>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          <article className="rounded border border-line bg-bg p-5"><Server size={19} className="text-teal"/><h3 className="mt-4 text-[13px] font-semibold">Local-first development</h3><p className="mt-2 text-[11px] leading-6 text-muted">The project was developed on a local machine with a Python virtual environment and a lightweight API stack.</p></article>
          <article className="rounded border border-line bg-bg p-5"><ShieldCheck size={19} className="text-teal"/><h3 className="mt-4 text-[13px] font-semibold">Defined lab boundaries</h3><p className="mt-2 text-[11px] leading-6 text-muted">Assets and allowed operations are explicitly scoped. The portfolio describes defensive lab functionality, not unrestricted scanning or autonomous response.</p></article>
          <article className="rounded border border-line bg-bg p-5"><CheckCircle2 size={19} className="text-teal"/><h3 className="mt-4 text-[13px] font-semibold">Repeatable test evidence</h3><p className="mt-2 text-[11px] leading-6 text-muted">Automated tests cover API behaviour, authentication, policy enforcement, connector parsing and offline alert replay.</p></article>
        </div>
        <div className="mt-6 rounded border border-line bg-bg p-5"><div className="flex items-center gap-2 text-[11px] font-semibold"><Network size={15} className="text-teal"/> Integration status</div><p className="mt-2 text-[11px] leading-6 text-muted">Wazuh is currently represented through offline alert fixtures and replay tests. This case study does not claim a live production Wazuh connection or a deployed security operations centre.</p></div>
      </div></section>
      <section className="container-narrow py-14 sm:py-20"><div className="rounded border border-line bg-elev p-6 sm:p-8"><p className="font-mono text-[10px] uppercase tracking-wider text-teal">04 / WHAT COMES NEXT</p><h2 className="mt-3 text-2xl font-semibold">From a tested prototype to a usable analyst workspace.</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2">{["A clearer analyst dashboard for assets, events and findings","More documented connector adapters and fixture coverage","Role-aware review flows and audit history","Deployment hardening, observability and operator documentation"].map(x=><li key={x} className="flex gap-2 text-[12px] leading-6 text-muted"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"/>{x}</li>)}</ul></div><div className="mt-8 flex flex-wrap gap-4 text-[11px]"><Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-1 text-muted hover:text-fg">← Home</Link><Link href={localizeHref(locale, "/experience")} className="inline-flex items-center gap-1 text-teal hover:text-fg">Related professional experience <ArrowUpRight size={12}/></Link></div></section>
      <footer className="border-t border-line py-6"><div className="container-narrow text-[10px] text-muted">SENTINELLAB AI · INDEPENDENT PROJECT · PROTOTYPE</div></footer>
    </main>
  );
}

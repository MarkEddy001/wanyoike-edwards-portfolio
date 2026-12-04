"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight, Bot, Braces, Check, Code2, Database, Download, Github,
  Globe2, GraduationCap, Mail, MapPin, Network, ShieldCheck, Terminal,
} from "lucide-react";
import { profile, projects, capabilities, impact, timeline, experience, education, certifications, interests } from "@/lib/data";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Navbar } from "@/components/site/Navbar";
import { Reveal } from "@/components/site/Reveal";
import { ThemeSwitcher } from "@/components/theme";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const sectionClass = "container-narrow";
const mono = "font-mono text-[11px] uppercase tracking-[.12em] text-muted";

function NetworkVisual() {
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const nodes = Array.from({ length: 42 }, (_, i) => ({
    x: 24 + (i % 7) * 15 + Math.sin(i * 4) * 2.2,
    y: 14 + Math.floor(i / 7) * 16 + Math.cos(i * 2) * 2,
  }));
  const activeNodes = nodes.map((node) => {
    if (!pointer) return node;
    const dx = node.x - pointer.x;
    const dy = node.y - pointer.y;
    const distance = Math.hypot(dx, dy) || 1;
    const influence = Math.max(0, 1 - distance / 28);
    const movement = influence * 4.5;
    return {
      x: node.x + (dx / distance) * movement,
      y: node.y + (dy / distance) * movement,
    };
  });
  const route = "M3 81 L20 72 L35 75 L50 49 L66 54 L82 28 L98 35 L121 12";
  return (
    <div
      className="network-visual relative h-[245px] overflow-hidden rounded-[4px] border border-line bg-[#020b0b] cursor-crosshair sm:h-[340px]"
      aria-label="Interactive animated technical network visualization. Move your pointer over the graph to make nearby nodes respond."
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((event.clientX - bounds.left) / bounds.width) * 124,
          y: ((event.clientY - bounds.top) / bounds.height) * 112,
        });
      }}
      onPointerLeave={() => setPointer(null)}
    >
      <img
        src="https://fstech.digital/images/blog/dados-substantivos-negocio-cover.jpg"
        alt="Abstract connected-node network visualization"
        className="network-hero-image absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="network-image-tint absolute inset-0" />
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-teal pulse-dot" />
        <span className={mono}>Systems map / live</span>
      </div>
      <svg viewBox="0 0 124 112" className="network-signal absolute inset-0 h-full w-full" preserveAspectRatio="none" role="img" aria-label="Animated connected nodes respond to pointer movement">
        {activeNodes.map((n, i) => {
          const right = activeNodes[i + 1];
          const down = activeNodes[i + 7];
          return <g key={i}>
            {i % 7 !== 6 && right && <line x1={n.x} y1={n.y} x2={right.x} y2={right.y} className="network-line network-line-soft" />}
            {down && <line x1={n.x} y1={n.y} x2={down.x} y2={down.y} className="network-line network-line-soft" />}
            <circle cx={n.x} cy={n.y} r={i % 5 === 0 ? 1.15 : .65} className={i % 5 === 0 ? "network-node active" : "network-node"} />
          </g>;
        })}
        {pointer && <circle cx={pointer.x} cy={pointer.y} r="7" className="network-cursor" />}
        <path d={route} className="network-route" />
        <path d={route} className="network-signal-trail" />
        <circle r="2" className="network-packet"><animateMotion dur="7s" repeatCount="indefinite" path={route} /></circle>
        <circle r="1.2" className="network-packet packet-secondary"><animateMotion dur="9s" begin="-4s" repeatCount="indefinite" path={route} /></circle>
      </svg>
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap gap-2">
        {["DNS", "API", "SAP", "LLM", "SQL", "CI/CD"].map((t) => <span key={t} className="rounded-[3px] border border-white/15 bg-[#03100f]/75 px-2 py-1 font-mono text-[10px] text-white/80 backdrop-blur-sm">{t}</span>)}
      </div>
      <div className="absolute right-4 top-4 z-10 text-right">
        <div className="font-display text-[28px] leading-none text-teal">01—06</div>
        <div className="font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Connected layers</div>
      </div>
      <div className="pointer-events-none absolute bottom-14 right-4 z-10 font-mono text-[9px] uppercase tracking-[.12em] text-white/45">Move pointer to explore</div>
      <div className="pointer-events-none absolute inset-0 network-scanline" />
    </div>
  );
}
function AgentPreview() {
  const steps = [
    ["01", "Inspect existing systems", "complete"],
    ["02", "Map the workflow", "complete"],
    ["03", "Build a reliable solution", "active"],
    ["04", "Verify and document", "pending"],
  ];
  return (
    <div className="overflow-hidden rounded-[4px] border border-line bg-[#11110e] text-[#e8e7df] shadow-[0_18px_60px_-30px_rgba(0,0,0,.65)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f36b42]" /><span className="h-2 w-2 rounded-full bg-[#d9b45b]" /><span className="h-2 w-2 rounded-full bg-[#65b98c]" /><span className="ml-2 font-mono text-[10px] text-white/45">mark / systems-agent</span></div>
        <span className="font-mono text-[10px] text-[#70cdbb]">SESSION 001</span>
      </div>
      <div className="grid md:grid-cols-[1fr_1.08fr]">
        <div className="border-b border-white/10 p-4 md:border-b-0 md:border-r">
          <div className="mb-4 flex items-center gap-2 text-[11px] text-white/45"><Terminal size={13} /> WORKSPACE</div>
          {["src", "  automation", "  integrations", "  workflows", "docs", "  system-map.md", "tests", "  validation.spec.ts"].map((f, i) => <div key={f} className={"flex items-center gap-2 py-1.5 font-mono text-[11px] " + (i === 3 || i === 6 ? "text-[#70cdbb]" : "text-white/60")}><span className="text-white/25">{f.trim().startsWith(" ") ? "↳" : "▸"}</span>{f.trim()}</div>)}
          <div className="mt-5 rounded-[3px] border border-white/10 bg-white/[.035] p-3">
            <div className="mb-2 flex items-center gap-2 font-mono text-[10px] text-white/40"><Braces size={12}/> workflow.ts</div>
            <div className="space-y-1 font-mono text-[10px] leading-relaxed sm:text-[11px]"><p><span className="text-[#c792ea]">async function</span> <span className="text-[#82aaff]">runWorkflow</span>() {"{"}</p><p className="pl-3 text-[#89ddff]">const context = await inspect();</p><p className="pl-3 text-[#89ddff]">const plan = map(context);</p><p className="pl-3 text-[#c3e88d]">return verify(plan);</p><p>{"}"}</p></div>
          </div>
        </div>
        <div className="p-4">
          <div className="mb-4 flex items-center gap-2 text-[11px] text-white/45"><Bot size={14}/> BUILD PLAN <span className="ml-auto rounded-full bg-[#70cdbb]/10 px-2 py-1 text-[9px] text-[#70cdbb]">IN PROGRESS</span></div>
          <p className="mb-4 text-[13px] leading-relaxed text-white/80">Design a workflow that reduces repetitive work without compromising data quality.</p>
          <div className="space-y-3">{steps.map(([n, label, status]) => <div key={n} className="flex items-start gap-3"><span className="pt-0.5 font-mono text-[10px] text-white/30">{n}</span><span className={"mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border " + (status === "complete" ? "border-[#70cdbb] bg-[#70cdbb] text-[#11110e]" : status === "active" ? "border-[#70cdbb] text-[#70cdbb]" : "border-white/20 text-white/20")}>{status === "complete" ? <Check size={10}/> : status === "active" ? <span className="h-1.5 w-1.5 rounded-full bg-current"/> : null}</span><span className={"text-[11px] " + (status === "pending" ? "text-white/30" : "text-white/75")}>{label}</span></div>)}</div>
          <div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] text-white/35">4 stages · human-reviewed · documented</div>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-7 flex flex-col gap-2"><span className={mono}>{eyebrow}</span><h2 className="section-title text-[22px] sm:text-[25px]">{title}</h2>{description && <p className="max-w-[620px] text-[14px] leading-7 text-muted">{description}</p>}</div>;
}

export default function Home() {
  const [timelineFilter, setTimelineFilter] = useState<"all" | "work" | "learning">("all");
  const [activeTimeline, setActiveTimeline] = useState("nssf");
  const filteredTimeline = useMemo(() => timeline.filter((item) => timelineFilter === "all" || item.kind === timelineFilter), [timelineFilter]);
  const selectedTimeline = timeline.find((item) => item.id === activeTimeline) ?? timeline[0];

  return (
    <main id="top">
      <AnnouncementBar />
      <Navbar />

      <section className={sectionClass + " pb-16 pt-14 sm:pb-24 sm:pt-24"}>
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-teal pulse-dot"/> NAIROBI, KENYA</span>
          <span className="font-mono text-[10px] text-subtle">AVAILABLE FOR SELECT PROJECTS · 2026</span>
        </div>
        <div className="grid gap-8 md:grid-cols-[1.12fr_.88fr] md:items-end">
          <div>
            <p className={mono}>SOFTWARE · SYSTEMS · AUTOMATION</p>
            <h1 className="mt-4 font-display text-[clamp(3rem,9vw,6.3rem)] uppercase leading-[.88] tracking-[-.055em] text-fg">WANYOIKE<br/><span className="text-muted">MARK</span></h1>
            <p className="mt-6 max-w-[480px] text-[16px] leading-7 text-muted">{profile.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="pill-primary">Start a conversation <ArrowUpRight size={15}/></a>
              <a href={profile.cvAi} download className="pill-outline py-2.5">Download CV <Download size={14}/></a>
            </div>
          </div>
          <NetworkVisual />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
          {[["01","AI & automation"],["02","Full-stack builds"],["03","ICT infrastructure"],["04","Enterprise systems"]].map(([n,t]) => <div key={n} className="flex items-center gap-3"><span className="font-mono text-[10px] text-teal">{n}</span><span className="text-[12px] text-muted">{t}</span></div>)}
        </div>
      </section>

      <section className="border-y border-line bg-elev/45 py-16 sm:py-20">
        <div className={sectionClass}>
          <div className="mb-6 flex items-end justify-between gap-4"><div><span className={mono}>A WORKING METHOD</span><h2 className="mt-2 font-display text-[clamp(1.8rem,5vw,3rem)] leading-tight tracking-[-.04em]">From a messy problem<br/>to a working system.</h2></div><span className="hidden font-mono text-[10px] text-muted sm:block">FIG. 01 / PROCESS</span></div>
          <AgentPreview />
          <p className="mt-4 max-w-[650px] text-[12px] leading-6 text-muted">A visual concept for how I approach technical work: understand the existing environment, make a plan, implement carefully, then verify and document. This is a portfolio illustration, not a live agent session.</p>
        </div>
      </section>

      <section id="work" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow="01 / SELECTED WORK" title="Projects built to solve real problems." description="A selection of software projects spanning health information, secure application design and decentralized systems." /></Reveal>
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
                {project.href && <a className="link-accent mt-4 text-[12px]" href={project.href} target="_blank" rel="noreferrer">View project <ArrowUpRight size={13}/></a>}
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
        <div className="overflow-x-auto rounded-[4px] border border-line">
          <table className="w-full min-w-[610px] border-collapse text-left text-[12px]">
            <thead className="bg-elev font-mono text-[9px] uppercase tracking-wider text-muted"><tr><th className="px-4 py-3 font-normal">Area</th><th className="bg-hl-bg px-4 py-3 font-normal text-fg">Outcome</th><th className="px-4 py-3 font-normal">Organisation</th><th className="px-4 py-3 font-normal">Period</th></tr></thead>
            <tbody>{impact.map((row) => <tr key={row.label} className="border-t border-line"><td className="px-4 py-3.5"><div className="font-medium">{row.label}</div><div className="mt-1 text-[10px] text-muted">{row.sub}</div></td><td className="bg-hl-bg px-4 py-3.5"><span className="font-display text-[22px] tracking-tight">{row.result}</span>{row.resultNote && <span className="ml-1 text-[10px] text-muted">{row.resultNote}</span>}</td><td className="px-4 py-3.5 text-muted">{row.org}</td><td className="px-4 py-3.5 font-mono text-[10px] text-muted">{row.period}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-[10px] leading-5 text-muted">Figures reflect the experience and project details supplied in the CVs; they are not independently audited benchmarks.</p>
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
        <div className="grid gap-3 sm:grid-cols-2">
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
          <Reveal><SectionHeading eyebrow="06 / EXPERIENCE" title="Work in real operating environments." /></Reveal>
          <div className="space-y-3">{experience.map((role,i)=><Reveal key={role.id} delay={i*40}><article className="rounded-[4px] border border-line bg-bg p-5"><div className="flex flex-col justify-between gap-2 sm:flex-row"><div><h3 className="text-[15px] font-semibold">{role.title}</h3><p className="mt-1 text-[12px] text-muted">{role.org} · {role.place}</p></div><span className="font-mono text-[10px] text-teal">{role.period}</span></div><ul className="mt-4 space-y-2">{role.bullets.map(b=><li key={b} className="flex gap-2 text-[12px] leading-6 text-muted"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal"/>{b}</li>)}</ul></article></Reveal>)}</div>
        </div>
      </section>

      <section id="foundation" className={sectionClass + " py-16 sm:py-20"}>
        <Reveal><SectionHeading eyebrow="07 / FOUNDATION" title="Learning, credentials and direction." description="Formal training and focused learning have supported a career that moves between software, infrastructure and service delivery." /></Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          <div><div className="mb-4 flex items-center gap-2"><GraduationCap size={16} className="text-teal"/><h3 className="text-[13px] font-semibold">Education</h3></div><div className="space-y-3">{education.map(e=><div key={e.title} className="border-l border-line-strong pl-4"><div className={mono}>{e.date}</div><h4 className="mt-1 text-[13px] font-semibold">{e.title}</h4><p className="mt-1 text-[11px] text-muted">{e.org}</p><p className="mt-2 text-[11px] leading-5 text-muted">{e.detail}</p></div>)}</div></div>
          <div><div className="mb-4 flex items-center gap-2"><ShieldCheck size={16} className="text-teal"/><h3 className="text-[13px] font-semibold">Certifications & programmes</h3></div><div className="space-y-3">{certifications.map(c=><div key={c.title} className="border-l border-line-strong pl-4"><h4 className="text-[13px] font-semibold">{c.title}</h4><p className="mt-1 text-[11px] text-muted">{c.org}</p><p className="mt-2 text-[11px] leading-5 text-muted">{c.detail}</p></div>)}</div></div>
        </div>
        <div className="mt-10 border-t border-line pt-6"><div className={mono}>AREAS I WANT TO BUILD IN</div><div className="mt-3 flex flex-wrap gap-2">{interests.map(x=><span key={x} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">{x}</span>)}</div></div>
      </section>

      <section className="border-y border-line bg-elev/35 py-16 sm:py-20">
        <div className={sectionClass}>
          <Reveal><SectionHeading eyebrow="08 / A LITTLE MORE" title="A practical, curious builder." description="I’m interested in technology that makes essential services more reliable, helps teams work better and gives people clearer access to information." /></Reveal>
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
          <Reveal><SectionHeading eyebrow="08 / RESEARCH & INTELLIGENCE" title="Questions at the edge of what comes next." description="A developing research notebook on intelligent systems, digital trust and the infrastructure behind emerging technology." /></Reveal>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              {n:"01",tag:"INTELLIGENCE",title:"From narrow AI to AGI",desc:"What distinguishes task-specific systems from more general intelligence? A grounded look at capability, evaluation, agency and the open questions around AGI.",topics:["Model capability","Evaluation","AI agents"]},
              {n:"02",tag:"CRYPTOGRAPHY",title:"The mathematics of digital trust",desc:"How hashing, public-key cryptography and RSA help protect integrity, authenticate identities and secure information moving across networks.",topics:["Hash functions","RSA","Digital signatures"]},
              {n:"03",tag:"WHAT COMES NEXT",title:"Preparing for post-quantum security",desc:"Why quantum computing challenges some public-key cryptography, how post-quantum approaches are being developed, and what a careful migration could involve.",topics:["Quantum threat model","PQC","Crypto agility"]},
            ].map((item,i)=><Reveal key={item.n} delay={i*60}><article className="research-card group flex h-full flex-col rounded-[5px] border border-line bg-bg p-5 sm:p-6">
              <div className="flex items-center justify-between"><span className="font-mono text-[10px] text-teal">{item.n} / NOTE</span><span className="font-mono text-[9px] tracking-[.14em] text-muted">{item.tag}</span></div>
              <div className="my-7 grid h-24 place-items-center overflow-hidden rounded-[3px] border border-line bg-elev">
                {i===0 ? <div className="flex items-center gap-3 font-mono text-[10px] text-muted"><span className="rounded border border-line-strong px-3 py-2">INPUT</span><ArrowUpRight className="text-teal"/><span className="rounded border border-teal/40 bg-teal/10 px-3 py-2 text-teal">MODEL</span><ArrowUpRight className="text-teal"/><span className="rounded border border-line-strong px-3 py-2">OUTPUT</span></div> : i===1 ? <div className="flex items-center gap-2 font-mono text-[10px]"><span className="rounded border border-line-strong px-3 py-2 text-muted">DATA</span><ArrowUpRight className="text-teal"/><span className="rounded border border-teal/40 bg-teal/10 px-3 py-2 text-teal">HASH</span><ArrowUpRight className="text-teal"/><span className="rounded border border-line-strong px-3 py-2 text-muted">VERIFY</span></div> : <div className="flex items-center gap-2 font-mono text-[10px] text-muted"><ShieldCheck size={22} className="text-teal"/><span className="text-teal">CRYPTO</span><span className="text-muted">→</span><span>AGILITY</span><span className="text-muted">→</span><span>RESILIENCE</span></div>}
              </div>
              <h3 className="text-[17px] font-semibold tracking-tight">{item.title}</h3><p className="mt-3 flex-1 text-[12px] leading-6 text-muted">{item.desc}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">{item.topics.map(t=><span key={t} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{t}</span>)}</div>
              <div className="mt-5 border-t border-line pt-3 font-mono text-[9px] uppercase tracking-wider text-teal">Research direction · Notes in development</div>
            </article></Reveal>)}
          </div>
        </div>
      </section>

      <section id="contact" className={sectionClass + " py-20 sm:py-28"}>
        <div className="rounded-[4px] border border-line bg-elev p-6 sm:p-10">
          <div className={mono}>09 / CONTACT</div>
          <div className="mt-4 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div><h2 className="max-w-[560px] font-display text-[clamp(2.3rem,7vw,4.5rem)] leading-[.95] tracking-[-.05em]">Have a system to improve?</h2><p className="mt-4 max-w-[450px] text-[13px] leading-6 text-muted">Let’s talk about the problem, the people using the system and what a useful outcome could look like.</p></div>
            <a href={"mailto:"+profile.email+"?subject=Portfolio%20enquiry"} className="pill-primary w-fit">Get in touch <ArrowUpRight size={15}/></a>
          </div>
          <div className="mt-9 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <a href={"mailto:"+profile.email} className="contact-link"><Mail size={15}/> {profile.email}<ArrowUpRight size={13}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link"><Globe2 size={15}/> LinkedIn<ArrowUpRight size={13}/></a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link"><Github size={15}/> GitHub<ArrowUpRight size={13}/></a>
            <a href={profile.cvAi} download className="contact-link"><Download size={15}/> AI & Software CV<ArrowUpRight size={13}/></a>
            <a href={profile.cvIct} download className="contact-link"><Download size={15}/> ICT Support CV<ArrowUpRight size={13}/></a>
            <div className="contact-link"><MapPin size={15}/> {profile.location}</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-7">
        <div className={sectionClass + " flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"}>
          <div><div className="font-display text-[15px] uppercase tracking-wide">WANYOIKE MARK</div><p className="mt-1 font-mono text-[9px] text-muted">SOFTWARE · SYSTEMS · AUTOMATION</p></div>
          <div className="flex flex-wrap items-center gap-4"><a href={profile.cvAi} download className="text-[11px] text-muted hover:text-fg">AI & Software CV</a><a href={profile.cvIct} download className="text-[11px] text-muted hover:text-fg">ICT Support CV</a><ThemeSwitcher/></div>
          <p className="font-mono text-[9px] text-muted">© {new Date().getFullYear()} WANYOIKE MARK EDWARDS</p>
        </div>
      </footer>
    </main>
  );
}
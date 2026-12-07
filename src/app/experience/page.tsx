"use client";


import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { MessageKey } from "@/components/i18n/LanguageProvider";
import {
  ArrowLeft, ArrowUpRight, Check, Code2, Database,
  Headphones, Network, Server, ShieldCheck, Workflow,
} from "lucide-react";

const roles = [
  {
    id: "nssf",
    number: "01",
    title: "IT Support Technician & Compliance Officer",
    organization: "National Social Security Fund (NSSF)",
    location: "Ukunda, Diani, Kwale",
    period: "Jul 2025 – Jul 2026",
    summary: "A role combining user-facing IT support, registration-data operations, compliance activities and exposure to enterprise infrastructure and disaster-recovery work.",
    responsibilities: [
      "Processed, maintained and reconciled more than 3,000 client registration records, with attention to completeness, accuracy and traceability.",
      "Supported compliance reviews and operational record checks against internal procedures, governance requirements and applicable data-protection practices.",
      "Participated in work associated with the Mombasa regional backup data centre, gaining exposure to DNS and DHCP services, Active Directory and domain controllers, Hyper-V virtualisation and disaster-recovery planning.",
      "Supported network reliability activities connecting the regional environment with head-office services, including basic connectivity checks and troubleshooting.",
      "Reviewed departmental workflows, identified repetitive administrative steps and contributed to process improvements and more consistent handling of registration information.",
    ],
    systems: ["Registration records", "DNS", "DHCP", "Active Directory", "Hyper-V", "Backup & recovery", "Compliance workflows"],
    note: "The data-centre description reflects participation and exposure. It does not claim sole ownership of the infrastructure or production administration of every listed platform.",
  },
  {
    id: "pjd",
    number: "02",
    title: "ICT / SAP Assistant",
    organization: "P.J Dave Flowers Ltd",
    location: "Kenya",
    period: "Sep 2022 – Dec 2022",
    summary: "Enterprise application support focused on SAP workflows, user enablement, documentation and helping business teams work with integrated systems.",
    responsibilities: [
      "Assisted with SAP implementation and module-related workflows, helping teams coordinate business information across enterprise processes.",
      "Supported users with SAP guidance, basic troubleshooting and documentation to improve familiarity with system workflows.",
      "Helped investigate application and user issues, escalating technical faults and supporting continuity of day-to-day operations.",
      "Worked around business-process information and the importance of consistent data moving between departments.",
    ],
    systems: ["SAP workflows", "Enterprise applications", "User support", "Documentation", "Data consistency"],
    note: "The role is described in the context of the 2022 work performed. Current SAP Activate practices are not presented as tools used during that role.",
  },
  {
    id: "cmc",
    number: "03",
    title: "IT Support Technician",
    organization: "CMC Motors Ltd",
    location: "Nairobi",
    period: "Nov 2021 – May 2022",
    summary: "End-user computing and business-application support in an operating business environment, helping staff access dependable hardware, software and network services.",
    responsibilities: [
      "Installed and configured operating systems and company software, supporting a user environment of more than 100 people.",
      "Assisted with network-device configuration and resolved user login and connectivity issues, escalating faults where specialist access was required.",
      "Supported ERP and CRM application setup and user adoption, alongside hardware and software guidance for day-to-day users.",
      "Helped users troubleshoot common workstation, application and access issues and communicated practical steps for restoring normal work.",
    ],
    systems: ["Windows / operating systems", "Workstations", "Switches & routers", "ERP", "CRM", "User support"],
    note: "The scope describes support and assistance, not unrestricted network or server administration.",
  },
  {
    id: "independent",
    number: "04",
    title: "Freelance & Independent Technology Projects",
    organization: "Independent development",
    location: "Remote",
    period: "2026 – Present",
    summary: "Independent software engineering and AI-security development, including an offline-first defensive security operations prototype.",
    responsibilities: [
      "Developing SentinelLab AI, a defensive security operations prototype focused on asset visibility, controlled access, event ingestion and security findings.",
      "Building and testing Python / FastAPI services, authentication controls, policy checks, SQLite-backed records and replayable Wazuh alert fixtures.",
      "Documenting architecture, scope boundaries, test evidence and the distinction between simulated lab activity and production integrations.",
    ],
    systems: ["Python", "FastAPI", "SQLite", "API authentication", "Policy controls", "Wazuh alert replay"],
    note: "SentinelLab AI is an independent project in development, not a completed commercial security platform.",
  },
];

const roleMessageKeys: Record<string, { title: MessageKey; summary: MessageKey }> = {
  nssf: { title: "experience.role.nssf.title", summary: "experience.role.nssf.summary" },
  pjd: { title: "experience.role.pjd.title", summary: "experience.role.pjd.summary" },
  cmc: { title: "experience.role.cmc.title", summary: "experience.role.cmc.summary" },
  independent: { title: "experience.role.independent.title", summary: "experience.role.independent.summary" },
};

const supportStages = [
  ["01", "Capture the issue", "Record the user, device, symptoms, affected service and business impact before changing anything."],
  ["02", "Check the endpoint", "Review power, connectivity, operating-system state, user session and recent changes."],
  ["03", "Trace the service path", "Check the relevant network and application layer, such as address assignment, name resolution or service availability."],
  ["04", "Resolve or escalate", "Apply an authorised fix within scope, or provide a clear escalation with the evidence collected."],
  ["05", "Verify and document", "Confirm the user can work again, record the resolution and note any follow-up action."],
] as const;

const serviceDetails = {
  dns: ["DNS · Name resolution", "DNS maps a human-readable service name to the network address used to reach it. If name resolution fails, a service may appear unavailable even when the network connection itself is working."],
  dhcp: ["DHCP · Address configuration", "DHCP provides a device with network settings such as its IP address, subnet, gateway and DNS server. A configuration issue can prevent a device from communicating correctly."],
  directory: ["Active Directory · Identity", "Directory services centralise user and computer identities, authentication and access to managed resources in a Windows domain environment."],
  virtualization: ["Hyper-V · Virtualisation", "Hyper-V allows supported workloads to run in virtual machines, helping organisations separate systems and plan capacity, recovery and maintenance."],
} as const;

export default function ExperiencePage() {
  const { t } = useLanguage();
  const [activeStage, setActiveStage] = useState(0);
  const [activeService, setActiveService] = useState<keyof typeof serviceDetails>("dns");

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="container-narrow flex items-center justify-between py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"><ArrowLeft size={14}/> Back to portfolio</Link>
          <Link href="/#contact" className="inline-flex items-center gap-1 text-[12px] text-teal hover:text-fg">{t("experience.contact")} <ArrowUpRight size={13}/></Link>
        </div>
      </header>
      <section className="container-narrow py-16 sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-teal">{t("experience.eyebrow")}</p>
        <h1 className="mt-4 max-w-[850px] font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[.96] tracking-[-.055em]">{t("experience.title")}</h1>
        <p className="mt-6 max-w-[700px] text-[15px] leading-7 text-muted">{t("experience.intro")}</p>
        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          {[["03", t("experience.professionalRoles")], ["01", t("experience.independentProject")], ["04", t("experience.technicalEnvironments")]].map(([n,label])=><div key={label} className="rounded border border-line bg-elev/50 p-4"><div className="font-display text-3xl text-teal">{n}</div><div className="mt-1 text-[11px] text-muted">{label}</div></div>)}
        </div>
      </section>
      <section className="border-y border-line bg-elev/30">
        <div className="container-narrow py-14 sm:py-20">
          <div className="mb-8"><p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">01 / PROFESSIONAL HISTORY</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("experience.responsibilitiesContext")}</h2></div>
          <div className="space-y-4">
            {roles.map((role)=><article key={role.id} id={role.id} className="rounded border border-line bg-bg p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">{role.number} / {role.period}</p><h3 className="mt-2 text-xl font-semibold">{t(roleMessageKeys[role.id].title)}</h3><p className="mt-1 text-[12px] text-muted">{role.organization} · {role.location}</p></div><span className="rounded border border-line px-2.5 py-1 font-mono text-[9px] text-muted">{t("experience.footer")}</span></div>
              <p className="mt-5 max-w-[780px] text-[13px] leading-7 text-muted">{t(roleMessageKeys[role.id].summary)}</p>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_.7fr]">
                <div><h4 className="mb-3 flex items-center gap-2 text-[11px] font-semibold"><Workflow size={14} className="text-teal"/> {t("experience.responsibilities")}</h4><ul className="space-y-3">{role.responsibilities.map((item)=><li key={item} className="flex gap-3 text-[12px] leading-6 text-muted"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"/>{item}</li>)}</ul></div>
                <aside className="rounded border border-line bg-elev/50 p-4"><h4 className="mb-3 flex items-center gap-2 text-[11px] font-semibold"><Database size={14} className="text-teal"/> {t("experience.systems")}</h4><div className="flex flex-wrap gap-1.5">{role.systems.map((item)=><span key={item} className="rounded border border-line bg-bg px-2 py-1 font-mono text-[9px] text-muted">{item}</span>)}</div><p className="mt-4 border-t border-line pt-3 text-[10px] leading-5 text-muted">{role.note}</p></aside>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="container-narrow py-14 sm:py-20">
        <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">02 / INTERACTIVE TECHNICAL WALKTHROUGH</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("experience.workflowTitle")}</h2>
        <p className="mt-3 max-w-[680px] text-[13px] leading-6 text-muted">{t("experience.workflowIntro")}</p>
        <div className="mt-7 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-2">{supportStages.map(([number,title],index)=><button key={number} type="button" onClick={()=>setActiveStage(index)} className={"flex w-full items-center gap-3 rounded border p-3 text-left transition-colors "+(activeStage===index?"border-teal/60 bg-elev":"border-line bg-bg hover:border-line-strong")}><span className="font-mono text-[10px] text-teal">{number}</span><span className="text-[12px] font-medium">{title}</span><span className="ml-auto text-muted">{activeStage===index?"●":"○"}</span></button>)}</div>
          <div className="min-h-[210px] rounded border border-line bg-[#101b1a] p-5 text-[#e6f2ef]"><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-[#79d7c4]"><Headphones size={13}/> Service desk / simulated case</div><h3 className="mt-5 text-xl font-semibold">{supportStages[activeStage][1]}</h3><p className="mt-3 max-w-[540px] text-[12px] leading-6 text-white/65">{supportStages[activeStage][2]}</p><div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[9px] text-white/40"><Check size={12} className="text-[#79d7c4]"/> Sample process step {activeStage+1} of {supportStages.length}</div></div>
        </div>
      </section>
      <section className="border-y border-line bg-elev/30">
        <div className="container-narrow py-14 sm:py-20">
          <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">03 / INFRASTRUCTURE EXPLAINER</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("experience.infrastructureTitle")}</h2>
          <p className="mt-3 max-w-[680px] text-[13px] leading-6 text-muted">{t("experience.infrastructureIntro")}</p>
          <div className="mt-7 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div className="grid grid-cols-2 gap-2">
              {([[ "dns", "DNS", Network],["dhcp","DHCP",Server],["directory","Active Directory",ShieldCheck],["virtualization","Hyper-V",Code2]] as const).map(([id,label,Icon])=><button key={id} type="button" onClick={()=>setActiveService(id)} className={"flex min-h-[92px] flex-col items-start justify-between rounded border p-3 text-left transition-all "+(activeService===id?"border-teal/60 bg-bg":"border-line bg-bg/60 hover:border-line-strong")}><Icon size={17} className="text-teal"/><span className="text-[11px] font-semibold">{label}</span></button>)}
            </div>
            <div className="rounded border border-line bg-bg p-5"><p className="font-mono text-[9px] uppercase tracking-wider text-teal">{t("experience.selectedSystem")}</p><h3 className="mt-3 text-xl font-semibold">{serviceDetails[activeService][0]}</h3><p className="mt-3 text-[12px] leading-7 text-muted">{serviceDetails[activeService][1]}</p><div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-[10px] text-muted"><Network size={13} className="text-teal"/> {t("experience.conceptualSystem")}</div></div>
          </div>
        </div>
      </section>
      <section className="container-narrow py-14 sm:py-20">
        <div className="rounded border border-line bg-elev p-6 sm:p-8"><p className="font-mono text-[10px] uppercase tracking-wider text-teal">{t("experience.continuingWork")}</p><h2 className="mt-3 text-2xl font-semibold">SentinelLab AI</h2><p className="mt-3 max-w-[700px] text-[13px] leading-6 text-muted">An independent defensive-security project in development, bringing together API engineering, policy-controlled access, event ingestion and offline alert replay.</p><Link href="/projects/sentinellab-ai" className="mt-5 inline-flex items-center gap-2 text-[12px] text-teal hover:text-fg">{t("experience.sentinelCaseStudy")} <ArrowUpRight size={14}/></Link></div>
      </section>
      <footer className="border-t border-line py-6"><div className="container-narrow flex flex-wrap items-center justify-between gap-3 text-[10px] text-muted"><span>WANYOIKE MARK EDWARDS · EXPERIENCE</span><Link href="/#top" className="hover:text-fg">{t("experience.backHome")} ↑</Link></div></footer>
    </main>
  );
}

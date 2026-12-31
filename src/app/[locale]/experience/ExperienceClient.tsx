"use client";


import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { localizeHref } from "@/lib/i18n/locale-path";
import type { MessageKey } from "@/components/i18n/LanguageProvider";
import { experiencePageCopy } from "@/components/i18n/experience-content";
import {
  ArrowLeft, ArrowUpRight, Check, Code2, Database,
  Headphones, Network, Server, ShieldCheck, Workflow,
} from "lucide-react";

const roles = [
  { id: "nssf", number: "01", organization: "National Social Security Fund (NSSF)", location: "Ukunda, Diani, Kwale", period: "Jul 2025 – Jul 2026" },
  { id: "pjd", number: "02", organization: "P.J Dave Flowers Ltd", location: "Kenya", period: "Sep 2022 – Dec 2022" },
  { id: "cmc", number: "03", organization: "CMC Motors Ltd", location: "Nairobi", period: "Nov 2021 – May 2022" },
  { id: "independent", number: "04", organization: "Independent development", location: "Remote", period: "2026 – Present" },
];

const roleMessageKeys: Record<string, { title: MessageKey; summary: MessageKey }> = {
  nssf: { title: "experience.role.nssf.title", summary: "experience.role.nssf.summary" },
  pjd: { title: "experience.role.pjd.title", summary: "experience.role.pjd.summary" },
  cmc: { title: "experience.role.cmc.title", summary: "experience.role.cmc.summary" },
  independent: { title: "experience.role.independent.title", summary: "experience.role.independent.summary" },
};



export default function ExperiencePage() {
  const { t, locale } = useLanguage();
  const copy = experiencePageCopy[locale] ?? experiencePageCopy.en;
  const [activeStage, setActiveStage] = useState(0);
  const [activeService, setActiveService] = useState<"dns" | "dhcp" | "directory" | "virtualization">("dns");

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="container-narrow flex items-center justify-between py-4">
          <Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"><ArrowLeft size={14}/> {t("experience.back")}</Link>
          <Link href={localizeHref(locale, "/#contact")} className="inline-flex items-center gap-1 text-[12px] text-teal hover:text-fg">{t("experience.contact")} <ArrowUpRight size={13}/></Link>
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
          <div className="mb-8"><p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">01 / {copy.labels.professionalHistory}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("experience.responsibilitiesContext")}</h2></div>
          <div className="space-y-4">
            {roles.map((role)=><article key={role.id} id={role.id} className="rounded border border-line bg-bg p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-mono text-[9px] uppercase tracking-[.14em] text-teal">{role.number} / {role.id === "independent" ? `2026 – ${copy.labels.present}` : role.period}</p><h3 className="mt-2 text-xl font-semibold">{t(roleMessageKeys[role.id].title)}</h3><p className="mt-1 text-[12px] text-muted">{role.id === "independent" ? copy.labels.independent : role.organization} · {role.id === "independent" ? copy.labels.remote : role.location}</p></div><span className="rounded border border-line px-2.5 py-1 font-mono text-[9px] text-muted">{t("experience.footer")}</span></div>
              <p className="mt-5 max-w-[780px] text-[13px] leading-7 text-muted">{t(roleMessageKeys[role.id].summary)}</p>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_.7fr]">
                <div><h4 className="mb-3 flex items-center gap-2 text-[11px] font-semibold"><Workflow size={14} className="text-teal"/> {t("experience.responsibilities")}</h4><ul className="space-y-3">{copy.roles[role.id as keyof typeof copy.roles].responsibilities.map((item)=><li key={item} className="flex gap-3 text-[12px] leading-6 text-muted"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"/>{item}</li>)}</ul></div>
                <aside className="rounded border border-line bg-elev/50 p-4"><h4 className="mb-3 flex items-center gap-2 text-[11px] font-semibold"><Database size={14} className="text-teal"/> {t("experience.systems")}</h4><div className="flex flex-wrap gap-1.5">{copy.roles[role.id as keyof typeof copy.roles].systems.map((item)=><span key={item} className="rounded border border-line bg-bg px-2 py-1 font-mono text-[9px] text-muted">{item}</span>)}</div><p className="mt-4 border-t border-line pt-3 text-[10px] leading-5 text-muted">{copy.roles[role.id as keyof typeof copy.roles].note}</p></aside>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="container-narrow py-14 sm:py-20">
        <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">02 / {copy.labels.walkthrough}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("experience.workflowTitle")}</h2>
        <p className="mt-3 max-w-[680px] text-[13px] leading-6 text-muted">{t("experience.workflowIntro")}</p>
        <div className="mt-7 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-2">{copy.supportStages.map(([number,title],index)=><button key={number} type="button" onClick={()=>setActiveStage(index)} aria-pressed={activeStage===index} aria-label={title} className={"flex w-full items-center gap-3 rounded border p-3 text-left transition-colors "+(activeStage===index?"border-teal/60 bg-elev":"border-line bg-bg hover:border-line-strong")}><span className="font-mono text-[10px] text-teal">{number}</span><span className="text-[12px] font-medium">{title}</span><span className="ml-auto text-muted">{activeStage===index?"●":"○"}</span></button>)}</div>
          <div className="min-h-[210px] rounded border border-line bg-[#101b1a] p-5 text-[#e6f2ef]"><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-[#79d7c4]"><Headphones size={13}/> {copy.labels.simulatedCase}</div><h3 className="mt-5 text-xl font-semibold">{copy.supportStages[activeStage][1]}</h3><p className="mt-3 max-w-[540px] text-[12px] leading-6 text-white/65">{copy.supportStages[activeStage][2]}</p><div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[9px] text-white/40"><Check size={12} className="text-[#79d7c4]"/> {copy.labels.sampleStep} {activeStage+1} {copy.labels.of} {copy.supportStages.length}</div></div>
        </div>
      </section>
      <section className="border-y border-line bg-elev/30">
        <div className="container-narrow py-14 sm:py-20">
          <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted">03 / {copy.labels.infrastructure}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("experience.infrastructureTitle")}</h2>
          <p className="mt-3 max-w-[680px] text-[13px] leading-6 text-muted">{copy.labels.infrastructureIntro}</p>
          <div className="mt-7 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div className="grid grid-cols-2 gap-2">
              {([[ "dns", "DNS", Network],["dhcp","DHCP",Server],["directory","Active Directory",ShieldCheck],["virtualization","Hyper-V",Code2]] as const).map(([id,label,Icon])=><button key={id} type="button" onClick={()=>setActiveService(id)} aria-pressed={activeService===id} aria-label={label} className={"flex min-h-[92px] flex-col items-start justify-between rounded border p-3 text-left transition-all "+(activeService===id?"border-teal/60 bg-bg":"border-line bg-bg/60 hover:border-line-strong")}><Icon size={17} className="text-teal"/><span className="text-[11px] font-semibold">{label}</span></button>)}
            </div>
            <div className="rounded border border-line bg-bg p-5"><p className="font-mono text-[9px] uppercase tracking-wider text-teal">{t("experience.selectedSystem")}</p><h3 className="mt-3 text-xl font-semibold">{copy.services[activeService][0]}</h3><p className="mt-3 text-[12px] leading-7 text-muted">{copy.services[activeService][1]}</p><div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-[10px] text-muted"><Network size={13} className="text-teal"/> {t("experience.conceptualSystem")}</div></div>
          </div>
        </div>
      </section>
      <section className="container-narrow py-14 sm:py-20">
        <div className="rounded border border-line bg-elev p-6 sm:p-8"><p className="font-mono text-[10px] uppercase tracking-wider text-teal">{t("experience.continuingWork")}</p><h2 className="mt-3 text-2xl font-semibold">SentinelLab AI</h2><p className="mt-3 max-w-[700px] text-[13px] leading-6 text-muted">{copy.labels.sentinelDescription}</p><Link href={localizeHref(locale, "/projects/sentinellab-ai")} className="mt-5 inline-flex items-center gap-2 text-[12px] text-teal hover:text-fg">{t("experience.sentinelCaseStudy")} <ArrowUpRight size={14}/></Link></div>
      </section>
      <footer className="border-t border-line py-6"><div className="container-narrow flex flex-wrap items-center justify-between gap-3 text-[10px] text-muted"><span>WANYOIKE MARK EDWARDS · {copy.labels.footer}</span><Link href={localizeHref(locale, "/#top")} className="hover:text-fg">{t("experience.backHome")} ↑</Link></div></footer>
    </main>
  );
}

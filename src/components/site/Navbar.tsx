"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { MessageKey } from "@/components/i18n/LanguageProvider";
import { localizeHref } from "@/lib/i18n/locale-path";
import { getAdditionsCopy } from "@/components/i18n/additions-content";
import { translatedCvPath } from "@/lib/cv-files";

type NavChild = { label: string; href: string; download?: boolean };
type NavItem = { label: string; href: string; children?: NavChild[] };

const NAV: NavItem[] = [
  {
    label: "Work",
    href: "#work",
    children: [
      { label: "Selected projects", href: "#work" },
      { label: "Experience", href: "/experience" },
      { label: "Timeline", href: "#timeline" },
    ],
  },
  {
    label: "Capabilities",
    href: "#capabilities",
    children: [
      { label: "AI & automation", href: "#capabilities" },
      { label: "Infrastructure", href: "#capabilities" },
      { label: "Enterprise systems", href: "#capabilities" },
      { label: "Across the stack", href: "#stack" },
      { label: "Systems map", href: "#systems" },
    ],
  },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "/experience" },
  { label: "Impact", href: "#impact" },
  { label: "Research", href: "#research" },
  { label: "Credentials", href: "#foundation" },
  { label: "About", href: "/about" },
  {
    label: "Resume",
    href: profile.cvAi,
    children: [
      { label: "AI & Software CV", href: profile.cvAi, download: true },
      { label: "ICT Support CV", href: profile.cvIct, download: true },
    ],
  },
];

export function Navbar() {
  const { t, locale } = useLanguage();
  const additions = getAdditionsCopy(locale);
  const translatedAi = translatedCvPath("ai", locale);
  const translatedIct = translatedCvPath("ict", locale);
  const navItems: NavItem[] = NAV.map((item) => {
    if (item.label !== "Resume") return item;
    const extra: NavChild[] = [];
    if (translatedAi) extra.push({ label: additions.machineTranslatedAi, href: translatedAi, download: true });
    if (translatedIct) extra.push({ label: additions.machineTranslatedIct, href: translatedIct, download: true });
    return { ...item, children: [...(item.children ?? []), ...extra] };
  });
  const labelKeys: Record<string, MessageKey> = {
    "Work":"nav.work","Capabilities":"nav.capabilities","Experience":"nav.experience","Impact":"nav.impact","Research":"nav.research","Credentials":"nav.credentials","Resume":"nav.resume",
    "Selected projects":"nav.selectedProjects","Timeline":"nav.timeline","AI & automation":"nav.aiAutomation","Infrastructure":"nav.infrastructure","Enterprise systems":"nav.enterpriseSystems","Across the stack":"nav.acrossStack","AI & Software CV":"nav.aiSoftwareCv","ICT Support CV":"nav.ictSupportCv","Download CV":"nav.downloadCv"
  };
  const label = (value: string) => value === "About" ? additions.aboutNav : labelKeys[value] ? t(labelKeys[value]) : value;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    const homePath = `/${locale}`;
    const experiencePath = localizeHref(locale, "/experience");
    if (path === experiencePath) setActiveHref(experiencePath);
    if (path !== homePath && path !== `${homePath}/`) return;
    const ids = NAV.map((item) => item.href).filter((href) => href.startsWith("#")).map((href) => href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveHref("#" + visible.target.id);
    }, { rootMargin: "-22% 0px -62% 0px", threshold: [0, .15, .35, .6] });
    sections.forEach((section) => observer.observe(section));
    const onHash = () => setActiveHref(window.location.hash);
    window.addEventListener("hashchange", onHash);
    if (window.location.hash) setActiveHref(window.location.hash);
    return () => { observer.disconnect(); window.removeEventListener("hashchange", onHash); };
  }, [locale]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled && "shadow-[0_1px_0_0_var(--line)]",
      )}
      style={{
        background: scrolled
          ? "color-mix(in srgb, var(--bg) 82%, transparent)"
          : "var(--bg)",
        backdropFilter: scrolled ? "blur(14px) saturate(1.4)" : undefined,
        WebkitBackdropFilter: scrolled ? "blur(14px) saturate(1.4)" : undefined,
      }}
    >
      <nav className="relative mx-auto flex h-[52px] items-center justify-between px-5">
        <a href="#top" aria-label={t("nav.home")} className="text-fg" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        {/* Desktop center links */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex">
          {navItems.map((item) => (
            <li key={label(item.label)} className="group relative">
              <a
                href={localizeHref(locale, item.href)}
                aria-current={activeHref === localizeHref(locale, item.href) ? (item.href.startsWith("#") ? "location" : "page") : undefined}
                className={"site-nav-link block rounded-full px-4 py-1.5 text-[14.5px] text-fg/90 " + (activeHref === item.href ? "font-semibold" : "")}
              >
                {label(item.label)}
              </a>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-2 opacity-0 transition-[opacity,visibility,transform] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="min-w-[190px] rounded-[6px] border border-line bg-elev p-1.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.35)]">
                    {item.children.map((c) => (
                      <li key={label(c.label)}>
                        <a
                          href={localizeHref(locale, c.href)}
                          download={c.download ? "" : undefined}
                          className="block whitespace-nowrap rounded-[4px] px-3 py-[7px] text-[14px] text-muted transition-colors hover:bg-elev-2 hover:text-fg"
                        >
                          {label(c.label)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label={t("nav.visitGithub")} title={t("nav.visitGithub")}
            className="group grid h-10 w-10 place-items-center rounded-full border border-line text-fg/90 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:bg-elev hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]">
            <Github size={18} strokeWidth={2.1} className="transition-transform duration-300 group-hover:scale-110"/>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={t("nav.visitLinkedIn")} title={t("nav.visitLinkedIn")}
            className="group grid h-10 w-10 place-items-center rounded-full border border-line text-fg/90 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:bg-elev hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]">
            <Linkedin size={18} className="transition-transform duration-300 group-hover:scale-110"/>
          </a>
          <a href="#contact" aria-label={t("nav.contactSection")} title={t("nav.contactSection")}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg/90 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:bg-elev hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]">
            <Mail size={18}/>
          </a>
          <a
            href={profile.cvAi}
            download
            className="hidden items-center rounded-full bg-btn-bg px-[12px] py-[5px] text-[14px] text-btn-fg transition-opacity hover:opacity-90 sm:inline-flex"
          >
            {t("nav.downloadCv")}
          </a>
          <button
            type="button"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative grid h-9 w-9 place-items-center lg:hidden"
          >
            <span
              className={cn(
                "absolute h-[1.5px] w-[22px] bg-fg transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-[4px]",
              )}
            />
            <span
              className={cn(
                "absolute h-[1.5px] w-[22px] bg-fg transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-[4px]",
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-[52px] z-40 overflow-y-auto bg-bg px-5 pb-10 pt-4 transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <ul className="divide-y divide-line border-y border-line">
          {navItems.map((item) => (
            <li key={label(item.label)} className="py-3">
              <a
                href={localizeHref(locale, item.href)}
                onClick={() => setOpen(false)}
                className="block text-[19px] text-fg"
              >
                {label(item.label)}
              </a>
              {item.children && (
                <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {item.children.map((c) => (
                    <li key={label(c.label)}>
                      <a
                        href={localizeHref(locale, c.href)}
                        download={c.download ? "" : undefined}
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-muted"
                      >
                        {label(c.label)}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={profile.cvAi}
            download
            className="rounded-full bg-btn-bg py-3 text-center text-[16px] text-btn-fg"
          >
            {t("nav.downloadCv")}
          </a>
          <div className="flex items-center justify-center gap-3 pt-2">
            <a href="#contact" onClick={() => setOpen(false)} aria-label={t("nav.contactSection")} title={t("nav.contactSection")}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-elev focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]"><Mail size={19}/></a>
            <a href={profile.github} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} aria-label={t("nav.visitGithub")} title={t("nav.visitGithub")}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-elev focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]"><Github size={19}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} aria-label={t("nav.visitLinkedIn")} title={t("nav.visitLinkedIn")}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-elev focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]"><Linkedin size={19}/></a>
          </div>
        </div>
      </div>
    </header>
  );
}

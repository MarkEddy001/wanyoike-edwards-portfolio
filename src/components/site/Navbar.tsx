"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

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
    ],
  },
  { label: "Experience", href: "/experience" },
  { label: "Impact", href: "#impact" },
  { label: "Research", href: "#research" },
  { label: "Credentials", href: "#foundation" },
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
    if (path === "/experience") setActiveHref("/experience");
    if (path !== "/") return;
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
  }, []);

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
        <a href="#top" aria-label="Home" className="text-fg" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        {/* Desktop center links */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex">
          {NAV.map((item) => (
            <li key={item.label} className="group relative">
              <a
                href={item.href}
                aria-current={activeHref === item.href ? (item.href.startsWith("#") ? "location" : "page") : undefined}
                className={"site-nav-link block rounded-full px-4 py-1.5 text-[14.5px] text-fg/90 " + (activeHref === item.href ? "font-semibold" : "")}
              >
                {item.label}
              </a>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-2 opacity-0 transition-[opacity,visibility,transform] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="min-w-[190px] rounded-[6px] border border-line bg-elev p-1.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a
                          href={c.href}
                          download={c.download ? "" : undefined}
                          className="block whitespace-nowrap rounded-[4px] px-3 py-[7px] text-[14px] text-muted transition-colors hover:bg-elev-2 hover:text-fg"
                        >
                          {c.label}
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
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit GitHub profile"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[13px] font-medium text-fg/90 transition-all hover:border-teal/60 hover:bg-elev hover:text-fg hover:shadow-[0_6px_22px_-14px_var(--teal)]"
          >
            <Github size={17} strokeWidth={2.1} className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"/>
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit LinkedIn profile"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[13px] font-medium text-fg/90 transition-all hover:border-[#0A66C2]/60 hover:bg-elev hover:text-fg"
          >
            <Linkedin size={16} className="text-[#0A66C2] transition-transform duration-300 group-hover:scale-110"/>
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a href="#contact" className="pill-outline hidden items-center gap-2 sm:inline-flex">
            <Mail size={14}/> Contact
          </a>
          <a
            href={profile.cvAi}
            download
            className="hidden items-center rounded-full bg-btn-bg px-[12px] py-[5px] text-[14px] text-btn-fg transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Download CV
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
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
          {NAV.map((item) => (
            <li key={item.label} className="py-3">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block text-[19px] text-fg"
              >
                {item.label}
              </a>
              {item.children && (
                <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        download={c.download ? "" : undefined}
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-muted"
                      >
                        {c.label}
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
            Download CV
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full border border-line-strong py-3 text-center text-[16px] text-fg"
          >
            Contact
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2 text-center text-[16px] text-muted"
          >
            <Github size={17}/> GitHub &#8599;
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center gap-2 py-2 text-center text-[16px] text-muted"
          >
            <Linkedin size={17} className="text-[#0A66C2]"/> LinkedIn &#8599;
          </a>
        </div>
      </div>
    </header>
  );
}

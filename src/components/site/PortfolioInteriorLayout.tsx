import Link from "next/link";
import type { ReactNode } from "react";
import { isLocale } from "@/lib/i18n/locales";
import { getPortfolioNavigation } from "@/lib/i18n/portfolio-expansion-content";

type Props = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function PortfolioInteriorLayout({
  locale,
  eyebrow,
  title,
  description,
  children,
}: Props) {
  const labels = getPortfolioNavigation(isLocale(locale) ? locale : "en");
  const links = [
    { label: labels.home, href: `/${locale}` },
    { label: labels.experience, href: `/${locale}/experience` },
    { label: labels.services, href: `/${locale}/services` },
    { label: labels.buildStory, href: `/${locale}/build-story` },
    { label: labels.research, href: `/${locale}/research` },
  ];

  return (
    <main className="portfolio-interior min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <Link href={`/${locale}`} className="text-sm font-semibold tracking-[0.12em]">
            WANYOIKE MARK EDWARDS
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-fg">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-subtle">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted">
          {description}
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        {children}
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-subtle">
          <span>SOFTWARE · SYSTEMS · AUTOMATION</span>
          <a href="mailto:Markeddy254@gmail.com" className="hover:text-fg">
            Markeddy254@gmail.com
          </a>
          <span>Nairobi, Kenya</span>
        </div>
      </footer>
    </main>
  );
}

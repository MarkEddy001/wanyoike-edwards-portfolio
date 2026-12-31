import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/homepage-content";
import { isLocale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/locale-path";
import { englishOnlyPageMetadata } from "@/lib/i18n/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return { robots: { index: false, follow: false } };
  return englishOnlyPageMetadata(
    locale,
    "/services",
    "Services — Wanyoike Mark Edwards",
    "Website builds and redesigns, AI automation, website security checks, custom software, ICT support and enterprise systems for Kenyan businesses and teams.",
  );
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="container-narrow flex items-center justify-between py-4">
          <Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-2 text-[12px] text-muted hover:text-fg">
            <ArrowLeft size={14} /> Back to portfolio
          </Link>
          <span className="font-mono text-[9px] uppercase tracking-[.16em] text-muted">SERVICES</span>
        </div>
      </header>
      <section className="container-narrow py-16 sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-teal">KENYAN BUSINESSES AND TEAMS</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[.98] tracking-[-.05em]">Practical technology services.</h1>
        <p className="mt-5 max-w-[720px] text-[14px] leading-7 text-muted">
          Website builds and redesigns, AI automation, and authorised website security checks, alongside custom software, ICT support and enterprise systems work. This page uses the same service descriptions already published on the homepage.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.id} id={service.id} className="rounded-[4px] border border-line bg-elev/40 p-5">
              <p className="font-mono text-[9px] text-muted">0{index + 1} / 06</p>
              <h2 className="mt-3 text-[18px] font-semibold">{service.title}</h2>
              <dl className="mt-4 space-y-2 text-[12px] leading-6 text-muted">
                <div><dt className="font-mono text-[9px] uppercase tracking-wider text-teal">Problem</dt><dd>{service.problem}</dd></div>
                <div><dt className="font-mono text-[9px] uppercase tracking-wider text-teal">Solution</dt><dd>{service.solution}</dd></div>
                <div><dt className="font-mono text-[9px] uppercase tracking-wider text-teal">Business value</dt><dd>{service.value}</dd></div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.tags.map((tag) => <span key={tag} className="rounded-[3px] border border-line px-2 py-1 font-mono text-[9px] text-muted">{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
        <Link href={localizeHref(locale, "/#contact")} className="pill-primary mt-10 inline-flex">
          Discuss a project <ArrowUpRight size={14} />
        </Link>
      </section>
    </main>
  );
}

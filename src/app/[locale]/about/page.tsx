import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
    "/about",
    "About this portfolio — Wanyoike Mark Edwards",
    "What this portfolio is, what it includes, the stack and skills it shows, and how it was built.",
  );
}

export default async function AboutPortfolioPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="container-narrow flex items-center justify-between py-4">
          <Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-2 text-[12px] text-muted hover:text-fg">
            <ArrowLeft size={14} /> Back to portfolio
          </Link>
          <span className="font-mono text-[9px] uppercase tracking-[.16em] text-muted">ABOUT THIS PORTFOLIO</span>
        </div>
      </header>

      <article className="container-narrow py-16 sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-teal">WANYOIKE MARK EDWARDS</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[.98] tracking-[-.05em]">
          About this portfolio
        </h1>
        <p className="mt-5 max-w-[720px] text-[14px] leading-7 text-muted">
          This is the public portfolio of Wanyoike Mark Edwards, a software engineer and ICT systems professional in Nairobi, Kenya.
          It presents software, AI automation and ICT work for recruiters, clients and collaborators.
        </p>

        <section className="mt-12 space-y-3">
          <h2 className="text-[22px] font-semibold">What it includes</h2>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            The homepage covers identity, selected projects, capabilities, an interactive systems map, impact, experience, stack, credentials, research and contact.
            Separate pages cover experience, services, project case studies and this about page.
            Visitors can switch among 11 languages, download the AI & Software CV or the ICT Support CV, and send a contact message.
          </p>
        </section>

        <section className="mt-12 space-y-3">
          <h2 className="text-[22px] font-semibold">Stack and skills it shows</h2>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            The site itself is built with Next.js 15 App Router, React 18, TypeScript, Tailwind CSS, Lucide icons, Three.js and Bun.
            The portfolio content shows skills already listed on the site: AI and automation, full-stack software, infrastructure and disaster recovery, enterprise systems, security and compliance, and end-user support and training.
          </p>
        </section>

        <section className="mt-12 space-y-3">
          <h2 className="text-[22px] font-semibold">How it was built</h2>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            Work started with the 4 December 2026 commit “Initial Mark Portfolio upload”, followed the same day by the homepage, theme and an automated typecheck and production build.
            Later work continued on `redesign/visual-foundation`. Pull request #2 strengthened homepage content and was merged into that branch.
            Pull request #3, still open against `redesign/visual-foundation`, launched the 3D systems globe redesign and later restored original wording while adding new sections alongside it.
            `main` still points at the 4 December 2026 commit “Add automated typecheck and production build”.
          </p>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            Visitor flows already in the code include locale-prefixed routes, language switching, CV downloads, project case studies, and a contact form that uses Resend when configured or otherwise opens the visitor’s email app.
          </p>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            Git history records several corrections: an unsafe reveal-animation ref cast was removed; private phone details were kept off the public portfolio; impact counters were fixed for reduced motion, hook dependencies and numeric parsing; experience and SentinelLab navigation links were repaired; the translation audit parser was fixed more than once; and Traditional Chinese was replaced with Arabic plus RTL support.
          </p>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            Lessons supported by that history: keep private contact details off public pages unless publication is intended; label prototypes separately from deployed systems; do not invent live URLs or metrics; respect reduced-motion preferences; and keep original wording when adding new sections.
          </p>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            CI/CD: GitHub Actions workflow Portfolio CI runs translation coverage, TypeScript and a production build on pushes to `main` and `redesign/visual-foundation`, and on pull requests targeting `main`.
            The README describes Vercel preview and production deployments. A `netlify.toml` file is also present.
            TODO: confirm the canonical production host after launch approval.
          </p>
          <p className="max-w-[720px] text-[14px] leading-7 text-muted">
            SEO: locale routes, localized metadata, canonical URLs and hreflang were completed in the 13 December 2026 locale-routing commit.
            The sitemap lists homepage, experience and services URLs for each locale, plus English project pages.
            Robots rules allow public pages, disallow `/api/`, and point to `/sitemap.xml`.
            The canonical site URL comes from `NEXT_PUBLIC_SITE_URL`, then Vercel host variables, then `https://wanyoike-edwards-portfolio.vercel.app`.
            TODO: set and record the confirmed production domain before launch.
          </p>
        </section>
      </article>
    </main>
  );
}

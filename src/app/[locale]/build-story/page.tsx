import type { Metadata } from "next";
import PortfolioInteriorLayout from "@/components/site/PortfolioInteriorLayout";
import PortfolioEngineeringVisual from "@/components/site/PortfolioEngineeringVisual";
import { isLocale } from "@/lib/i18n/locales";
import { getInteriorPageCopy } from "@/lib/i18n/interior-page-content";
import { getPortfolioExpansion } from "@/lib/i18n/portfolio-expansion-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = getInteriorPageCopy(isLocale(locale) ? locale : "en");
  return {
    title: `${copy.story.eyebrow} | Wanyoike Mark Edwards`,
    description: copy.story.description,
  };
}

export default async function BuildStoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const page = getInteriorPageCopy(locale).story;
  const story = getPortfolioExpansion(locale).story;

  const technologies = [
    "Next.js 15.3.7", "React 18.3.1", "TypeScript 5.8.3", "Tailwind CSS 3.4.17",
    "Bun 1.4.5", "Python 3.14.7", "FastAPI", "SQLite", "lucide-react", "Resend", "GitHub Actions", "Git", "GitHub", "Vercel Preview",
  ];

  return (
    <PortfolioInteriorLayout
      locale={locale}
      eyebrow={page.eyebrow}
      title={page.title}
      description={page.description}
    >
      <section className="grid gap-8 border-y border-[#dedbd4] py-9 sm:grid-cols-3">
        <div><p className="text-xs uppercase tracking-widest text-[#827767]">{page.framework}</p><p className="mt-2 text-lg font-semibold">Next.js 15</p></div>
        <div><p className="text-xs uppercase tracking-widest text-[#827767]">{page.application}</p><p className="mt-2 text-lg font-semibold">React · TypeScript</p></div>
        <div><p className="text-xs uppercase tracking-widest text-[#827767]">{page.styling}</p><p className="mt-2 text-lg font-semibold">Tailwind CSS</p></div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">{story.metricsTitle}</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {story.metrics.map((metric) => (
            <article key={metric.label} className="story-metric-card">
              <strong>{metric.value}</strong>
              <h3>{metric.label}</h3>
              <p>{metric.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">{story.timelineTitle}</h2>
        <div className="story-timeline mt-8">
          {story.phases.map((phase, index) => (
            <article className="story-timeline-item" key={phase.title}>
              <span className="story-timeline-marker">0{index + 1}</span>
              <div className="story-timeline-copy">
                <h3>{phase.title}</h3>
                <p>{phase.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 grid items-start gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <h2 className="text-2xl font-semibold">{story.architectureTitle}</h2>
          <p className="mt-4 max-w-xl leading-7 text-[#686258]">{story.architectureIntro}</p>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[.18em] text-[#827767]">{story.technologyLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span key={technology} className="story-tech-chip">{technology}</span>
            ))}
          </div>
        </div>
        <PortfolioEngineeringVisual layers={story.layers} label={story.architectureTitle} architectureTag={story.architectureTitle} systemLabel="WANYOIKE / SYSTEM" />
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">{story.engineeringLogTitle}</h2>
        <div className="mt-7 space-y-3">
          {story.issues.map((issue, index) => (
            <details className="story-issue" key={issue.title}>
              <summary>
                <span className="story-issue-index">0{index + 1}</span>
                <span>{issue.title}</span>
                <span className="story-issue-plus" aria-hidden="true">+</span>
              </summary>
              <div className="story-issue-body">
                <p>{issue.body}</p>
                <strong>{issue.outcome}</strong>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">{story.projectAtlasTitle}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {story.projects.map((project, index) => (
            <article className="story-project-card" key={project.name}>
              <div className="flex items-start justify-between gap-4">
                <span className="story-project-index">LAB / {String(index + 1).padStart(2, "0")}</span>
                <span className="story-project-status">{project.status}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{project.name}</h3>
              <p className="mt-3 leading-7 text-[#686258]">{project.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">{story.commandTrailTitle}</h2>
        <div className="mt-7 overflow-hidden rounded-md border border-[#dedbd4] bg-[#211f1a] text-[#eeeae1]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <i className="h-2.5 w-2.5 rounded-full bg-[#c97861]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#c9a86c]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#78a58a]" />
            <span className="ml-2 font-mono text-[10px] tracking-[.16em] text-white/50">WSL / ENGINEERING LOG</span>
          </div>
          <div className="divide-y divide-white/10">
            {story.commands.map((item) => (
              <div className="grid gap-2 px-5 py-4 md:grid-cols-[minmax(0,1fr)_minmax(180px,.8fr)]" key={item.command}>
                <code className="break-all font-mono text-xs leading-6 text-[#b9ded4]">$ {item.command}</code>
                <p className="text-sm leading-6 text-white/65">{item.purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-[#dedbd4] pt-10">
        <h2 className="text-2xl font-semibold">{page.lessons}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {page.decisions.map((decision) => (
            <article key={decision.title} className="border border-[#dedbd4] p-7">
              <h3 className="font-semibold">{decision.title}</h3>
              <p className="mt-3 leading-7 text-[#686258]">{decision.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-[#dedbd4] pt-10">
        <h2 className="text-2xl font-semibold">{story.statusTitle}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#686258]">{story.statusBody}</p>
      </section>
    </PortfolioInteriorLayout>
  );
}

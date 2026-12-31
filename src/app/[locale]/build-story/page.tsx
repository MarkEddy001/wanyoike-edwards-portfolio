import type { Metadata } from "next";
import PortfolioInteriorLayout from "@/components/site/PortfolioInteriorLayout";

export const metadata: Metadata = {
  title: "Portfolio Build Story | Wanyoike Mark Edwards",
  description:
    "The engineering decisions, architecture, localization, testing and lessons behind the Wanyoike Mark Edwards portfolio.",
};

const stages = [
  {
    title: "01 · Foundation",
    body: "The portfolio is built with Next.js, React, TypeScript and Tailwind CSS. The application uses a locale-based route structure and shared components to keep the experience consistent.",
  },
  {
    title: "02 · Content and architecture",
    body: "Professional experience, capabilities, credentials and project information are organized into reusable data and content modules instead of being scattered across unrelated page components.",
  },
  {
    title: "03 · Internationalization",
    body: "The site supports English, Simplified Chinese, Japanese, Arabic, Spanish, French, Portuguese, Korean, German, Hindi and Italian. Shared interface content is localized; some detailed project and experience narratives remain in English.",
  },
  {
    title: "04 · Search and discoverability",
    body: "The project includes locale-aware metadata helpers, sitemap and robots support. Page titles, descriptions and routes are part of the technical foundation rather than an afterthought.",
  },
  {
    title: "05 · Quality and delivery",
    body: "TypeScript checks, translation validation, production builds and preview deployment checks form the verification workflow. Changes are developed on a dedicated redesign branch before any production release.",
  },
];

export default async function BuildStoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <PortfolioInteriorLayout
      locale={locale}
      eyebrow="Engineering notes · Portfolio case study"
      title="Building a portfolio as a working software product."
      description="This project is more than a collection of profile sections. It is an evolving application shaped by architecture, content strategy, internationalization, quality checks and deployment decisions."
    >
      <section className="grid gap-8 border-y border-[#dedbd4] py-9 sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#827767]">Framework</p>
          <p className="mt-2 text-lg font-semibold">Next.js 15</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-[#827767]">Application</p>
          <p className="mt-2 text-lg font-semibold">React · TypeScript</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-[#827767]">Styling</p>
          <p className="mt-2 text-lg font-semibold">Tailwind CSS</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">How the work is structured</h2>
        <div className="mt-8 divide-y divide-[#dedbd4] border-y border-[#dedbd4]">
          {stages.map((stage) => (
            <article key={stage.title} className="grid gap-4 py-7 md:grid-cols-[220px_1fr]">
              <h3 className="font-semibold">{stage.title}</h3>
              <p className="max-w-3xl leading-7 text-[#686258]">{stage.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Engineering decisions and lessons</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="border border-[#dedbd4] p-7">
            <h3 className="font-semibold">Consistency matters</h3>
            <p className="mt-3 leading-7 text-[#686258]">
              Shared components and structured content make it easier to maintain
              a coherent experience across routes and languages.
            </p>
          </article>
          <article className="border border-[#dedbd4] p-7">
            <h3 className="font-semibold">Rendering must be deterministic</h3>
            <p className="mt-3 leading-7 text-[#686258]">
              Interactive visual elements need stable server and browser output.
              Numeric precision and hydration behaviour are part of quality work.
            </p>
          </article>
          <article className="border border-[#dedbd4] p-7">
            <h3 className="font-semibold">Evidence over claims</h3>
            <p className="mt-3 leading-7 text-[#686258]">
              Projects are described according to their actual state: deployed
              application, prototype, repository demonstration or early concept.
            </p>
          </article>
          <article className="border border-[#dedbd4] p-7">
            <h3 className="font-semibold">Preview before production</h3>
            <p className="mt-3 leading-7 text-[#686258]">
              A successful build is not the end of verification. Routes, layout,
              responsive behaviour and browser rendering must also be checked.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-16 border-t border-[#dedbd4] pt-10">
        <h2 className="text-2xl font-semibold">Current project status</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#686258]">
          This portfolio is an active engineering project. The implementation,
          testing and deployment process is ongoing; this page documents the
          architecture and intended quality workflow without claiming that
          unverified deployment or delivery steps are complete.
        </p>
      </section>
    </PortfolioInteriorLayout>
  );
}

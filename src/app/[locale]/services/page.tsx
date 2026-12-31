import type { Metadata } from "next";
import Link from "next/link";
import PortfolioInteriorLayout from "@/components/site/PortfolioInteriorLayout";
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
    title: `${copy.services.eyebrow} | Wanyoike Mark Edwards`,
    description: copy.services.description,
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const page = getInteriorPageCopy(locale).services;
  const services = getPortfolioExpansion(locale).services;

  return (
    <PortfolioInteriorLayout
      locale={locale}
      eyebrow={page.eyebrow}
      title={page.title}
      description={page.description}
    >
      <section>
        <h2 className="text-2xl font-semibold">{services.evidenceTitle}</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {services.offers.map((service, index) => (
            <article className="story-service-card" key={service.title}>
              <div className="flex items-center justify-between gap-4">
                <span className="story-project-index">SERVICE / {String(index + 1).padStart(2, "0")}</span>
                <span className="story-service-mark" aria-hidden="true">↗</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold">{service.title}</h3>
              <p className="mt-4 leading-7 text-[#686258]">{service.description}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[.15em] text-[#827767]">{services.examplesLabel}</p>
              <ul className="mt-3 space-y-2 text-sm text-[#514b42]">
                {service.examples.map((example) => <li key={example}>— {example}</li>)}
              </ul>
              <div className="mt-6 border-t border-[#dedbd4] pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#827767]">{services.evidenceLabel}</p>
                <p className="mt-2 text-sm leading-6 text-[#686258]">{service.evidence}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-y border-[#dedbd4] py-12">
        <h2 className="text-2xl font-semibold">{services.processTitle}</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {services.process.map((step) => (
            <article className="story-process-card" key={step.title}>
              <span className="story-process-line" aria-hidden="true" />
              <h3 className="mt-5 font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#686258]">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">{services.directionsTitle}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.directions.map((direction, index) => (
            <article className="story-direction-card" key={direction.name}>
              <span className="story-project-index">R&D / {String(index + 1).padStart(2, "0")}</span>
              <span className="story-direction-status">{direction.status}</span>
              <h3 className="mt-5 text-xl font-semibold">{direction.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[#686258]">{direction.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-[#dedbd4] pt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#827767]">{page.collaboration}</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold">{page.question}</h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#686258]">{page.invitation}</p>
        <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium">
          <a className="border border-[#29251f] bg-[#29251f] px-6 py-3 text-white hover:bg-[#494238]" href="mailto:Markeddy254@gmail.com">{page.discuss}</a>
          <Link className="border border-[#c9c3b9] px-6 py-3 hover:bg-white" href={`/${locale}#work`}>{page.projects}</Link>
        </div>
      </section>
    </PortfolioInteriorLayout>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PortfolioInteriorLayout from "@/components/site/PortfolioInteriorLayout";
import { isLocale } from "@/lib/i18n/locales";
import { getInteriorPageCopy } from "@/lib/i18n/interior-page-content";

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
  const copy = getInteriorPageCopy(locale);
  const page = copy.services;

  return (
    <PortfolioInteriorLayout
      locale={locale}
      eyebrow={page.eyebrow}
      title={page.title}
      description={page.description}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {page.items.map((service, index) => (
          <article key={service.title} className="border border-[#dedbd4] bg-white/60 p-7 md:p-9">
            <p className="text-xs tracking-[0.2em] text-[#918675]">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-5 text-2xl font-semibold">{service.title}</h2>
            <p className="mt-4 leading-7 text-[#686258]">{service.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-[#514b42]">
              {service.areas.map((area) => <li key={area}>— {area}</li>)}
            </ul>
          </article>
        ))}
      </div>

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

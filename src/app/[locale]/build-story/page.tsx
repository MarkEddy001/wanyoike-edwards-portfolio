import type { Metadata } from "next";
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
        <h2 className="text-2xl font-semibold">{page.structure}</h2>
        <div className="mt-8 divide-y divide-[#dedbd4] border-y border-[#dedbd4]">
          {page.stages.map((stage) => (
            <article key={stage.title} className="grid gap-4 py-7 md:grid-cols-[220px_1fr]">
              <h3 className="font-semibold">{stage.title}</h3>
              <p className="max-w-3xl leading-7 text-[#686258]">{stage.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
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
        <h2 className="text-2xl font-semibold">{page.status}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#686258]">{page.statusBody}</p>
      </section>
    </PortfolioInteriorLayout>
  );
}

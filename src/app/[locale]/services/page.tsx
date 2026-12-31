import type { Metadata } from "next";
import Link from "next/link";
import PortfolioInteriorLayout from "@/components/site/PortfolioInteriorLayout";

export const metadata: Metadata = {
  title: "Services | Wanyoike Mark Edwards",
  description:
    "Software engineering, AI-enabled automation, ICT systems support and security-focused technical services.",
};

const services = [
  {
    number: "01",
    title: "Software Engineering",
    description:
      "Design and development of practical web applications, APIs and digital products, with attention to maintainability, usability and dependable implementation.",
    areas: ["Full-stack web applications", "Backend and API development", "Authentication and access control", "Technical integration"],
  },
  {
    number: "02",
    title: "AI & Workflow Automation",
    description:
      "Applying AI and automation to reduce repetitive work, connect information and support human decision-making with controlled tool access.",
    areas: ["AI-assisted workflows", "Agent and tool-access prototypes", "Process automation", "Research and data workflows"],
  },
  {
    number: "03",
    title: "ICT Infrastructure & Support",
    description:
      "Practical support for business technology environments, including troubleshooting, user support and core infrastructure operations.",
    areas: ["Systems and desktop support", "Network troubleshooting", "Directory and infrastructure fundamentals", "Documentation and user guidance"],
  },
  {
    number: "04",
    title: "Security & Technical Assurance",
    description:
      "Security-conscious implementation and defensive technical assessment, with clear scope, permission and reporting.",
    areas: ["Secure application foundations", "Access-control reviews", "Defensive security lab development", "Technical documentation"],
  },
];

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <PortfolioInteriorLayout
      locale={locale}
      eyebrow="Capabilities · Services"
      title="Engineering practical systems for real operational needs."
      description="I work across software engineering, AI-enabled automation and ICT operations. The focus is on useful outcomes, clear technical decisions and systems that can be understood and maintained."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.number} className="border border-[#dedbd4] bg-white/60 p-7 md:p-9">
            <p className="text-xs tracking-[0.2em] text-[#918675]">{service.number}</p>
            <h2 className="mt-5 text-2xl font-semibold">{service.title}</h2>
            <p className="mt-4 leading-7 text-[#686258]">{service.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-[#514b42]">
              {service.areas.map((area) => (
                <li key={area}>— {area}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className="mt-16 border-t border-[#dedbd4] pt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#827767]">
          Working together
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold">
          Have a project or technical challenge to discuss?
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-[#686258]">
          Share the problem, the intended outcome and any existing constraints.
          We can establish a realistic scope before deciding on an implementation.
        </p>
        <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium">
          <a className="border border-[#29251f] bg-[#29251f] px-6 py-3 text-white hover:bg-[#494238]" href="mailto:Markeddy254@gmail.com">
            Discuss a project
          </a>
          <Link className="border border-[#c9c3b9] px-6 py-3 hover:bg-white" href={`/${locale}#work`}>
            Explore projects
          </Link>
        </div>
      </section>
    </PortfolioInteriorLayout>
  );
}

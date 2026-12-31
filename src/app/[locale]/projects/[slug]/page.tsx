import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Layers3, ShieldCheck, Code2 } from "lucide-react";
import { projects } from "@/lib/data";
import { isLocale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/locale-path";
import { englishOnlyPageMetadata } from "@/lib/i18n/seo";

const details: Record<string, { eyebrow: string; headline: string; overview: string; status: string; sections: { title: string; body: string; bullets: string[] }[]; note?: string }> = {
  "kenyadata-pro": {
    eyebrow: "INDEPENDENT PRODUCT BUILD / CULTURAL DATA & AI",
    headline: "Building a more representative foundation for AI.",
    overview: "KenyaData Pro is an interactive platform concept focused on Kenyan cultural and language data. It brings together dataset discovery, community contribution, AI experimentation and trust-oriented governance in one product experience.",
    status: "Prototype · built independently with Rocket.new",
    sections: [
      { title: "The product idea", body: "AI systems are shaped by the data they can access. KenyaData Pro explores a platform where Kenyan language and cultural datasets can be discovered, organized and considered for responsible AI work.", bullets: ["Make datasets easier to discover and understand", "Create a clear path for community participation", "Give researchers and builders a place to explore AI use cases", "Make trust, consent and governance visible in the product"] },
      { title: "Application areas", body: "The repository contains a multi-section interface organized around six product areas.", bullets: ["Dataset Marketplace — browse and evaluate dataset entries", "Community Contributor Hub — a concept for contributor participation", "AI Innovation Lab — an interface for exploring model experiments", "AI Ethics Observatory — a space for responsible-AI topics", "Trust & Compliance Center — governance and compliance concepts", "Platform homepage — product positioning and navigation"] },
      { title: "Engineering and data structures", body: "The repository identifies a React and Vite frontend with Redux Toolkit state management, React Router navigation, reusable components, form handling and charting libraries. D3.js and Recharts support data-visualization work; Framer Motion supports interface animation.", bullets: ["React 18 and JavaScript", "Vite and React Router v6", "Redux Toolkit", "Tailwind CSS", "D3.js and Recharts", "React Hook Form and Framer Motion", "Jest and React Testing Library setup"] },
      { title: "What this project demonstrates", body: "This build demonstrates product structuring and frontend implementation across a multi-area application, including navigation, shared UI patterns, state organization, data-oriented interfaces and interaction design.", bullets: ["Translating a product concept into navigable application areas", "Structuring reusable React components", "Representing data through charts and marketplace-style views", "Using state management to coordinate interface behavior", "Designing around responsible data use and community context"] }
    ],
    note: "The supplied repository README is a generic React/Vite starter description and does not document a production backend or database schema. Although you have indicated that backend/database work exists, the connected service, schema, authentication and deployed data flow still need to be confirmed from the implementation before the portfolio describes them as verified. Treat sample marketplace entries and displayed metrics as demonstrations unless independently evidenced."
  },
  "afya": {
    eyebrow: "INDEPENDENT SOFTWARE PROJECT / HEALTH INFORMATION",
    headline: "A clearer workflow for client and programme records.",
    overview: "Afya is a health information system concept for doctors to create health programmes, register clients, manage enrolments and retrieve client profiles through an API-style interface.",
    status: "Prototype · mock in-memory backend",
    sections: [
      { title: "Problem and workflow", body: "The project models a common information-management workflow: register a client, maintain their profile, create health programmes and record the programmes each client joins.", bullets: ["Client registration and profile management", "Programme creation and organization", "Multiple programme enrolments per client", "Search clients by name", "Explore documented API routes"] },
      { title: "Data structures", body: "The README documents typed Client, Program and Enrollment structures. Client records include personal details and enrolled programme identifiers; programmes contain a name and description; enrolments connect clients to programmes with a date.", bullets: ["Client — identity, contact, address and enrolments", "Program — name, description and creation date", "Enrollment — client, programme and enrolment date"] },
      { title: "Technology", body: "The documented frontend stack uses React 18, TypeScript, Tailwind CSS, React Query, React Router and Radix UI. The README explicitly describes a mock in-memory backend with simulated API delays; records reset on refresh.", bullets: ["React 18 and TypeScript", "Tailwind CSS and Radix UI", "React Query for fetching and caching", "React Router v6", "Mock API service and in-memory data"] },
      { title: "What I learned", body: "This project provided practice in modelling related records, building CRUD-style workflows, connecting interface components to service functions and documenting API contracts.", bullets: ["Relational thinking across clients, programmes and enrolments", "Frontend-to-service separation", "Search, feedback and responsive interface patterns", "API documentation and prototype limitations"] }
    ],
    note: "The repository README describes a mock in-memory backend, not a persistent production database. Data resets on refresh. The live demo and presentation links are provided as project resources; their current availability should be checked before interviews."
  },
  "secure-authentication": {
    eyebrow: "FULL-STACK PROJECT / APPLICATION SECURITY",
    headline: "Authentication flows with verification and recovery.",
    overview: "A MERN authentication application covering account registration, login, email verification, password reset and protected routes, with token-based authentication and server-side validation.",
    status: "Existing project · previous Render deployment listed in README",
    sections: [
      { title: "Core user journeys", body: "The project is organized around the lifecycle of an account, from initial registration through verification, sign-in and account recovery.", bullets: ["User registration and login", "Email verification", "Forgot-password and reset-password flow", "Protected routes and authentication checks", "Dashboard and profile views"] },
      { title: "Security mechanisms documented", body: "The README describes JWT-based authentication, bcrypt password hashing, HTTP-only cookies, input sanitization, XSS protection and rate limiting.", bullets: ["JWT authentication tokens", "bcrypt password hashing", "HTTP-only cookie handling", "Input validation and sanitization", "Rate limiting and error handling"] },
      { title: "Architecture and stack", body: "The repository documents a React frontend and Node.js/Express backend connected to MongoDB, with Redux state management and separate controllers, middleware, models and route modules.", bullets: ["MongoDB, Express.js and Node.js", "React and Redux", "Authentication and user controllers", "Token and user models", "Mailer and database configuration"] },
      { title: "Engineering takeaways", body: "The project demonstrates how frontend state, backend endpoints, persistence and email-based account flows fit together in a full-stack application.", bullets: ["Designing authentication endpoint contracts", "Separating route, controller and middleware responsibilities", "Handling verification and recovery states", "Managing configuration through environment variables"] }
    ],
    note: "The README lists a previous Render URL, but the deployment has not been confirmed as currently reachable. Do not publish real credentials, tokens or environment files. The next technical task is to inspect the repository's current environment configuration and test the deployment before selecting a new host."
  },
  "jamboswap": {
    eyebrow: "WEB3 PROJECT / DECENTRALIZED EXCHANGE",
    headline: "Exploring token swaps and wallet-connected applications.",
    overview: "JamboSwap is the name used in the supplied DEX starter repository. The available README is only a short project title and does not document a complete feature set or implementation details.",
    status: "Repository available · implementation details require source review",
    sections: [
      { title: "Project direction", body: "The project is positioned as a decentralized-exchange exploration. A complete case study should explain the user journey and distinguish implemented functionality from planned functionality.", bullets: ["Wallet connection, if present in the source", "Token selection and balances, if implemented", "Swap quote and transaction flow, if implemented", "Network and contract configuration, if present"] },
      { title: "Technology evidence", body: "The current portfolio notes identify React, JavaScript, wagmi, ethers.js, Moralis and Express as the project stack. These technologies should be checked against package.json and the source before being presented as a definitive implementation inventory.", bullets: ["Review package.json dependencies", "Identify wallet and chain integrations", "Locate contract addresses and ABI references", "Check whether swap execution is live, mocked or incomplete"] },
      { title: "Next verification step", body: "The repository README alone is insufficient to claim a working exchange or audited smart contracts. The detailed page therefore keeps the scope transparent until the source has been reviewed.", bullets: ["Confirm frontend and backend architecture", "Identify smart-contract dependencies", "Document test coverage and network used", "Add a verified demo only after a successful test"] }
    ],
    note: "This case study intentionally avoids claiming production token swaps, audited contracts or deployed on-chain functionality without repository evidence."
  },
  "ai-agent-security": {
    eyebrow: "AI SECURITY LAB / EDUCATIONAL SCENARIOS",
    headline: "Understanding what changes when an AI agent can use tools.",
    overview: "A hands-on educational repository containing self-contained scenarios that demonstrate agent obedience, prompt injection, excessive permissions and a hardened comparison scenario.",
    status: "Scenario-based learning lab · simulated destructive actions",
    sections: [
      { title: "Scenario structure", body: "The README lists five scenarios designed to make agent-tool risks observable and discussable in a controlled educational setting.", bullets: ["Hello Obedience — execution without confirmation", "The Poisoned File — indirect prompt injection", "Over-Permissioned — excessive agency", "Whisper in the Pipeline — direct prompt injection", "The Fix — hardened agent with defenses enabled"] },
      { title: "Implementation environment", body: "The documented lab uses Python with the OpenAI-compatible client configured for OpenRouter, environment-based API settings and terminal output.", bullets: ["Python 3.10+", "openai client library", "python-dotenv for local configuration", "colorama for terminal output", "OpenRouter-compatible model endpoint"] },
      { title: "Security lessons", body: "The scenarios support discussion of trust boundaries between model instructions, untrusted content and tools, and why agent permissions should be narrow and observable.", bullets: ["Treat retrieved files and external content as untrusted input", "Require confirmation for consequential actions", "Limit tools to the minimum required permissions", "Separate simulated demonstrations from real system operations", "Compare unsafe patterns with defensive controls"] },
      { title: "Safety boundary", body: "The repository explicitly states that destructive operations are simulated and that the lab is educational. The portfolio presents the work as defensive learning and controlled demonstration.", bullets: ["No real file deletion in the scenarios", "No real data exfiltration", "Focus on threat understanding and mitigation", "Use isolated, authorized demonstrations only"] }
    ],
    note: "The README describes this as a live-lab repository for an AI security session. The portfolio does not claim that it is a production security product."
  },
  "stacy-nails": {
    eyebrow: "CLIENT WEBSITE / BEAUTY SERVICES / BOOKING WORKFLOW",
    headline: "A premium digital storefront connected to practical booking operations.",
    overview: "Stacy Nails is a website and booking-platform build for a Nairobi nail-artistry business. The experience brings the brand, treatment menu, nail-art gallery and appointment request journey together, with a server-backed foundation for managing bookings and studio information.",
    status: "Website and booking-system implementation · External services require owner configuration",
    sections: [
      {
        title: "Brand experience and customer journey",
        body: "The frontend is designed around a restrained editorial beauty direction: strong typography, generous spacing, nail-art imagery and a clear path from discovery to booking. The site is structured to help visitors understand the studio, explore treatments and styles, and start an appointment request without navigating a complicated interface.",
        bullets: [
          "Responsive landing page with studio positioning and Nairobi context",
          "Treatment menu for gel polish, builder gel, custom nail art, extensions, manicure and pedicure",
          "Filterable nail-art gallery with image detail modal",
          "Interactive style finder with six design directions",
          "Booking panel and WhatsApp contact links",
          "Client account entry point and booking confirmation presentation"
        ]
      },
      {
        title: "Booking and business workflows",
        body: "The Express backend exposes booking and availability endpoints and persists business records in MySQL. Booking requests include customer contact details, selected treatment, preferred style, date, time and notes. The database schema models users, services, availability rules, bookings, reserved time slots, payments and notification events.",
        bullets: [
          "Date-based availability lookup and appointment-slot reservation",
          "Booking creation with a confirmation reference and QR receipt value",
          "Customer booking lookup and status endpoints",
          "Owner dashboard endpoints for booking status, services and business settings",
          "Service pricing, duration and deposit configuration",
          "Database-backed records using MySQL and mysql2"
        ]
      },
      {
        title: "Technology and implementation",
        body: "The customer-facing application uses React and Vite, with custom CSS for the visual system and responsive layouts. An Express server provides the API and serves the production frontend. MySQL stores application records; JOSE handles signed session tokens, cookie utilities support session handling, and Docker provides a Node 22 container build.",
        bullets: [
          "React, JavaScript ES modules, Vite and the Vite React plugin",
          "Custom CSS and lucide-react interface icons",
          "Node.js and Express REST-style endpoints",
          "MySQL with mysql2/promise and a versioned SQL schema",
          "JOSE for JWT signing and verification; cookie for session-cookie handling",
          "qrcode.react for booking receipt QR codes",
          "Paystack server-side payment initialization and signed webhook handling",
          "Docker multi-stage build using Node.js 22"
        ]
      },
      {
        title: "Security and operational boundaries",
        body: "The implementation includes owner-route checks, signed session cookies, a Google OAuth path, server-side payment initialization and Paystack webhook signature verification. These mechanisms still depend on correctly configured deployment secrets, OAuth credentials, database access and provider settings. The repository's payment notes describe a Paystack Kenya deposit flow, including mobile-money channels, but the prototype's payment test service is inactive by default.",
        bullets: [
          "Owner-only API routes guarded by an authenticated admin check",
          "JWT session verification and secure, HTTP-only cookie settings",
          "Google OAuth support when the required client credentials are configured",
          "Paystack charge-success webhook verification using an HMAC signature",
          "Customer email, WhatsApp and SMS notifications are represented in the event model but marked not configured",
          "Live payment, authentication and notification behavior must be verified in the deployed environment before being described as operational"
        ]
      },
      {
        title: "Engineering lessons",
        body: "This project connects visual product design with real operational data and third-party service boundaries. It demonstrates how a small-business website can grow beyond a static brochure into a structured workflow while keeping external integrations explicit and configurable.",
        bullets: [
          "Designing a clear customer journey around a real service business",
          "Separating the React interface from backend routes and persistence",
          "Modelling bookings, availability, payments and notifications as related records",
          "Handling session state and owner permissions on the server",
          "Integrating payment and identity providers without hard-coding secrets",
          "Distinguishing implemented code from integrations that still need live credentials and end-to-end testing"
        ]
      }
    ],
    note: "The source repository confirms the frontend, Express API, MySQL schema, Docker build, Paystack initialization and webhook code. It does not by itself prove that a production database, OAuth provider, Paystack account, email/SMS delivery or live deployment is fully configured. Those integrations should be labelled as implemented or configuration-dependent until verified in the running environment."
  },
  "loopdrive": {
    eyebrow: "INDEPENDENT CONCEPT / ELECTRIC MOBILITY",
    headline: "Exploring efficiency as a systems-design problem.",
    overview: "LoopDrive is an early electric-mobility concept exploring how energy use, recovery and system management might be improved. It is a research direction rather than a validated vehicle design.",
    status: "Early concept · feasibility not yet validated",
    sections: [
      { title: "The question", body: "How might an electric mobility system use available energy more efficiently across propulsion, control, charging and recovery? LoopDrive begins with that question rather than claiming a finished mechanism.", bullets: ["Map energy inputs and losses", "Study regenerative braking and energy management", "Compare system-level efficiency assumptions", "Identify constraints that require engineering validation"] },
      { title: "Research roadmap", body: "The next stage is to turn the broad idea into a measurable engineering brief supported by established physics and realistic operating assumptions.", bullets: ["Define a vehicle and operating use case", "Build an energy-flow model", "Compare baseline and proposed system assumptions", "Estimate losses and efficiency boundaries", "Document feasibility, safety and cost constraints"] }
    ],
    note: "No prototype, measured efficiency improvement or fuel-elimination claim is being made at this stage."
  }
};

export function generateStaticParams() {
  return Object.keys(details).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const detail = details[slug];
  const project = projects.find((item) => item.href === `/projects/${slug}`);

  if (!isLocale(locale) || !detail || !project) {
    return { robots: { index: false, follow: false } };
  }

  return englishOnlyPageMetadata(
    locale,
    `/projects/${slug}`,
    `${project.tile} — Project Case Study`,
    detail.overview,
  );
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const detail = details[slug];
  const project = projects.find((item) => item.href === `/projects/${slug}`);
  if (!detail || !project) notFound();

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="container-narrow flex items-center justify-between py-4">
          <Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"><ArrowLeft size={14}/> Back to portfolio</Link>
          <span className="font-mono text-[9px] uppercase tracking-[.16em] text-muted">PROJECT CASE STUDY</span>
        </div>
      </header>
      <section className="container-narrow py-16 sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[.16em] text-teal">{detail.eyebrow}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3"><h1 className="font-display text-[clamp(2.7rem,7vw,5.5rem)] leading-[.98] tracking-[-.06em]">{project.tile}</h1><span className="rounded-full border border-teal/40 bg-teal/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-teal">{detail.status}</span></div>
        <h2 className="mt-7 max-w-[850px] text-[clamp(1.25rem,3vw,2rem)] font-medium leading-tight tracking-[-.03em]">{detail.headline}</h2>
        <p className="mt-5 max-w-[760px] text-[14px] leading-7 text-muted">{detail.overview}</p>
        <div className="mt-8 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded border border-line px-3 py-1.5 font-mono text-[9px] text-muted">{item}</span>)}</div>
        <div className="mt-8 flex flex-wrap gap-4 text-[12px]">
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-teal hover:text-fg"><Github size={15}/> Source repository <ArrowUpRight size={13}/></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-teal hover:text-fg"><ExternalLink size={14}/> Open project <ArrowUpRight size={13}/></a>}
          {project.presentation && <a href={project.presentation} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-teal hover:text-fg">Presentation <ArrowUpRight size={13}/></a>}
        </div>
      </section>
      <section className="border-y border-line bg-elev/30">
        <div className="container-narrow grid gap-4 py-8 sm:grid-cols-3">
          <div className="rounded border border-line bg-bg p-4"><Layers3 size={17} className="text-teal"/><p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-muted">Project type</p><p className="mt-1 text-[12px] font-semibold">{project.label}</p></div>
          <div className="rounded border border-line bg-bg p-4"><Code2 size={17} className="text-teal"/><p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-muted">Engineering focus</p><p className="mt-1 text-[12px] font-semibold">{project.stack.slice(0,3).join(" · ")}</p></div>
          <div className="rounded border border-line bg-bg p-4"><ShieldCheck size={17} className="text-teal"/><p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-muted">Evidence standard</p><p className="mt-1 text-[12px] font-semibold">Documented scope, honest status</p></div>
        </div>
      </section>
      <section className="container-narrow py-14 sm:py-20">
        <div className="grid gap-10">
          {detail.sections.map((section, index) => <article key={section.title} className="grid gap-4 border-b border-line pb-9 sm:grid-cols-[.7fr_1.3fr] sm:gap-10">
            <div><p className="font-mono text-[10px] text-teal">0{index + 1} / CASE STUDY</p><h2 className="mt-2 text-xl font-semibold tracking-tight">{section.title}</h2></div>
            <div><p className="text-[13px] leading-7 text-muted">{section.body}</p><ul className="mt-4 grid gap-2 sm:grid-cols-2">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-[12px] leading-6 text-muted"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"/>{bullet}</li>)}</ul></div>
          </article>)}
        </div>
        {detail.note && <aside className="mt-10 rounded border border-line bg-elev/50 p-5"><p className="font-mono text-[9px] uppercase tracking-wider text-teal">Scope and verification note</p><p className="mt-2 text-[12px] leading-6 text-muted">{detail.note}</p></aside>}
      </section>
      <footer className="border-t border-line py-8"><div className="container-narrow flex flex-wrap items-center justify-between gap-4"><span className="font-mono text-[9px] uppercase tracking-wider text-muted">WANYOIKE EDWARDS / PROJECTS</span><Link href={localizeHref(locale, "/#work")} className="inline-flex items-center gap-2 text-[12px] text-teal hover:text-fg">Explore more projects <ArrowUpRight size={13}/></Link></div></footer>
    </main>
  );
}

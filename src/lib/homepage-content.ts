export const directionItems = [
  {
    title: "Vision",
    body: "A world where technology makes businesses and communities more capable, connected and productive.",
  },
  {
    title: "Mission",
    body: "Design and build practical software, AI-enabled solutions and dependable digital systems that solve real-world problems.",
  },
  {
    title: "Goals",
    body: "Build useful automation; deliver reliable and secure products; apply AI responsibly; keep growing as an engineer; and contribute to practical technology for African markets.",
  },
  {
    title: "Principles",
    body: "Understand the problem before choosing tools. Build for maintainability and real constraints. Verify with tests and evidence. Respect users, data and human oversight.",
  },
] as const;

export const services = [
  {
    id: "website-builds",
    title: "Website builds and redesigns",
    problem: "Many Kenyan businesses still rely on an outdated site, a social page, or WhatsApp alone, so customers cannot see services, book, or trust the business online.",
    solution: "Design and build a clear, mobile-ready website: services, contact, booking or enquiry flows, and the small operational pieces a studio or shop actually needs.",
    value: "A site the owner can point customers to, with a structure that can grow into accounts, receipts and admin tools.",
    tags: ["Business websites", "Mobile layout", "Booking flows"],
    futurePath: "/services/website-builds",
  },
  {
    id: "ai-automation",
    title: "AI automation for everyday operations",
    problem: "Teams lose time to repetitive intake, document handling, reporting and hand-offs between WhatsApp, email and spreadsheets.",
    solution: "Map the workflow, connect the tools already in use, and add AI assistance where it reduces effort without removing human review.",
    value: "Faster operations, clearer ownership and automation that staff can actually supervise.",
    tags: ["LLM integrations", "Workflow mapping", "Process automation"],
    futurePath: "/services/ai-automation",
  },
  {
    id: "security-checks",
    title: "Website security checks",
    problem: "Small sites often ship with weak login, unclear access, missing HTTPS hygiene or forms that leak more than they should.",
    solution: "Run an authorised defensive review of the public site and account flows, then report findings in plain language with practical fixes.",
    value: "A clearer picture of what is exposed, what to fix first, and what should stay under the owner's control.",
    tags: ["Authorised review", "Authentication", "Security findings"],
    futurePath: "/services/security-checks",
  },
  {
    id: "custom-software",
    title: "Custom software and internal tools",
    problem: "Off-the-shelf tools often miss the way a team actually captures, manages and exchanges information.",
    solution: "Design and build web applications, APIs and dashboards around the real process, including records, roles and simple reporting.",
    value: "Software that fits the work, with interfaces and services that can be maintained after launch.",
    tags: ["Web applications", "APIs", "Full-stack delivery"],
    futurePath: "/services/custom-software",
  },
  {
    id: "ict-infrastructure",
    title: "ICT infrastructure and technical support",
    problem: "Unreliable devices, networks and identity services interrupt everyday work and create avoidable downtime.",
    solution: "Support networks, identity, devices, business applications, troubleshooting and clear user documentation.",
    value: "People stay operational, issues are isolated faster and knowledge is written down for the next incident.",
    tags: ["Network services", "End-user support", "Business systems"],
    futurePath: "/services/ict-infrastructure",
  },
  {
    id: "enterprise-systems",
    title: "Enterprise systems, data and integrations",
    problem: "Business information fragments across ERP, CRM, spreadsheets and departmental tools.",
    solution: "Support SAP and enterprise workflows, improve record quality, and connect services through APIs with notes staff can follow.",
    value: "Cleaner records, better coordination and systems that people can operate with confidence.",
    tags: ["SAP", "ERP / CRM", "Data quality"],
    futurePath: "/services/enterprise-systems",
  },
] as const;

export const engineeringSteps = [
  {
    title: "Discovery and understanding the problem",
    body: "Clarify the people, constraints, current workflow and the outcome that would actually help.",
  },
  {
    title: "Research and technical assessment",
    body: "Review existing systems, data, risks and options before committing to a stack or architecture.",
  },
  {
    title: "Architecture and solution design",
    body: "Define the smallest useful structure: interfaces, services, data, security and how the pieces connect.",
  },
  {
    title: "Development and implementation",
    body: "Build in focused increments, keeping the work documented and aligned with the agreed scope.",
  },
  {
    title: "Testing, verification and security",
    body: "Check behaviour, edge cases, access controls and the difference between a prototype and a dependable release.",
  },
  {
    title: "Deployment, documentation and improvement",
    body: "Ship with notes people can use, then improve from real operation rather than assumptions.",
  },
] as const;

export const stackCategories = [
  {
    title: "Languages & frameworks",
    detail: "Core languages used across application, automation and data work.",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "Solidity"],
  },
  {
    title: "Frontend & backend",
    detail: "Interfaces and services for web products and internal tools.",
    items: ["React", "Next.js", "FastAPI", "Flask", "Node.js", "Express"],
  },
  {
    title: "Databases & data",
    detail: "Storing, querying and reconciling the records systems depend on.",
    items: ["SQL", "MongoDB", "SQLite", "Data QA", "REST APIs"],
  },
  {
    title: "Cloud & DevOps",
    detail: "Delivery, environments and the workflows that keep software moving.",
    items: ["Git", "CI/CD", "Docker", "Vercel", "AWS concepts"],
  },
  {
    title: "Security & infrastructure",
    detail: "Identity, networks and the operational foundations around applications.",
    items: ["DNS / DHCP", "Active Directory", "Hyper-V", "API security", "Cybersecurity fundamentals"],
  },
  {
    title: "AI & automation",
    detail: "Practical model integration and workflow automation with human oversight.",
    items: ["LLM APIs", "Prompt engineering", "RAG concepts", "Make", "Zapier"],
  },
] as const;

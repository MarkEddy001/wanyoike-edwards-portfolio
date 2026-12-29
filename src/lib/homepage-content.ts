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
    id: "ai-automation",
    title: "AI solutions & workflow automation",
    problem: "Teams lose time to repetitive intake, document handling, reporting and hand-offs between tools.",
    solution: "Map the workflow, connect existing systems and add AI assistance where it reduces effort without removing human review.",
    value: "Faster operations, clearer ownership and automation that staff can actually supervise.",
    tags: ["LLM integrations", "Workflow mapping", "Process automation"],
    futurePath: "/services/ai-automation",
  },
  {
    id: "custom-software",
    title: "Custom software & full-stack development",
    problem: "Off-the-shelf tools often miss the way a team actually captures, manages and exchanges information.",
    solution: "Design and build web applications, internal tools, APIs and dashboards around the real process.",
    value: "Software that fits the work, with interfaces and services that can be maintained after launch.",
    tags: ["Web applications", "APIs", "Full-stack delivery"],
    futurePath: "/services/custom-software",
  },
  {
    id: "ict-infrastructure",
    title: "ICT infrastructure & technical support",
    problem: "Unreliable devices, networks and identity services interrupt everyday work and create avoidable downtime.",
    solution: "Support networks, identity, devices, business applications, troubleshooting and clear user documentation.",
    value: "People stay operational, issues are isolated faster and knowledge is written down for the next incident.",
    tags: ["Network services", "End-user support", "Business systems"],
    futurePath: "/services/ict-infrastructure",
  },
  {
    id: "security-reliability",
    title: "Cybersecurity & system reliability",
    problem: "Weak authentication, unclear access and limited visibility make applications and operations harder to trust.",
    solution: "Improve authentication, access controls, configuration and operational visibility through careful defensive engineering.",
    value: "Safer account flows, clearer permissions and systems that can be reviewed with evidence.",
    tags: ["Authentication", "Access controls", "Security visibility"],
    futurePath: "/services/security-reliability",
  },
  {
    id: "enterprise-systems",
    title: "Enterprise systems & integrations",
    problem: "Business information fragments across ERP, CRM, spreadsheets and departmental tools.",
    solution: "Support SAP and enterprise workflows, connect services through APIs and document how teams should use the systems.",
    value: "Cleaner records, better coordination and enterprise tools that staff can operate with confidence.",
    tags: ["SAP", "ERP / CRM", "System integration"],
    futurePath: "/services/enterprise-systems",
  },
  {
    id: "data-intelligence",
    title: "Data & intelligent business solutions",
    problem: "Decisions stall when records are incomplete, hard to find or disconnected from the tools people already use.",
    solution: "Improve data quality, expose useful APIs and present information through practical interfaces and reporting.",
    value: "More reliable records, faster retrieval and a clearer basis for operational decisions.",
    tags: ["Data quality", "APIs", "Reporting"],
    futurePath: "/services/data-intelligence",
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

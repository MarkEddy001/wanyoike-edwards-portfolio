export type DisciplineId =
  | "software"
  | "ai"
  | "automation"
  | "cloud"
  | "security"
  | "data"
  | "enterprise";

export type Discipline = {
  id: DisciplineId;
  title: string;
  short: string;
  lat: number;
  lon: number;
  summary: string;
  capabilities: string[];
  applications: string[];
  projects: { label: string; href: string }[];
};

export const disciplines: Discipline[] = [
  {
    id: "software",
    title: "Software Engineering",
    short: "Software",
    lat: -1.286,
    lon: 36.817,
    summary:
      "Designing and building maintainable applications, APIs and internal tools that stay understandable after they ship.",
    capabilities: ["Full-stack applications", "API design", "Testing and documentation", "Maintainable architecture"],
    applications: ["Business web apps", "Internal tools", "Service interfaces", "Product prototypes"],
    projects: [
      { label: "Afya Health Information", href: "/projects/afya" },
      { label: "Secure Authentication", href: "/projects/secure-authentication" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    short: "AI & ML",
    lat: 37.775,
    lon: -122.419,
    summary:
      "Applying language models and evaluation practices to practical products, with human review where decisions matter.",
    capabilities: ["LLM API integration", "Prompt design", "RAG concepts", "Model-assisted workflows"],
    applications: ["Developer assistants", "Document handling", "Research support", "Guided operations"],
    projects: [
      { label: "SentinelLab AI", href: "/projects/sentinellab-ai" },
      { label: "KenyaData Pro", href: "/projects/kenyadata-pro" },
    ],
  },
  {
    id: "automation",
    title: "Automation & Intelligent Agents",
    short: "Automation",
    lat: 1.352,
    lon: 103.82,
    summary:
      "Mapping repetitive work and connecting tools so teams spend less time on hand-offs and more time on judgement.",
    capabilities: ["Workflow mapping", "Make and Zapier", "Agent tool boundaries", "Supervised automation"],
    applications: ["Intake and routing", "Reporting", "Operations checklists", "Agent-assisted tasks"],
    projects: [
      { label: "SentinelLab AI", href: "/projects/sentinellab-ai" },
      { label: "AI Agent Security", href: "/projects/ai-agent-security" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    short: "Cloud",
    lat: 50.11,
    lon: 8.682,
    summary:
      "Supporting the platforms underneath applications: networks, identity, virtualisation and dependable operations.",
    capabilities: ["DNS / DHCP", "Active Directory", "Hyper-V", "Docker and deployment"],
    applications: ["Regional infrastructure", "Identity services", "Environment setup", "Disaster recovery support"],
    projects: [
      { label: "Professional experience", href: "/experience" },
      { label: "NSSF infrastructure work", href: "/#experience" },
    ],
  },
  {
    id: "security",
    title: "Cybersecurity & System Reliability",
    short: "Security",
    lat: 51.507,
    lon: -0.128,
    summary:
      "Defensive engineering for authentication, access control, visibility and systems that fail in understandable ways.",
    capabilities: ["Authentication flows", "Access controls", "Security fundamentals", "Reliability practices"],
    applications: ["Account security", "Lab security operations", "Compliance support", "Hardening reviews"],
    projects: [
      { label: "SentinelLab AI", href: "/projects/sentinellab-ai" },
      { label: "Secure Authentication", href: "/projects/secure-authentication" },
    ],
  },
  {
    id: "data",
    title: "Data, APIs & Integrations",
    short: "Data & APIs",
    lat: -23.551,
    lon: -46.633,
    summary:
      "Connecting records, services and interfaces so information can move cleanly between people and systems.",
    capabilities: ["REST APIs", "SQL and data quality", "System integration", "Reconciliation"],
    applications: ["Client records", "Dashboards", "Service contracts", "Cross-system exchange"],
    projects: [
      { label: "Afya Health Information", href: "/projects/afya" },
      { label: "KenyaData Pro", href: "/projects/kenyadata-pro" },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Systems & Digital Transformation",
    short: "Enterprise",
    lat: 25.205,
    lon: 55.271,
    summary:
      "Helping organisations adopt and operate business systems, from SAP workflows to user enablement and documentation.",
    capabilities: ["SAP workflows", "ERP / CRM support", "User training", "Process improvement"],
    applications: ["Enterprise rollouts", "Registration operations", "Business application support", "Digital operations"],
    projects: [
      { label: "P.J. Dave Flowers SAP work", href: "/#impact" },
      { label: "Professional experience", href: "/experience" },
    ],
  },
];

export const disciplineLinks: [DisciplineId, DisciplineId][] = [
  ["software", "ai"],
  ["software", "data"],
  ["software", "security"],
  ["ai", "automation"],
  ["ai", "data"],
  ["automation", "enterprise"],
  ["cloud", "security"],
  ["cloud", "enterprise"],
  ["security", "data"],
  ["data", "enterprise"],
  ["cloud", "software"],
];

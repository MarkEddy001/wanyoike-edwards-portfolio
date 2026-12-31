export const profile = {
  name: "Wanyoike Mark Edwards",
  shortName: "Wanyoike Mark",
  headline: "Software Engineer & ICT Systems Professional",
  tagline:
    "I connect software engineering, AI-enabled automation and ICT operations to solve practical problems with reliable, maintainable systems.",
  location: "Nairobi, Kenya",
  phone: "+254 797 087 094",
  phoneHref: "tel:+254797087094",
  whatsapp: "https://wa.me/254797087094",
  email: "Markeddy254@gmail.com",
  linkedin: "https://linkedin.com/in/wanyoike-mark-9a5474171",
  linkedinLabel: "linkedin.com/in/wanyoike-mark",
  github: "https://github.com/MarkEddy001",
  githubLabel: "github.com/MarkEddy001",
  cvAi: "/cv/Wanyoike-Mark-AI-Engineer-CV.pdf",
  cvIct: "/cv/Wanyoike-Mark-ICT-Support-CV.pdf",
};

export type ProjectStatus = "Prototype" | "In development" | "Deployed";

export type Project = {
  id: string;
  title: string;
  label: string;
  status: ProjectStatus;
  tile: string;
  tileVariant: "teal" | "slate" | "light";
  summary: string;
  stack: string[];
  href?: string;
  hrefLabel?: string;
  repo?: string;
  repoPublic?: boolean;
  demo?: string;
  presentation?: string;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "stacy-nails",
    title: "Stacy Nails KE — Nairobi Studio Website",
    label: "Client website · Booking, accounts and receipts",
    status: "Prototype",
    tile: "Stacy Nails KE",
    tileVariant: "teal",
    summary:
      "A booking website for a Nairobi nail technician, with customer accounts, booking receipts, live availability and mobile login fixes. Payments, customer notifications and a public live URL are not confirmed from the repository.",
    stack: ["React", "Vite", "Express", "MySQL", "Google OAuth", "Paystack adapter"],
    href: "/projects/stacy-nails-ke",
    hrefLabel: "View case study",
    repo: "https://github.com/MarkEddy001/STACY-NAILS_KE",
  },
  {
    id: "sentinellab",
    title: "SentinelLab AI — Defensive Security Operations",
    label: "Independent build · Offline lab prototype",
    status: "Prototype",
    tile: "SentinelLab AI",
    tileVariant: "slate",
    summary: "An offline defensive security-operations prototype for asset inventory, agent authentication, policy-controlled actions, event ingestion, findings, audit trails and replayable Wazuh alert fixtures.",
    stack: ["Python", "FastAPI", "SQLite", "RBAC / policy controls", "Wazuh alert replay"],
    href: "/projects/sentinellab-ai",
    hrefLabel: "View case study",
  },
  {
    id: "afya",
    title: "Afya — Health Information System",
    label: "Apr 2025 – May 2025 · Mock in-memory backend",
    status: "Prototype",
    tile: "Afya",
    tileVariant: "teal",
    summary:
      "A clinic workflow prototype for registering clients, managing programme enrolment and tracking records, with a documented API surface. The live demo uses a simulated in-memory backend, so records reset on refresh.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Radix UI"],
    href: "/projects/afya",
    hrefLabel: "View case study",
    demo: "https://afya-health-connect.lovable.app",
    repo: "https://github.com/MarkEddy001/afya-health-connect",
    presentation: "https://docs.google.com/presentation/d/1hGNdHiflqHMFSaCehNP5ghKXZjbZM8zJ8P_dnpXNxEk/edit?usp=sharing",
  },
  {
    id: "auth",
    title: "Secure Authentication System",
    label: "Full-stack · JWT, verification and recovery",
    status: "Prototype",
    tile: "Auth + LLM",
    tileVariant: "slate",
    summary:
      "A MERN authentication application covering registration, login, email verification, password reset and protected routes. The README lists a Render demo; that hosted URL is not confirmed live.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "bcrypt", "Mailtrap"],
    href: "/projects/secure-authentication",
    hrefLabel: "View case study",
    demo: "https://mern-secure-authentication.onrender.com",
    repo: "https://github.com/MarkEddy001/MERN-SECURE-AUTHENTICATION",
  },
  {
    id: "dex",
    title: "JamboSwap — Web3 Token Swap Prototype",
    label: "Web3 · Wallet UI and swap exploration",
    status: "Prototype",
    tile: "JamboSwap",
    tileVariant: "light",
    summary:
      "A Moralis DEX starter explored as JamboSwap: wallet connection, token selection and a swap-style interface. Working end-to-end swap execution is not established from the repository.",
    stack: ["React", "JavaScript", "wagmi", "Moralis", "Express"],
    href: "/projects/jamboswap",
    hrefLabel: "View case study",
    repo: "https://github.com/MarkEddy001/dexStarter",
  },
  {
    id: "agent-security",
    title: "Securing AI Agents with Tool Access",
    label: "Independent security research · Scenario lab",
    status: "Prototype",
    tile: "AI Agent Security",
    tileVariant: "slate",
    summary: "A scenario-based exploration of risks that emerge when language-model agents can use tools, with examples covering prompt injection, excessive permissions and defensive controls.",
    stack: ["Python", "LLM APIs", "OpenRouter", "Prompt-injection defence", "Tool permissions"],
    href: "/projects/ai-agent-security",
    hrefLabel: "View case study",
    repo: "https://github.com/MarkEddy001/Securing-AI-Agents-When-Your-LLM-Has-Tool-Access",
  },
  {
    id: "kenyadata",
    title: "KenyaData Pro — Cultural AI & Data Platform",
    label: "Independent build · Frontend prototype",
    status: "Prototype",
    tile: "KenyaData Pro",
    tileVariant: "teal",
    summary: "A Kenyan cultural-data platform concept exploring dataset discovery, community contribution, AI experimentation and responsible data governance. Backend and data flow are unverified; the source repository is private.",
    stack: ["React 18", "Vite", "JavaScript", "Redux Toolkit", "Tailwind CSS", "React Router", "D3.js", "Recharts", "Framer Motion"],
    href: "/projects/kenyadata-pro",
    hrefLabel: "View case study",
    repo: "https://github.com/MarkEddy001/kenyadata_pro",
    repoPublic: false,
    demo: "https://kenyadata-pro-9wo279.app.builtwithrocket.new",
  },
  {
    id: "loopdrive",
    title: "LoopDrive — Electric Efficiency Concept",
    label: "Independent concept · Early exploration",
    status: "Prototype",
    tile: "LoopDrive",
    tileVariant: "teal",
    summary: "An early concept exploring how electric mobility systems might improve energy efficiency through smarter use, recovery and management of available energy. The engineering model and feasibility remain to be researched and validated.",
    stack: ["Electric mobility", "Energy efficiency", "Systems thinking", "Concept research"],
    href: "/projects/loopdrive",
    hrefLabel: "View concept",
  },
];

export const capabilities = [
  {
    title: ["AI & automation", "engineering"],
    body: "I map a real workflow first, then add LLM APIs, prompt design and Zapier or Make automations where they save time without removing human review. The aim is supervised assistance for intake, documents and reporting, not unsupervised agents.",
  },
  {
    title: ["Full-stack", "software"],
    body: "I build websites and internal tools in Python and JavaScript/TypeScript across FastAPI, Node.js, React and MERN, with SQL or MySQL records, Git, Docker and deployment on Vercel or similar hosts.",
  },
  {
    title: ["Infrastructure &", "disaster recovery"],
    body: "Switch and router configuration, DHCP/DNS, Active Directory and domain controllers, Hyper-V and Kubernetes, with hands-on exposure from NSSF's Mombasa regional backup data centre project.",
  },
  {
    title: ["Enterprise", "systems"],
    body: "SAP implementation and module integration, ERP/CRM rollouts, REST APIs and Postman, enterprise application support, data validation and reconciliation across high-volume records.",
  },
  {
    title: ["Security &", "compliance"],
    body: "Defensive work: authentication, access control, Cisco cybersecurity fundamentals, and website or application security checks that stay inside authorised scope. I also support compliance reviews against governance and data-protection practice.",
  },
  {
    title: ["End-user support", "& training"],
    body: "Hardware, operating system and software installation in a 100+ user environment. Troubleshooting login and connectivity issues, training staff on new systems, and writing the documentation that keeps them self-sufficient.",
  },
];

export type ImpactRow = {
  label: string;
  sub: string;
  result: string;
  resultNote?: string;
  org: string;
  period: string;
  stack: string;
};

export const impact: ImpactRow[] = [
  {
    label: "Client registrations",
    sub: "Managed & reconciled",
    result: "3,000+",
    org: "NSSF",
    period: "2025 – 2026",
    stack: "Registration systems",
  },
  {
    label: "Users kept operational",
    sub: "End-user computing",
    result: "100+",
    org: "CMC Motors",
    period: "2021 – 2022",
    stack: "OS · ERP · CRM",
  },
  {
    label: "Team productivity",
    sub: "SAP module integration",
    result: "+20%",
    org: "P.J Dave Flowers",
    period: "2022",
    stack: "SAP",
  },
  {
    label: "Backup data centre",
    sub: "Disaster recovery",
    result: "1",
    resultNote: "regional site",
    org: "NSSF",
    period: "2025 – 2026",
    stack: "AD · DNS · Hyper-V · K8s",
  },
  {
    label: "Shipped projects",
    sub: "Full-stack & Web3",
    result: "3",
    org: "Independent",
    period: "2024 – 2025",
    stack: "React · LLM · ERC-20",
  },
  {
    label: "Certifications",
    sub: "Security & engineering",
    result: "3",
    org: "Cisco · Mastercard · Accenture",
    period: "—",
    stack: "Cyber · SDLC",
  },
  {
    label: "Diplomas",
    sub: "Software & ICT",
    result: "2",
    org: "ALX Africa · IAT",
    period: "2021, 2024",
    stack: "Full-stack · ICT Mgmt",
  },
];

export type TimelineItem = {
  id: string;
  kind: "work" | "learning";
  role: string;
  short: string;
  org: string;
  start: number; // decimal year
  end: number;
  startLabel: string;
  endLabel: string;
  duration: string;
  current?: boolean;
};

const ym = (y: number, m: number) => y + (m - 1) / 12;

export const timeline: TimelineItem[] = [
  {
    id: "iat",
    kind: "learning",
    role: "Diploma in ICT Management",
    short: "Diploma · IAT",
    org: "Institute of Advanced Technology",
    start: ym(2021, 12),
    end: ym(2021, 12),
    startLabel: "—",
    endLabel: "Dec 2021",
    duration: "Graduated",
  },
  {
    id: "cmc",
    kind: "work",
    role: "IT Support Technician",
    short: "CMC Motors",
    org: "CMC Motors Ltd",
    start: ym(2021, 11),
    end: ym(2022, 5),
    startLabel: "Nov 2021",
    endLabel: "May 2022",
    duration: "7 mo",
  },
  {
    id: "pjd",
    kind: "work",
    role: "ICT / SAP Assistant",
    short: "P.J Dave Flowers",
    org: "P.J Dave Flowers Ltd",
    start: ym(2022, 9),
    end: ym(2022, 12),
    startLabel: "Sep 2022",
    endLabel: "Dec 2022",
    duration: "4 mo",
  },
  {
    id: "alx",
    kind: "learning",
    role: "Diploma in Full-Stack Software Engineering",
    short: "Diploma · ALX",
    org: "ALX Africa",
    start: ym(2024, 9),
    end: ym(2024, 9),
    startLabel: "—",
    endLabel: "Sep 2024",
    duration: "Graduated",
  },
  {
    id: "afya",
    kind: "learning",
    role: "Afya — Health Information System",
    short: "Afya project",
    org: "Independent build",
    start: ym(2025, 4),
    end: ym(2025, 5),
    startLabel: "Apr 2025",
    endLabel: "May 2025",
    duration: "2 mo",
  },
  {
    id: "nssf",
    kind: "work",
    role: "IT Support Technician & Compliance Officer",
    short: "NSSF",
    org: "National Social Security Fund",
    start: ym(2025, 7),
    end: ym(2026, 7),
    startLabel: "Jul 2025",
    endLabel: "Jul 2026",
    duration: "1 yr 1 mo",
  },
  {
    id: "freelance",
    kind: "work",
    role: "Freelance & Independent Technology Projects",
    short: "Independent projects",
    org: "Self-employed (online)",
    start: ym(2026, 8),
    end: ym(2026, 12),
    startLabel: "2026",
    endLabel: "Present",
    duration: "Ongoing",
    current: true,
  },
];

export type Role = {
  id: string;
  title: string;
  org: string;
  place: string;
  period: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    id: "freelance",
    title: "Freelance & Independent Technology Projects",
    org: "Independent development",
    place: "Remote",
    period: "2026 – Present",
    bullets: [
      "Built SentinelLab AI as an offline defensive security-operations prototype covering asset visibility, agent authentication, policy checks, event ingestion and security findings.",
      "Implemented Python / FastAPI services, SQLite-backed records, audit and approval flows, and replayable Wazuh alert fixtures for local testing.",
      "Documenting architecture, scope boundaries, test evidence and the distinction between simulated lab activity and a live security operations centre.",
    ],
  },
  {
    id: "nssf",
    title: "IT Support Technician & Compliance Officer",
    org: "National Social Security Fund (NSSF)",
    place: "Ukunda, Diani, Kwale",
    period: "Jul 2025 – Jul 2026",
    bullets: [
      "Supported compliance reviews and operational record checks against internal procedures, governance requirements and applicable data-protection practices.",
      "Participated in work associated with the Mombasa regional backup data centre, gaining exposure to DNS and DHCP services, Active Directory and domain controllers, virtualisation with Hyper-V, and disaster-recovery planning.",
      "Supported network reliability activities connecting the regional environment with head-office services, including basic connectivity checks and troubleshooting.",
      "Processed, maintained and reconciled more than 3,000 client registration records, as reported in the role record, with attention to completeness, accuracy and traceability.",
      "Reviewed departmental workflows, identified repetitive administrative steps and contributed to process improvements and more consistent handling of registration information.",
    ],
  },
  {
    id: "pjd",
    title: "ICT / SAP Assistant",
    org: "P.J Dave Flowers Ltd",
    place: "Kenya",
    period: "Sep 2022 – Dec 2022",
    bullets: [
      "Assisted with SAP implementation and module-related workflows, helping teams coordinate business information across enterprise processes. The supplied role record reports a 20% productivity improvement from this work; that figure is a reported outcome, not an independently audited benchmark.",
      "Supported users with SAP guidance, basic troubleshooting and documentation to improve familiarity with system workflows.",
      "Helped investigate application and user issues, escalating technical faults and supporting continuity of day-to-day operations.",
    ],
  },
  {
    id: "cmc",
    title: "IT Support Technician",
    org: "CMC Motors Ltd",
    place: "Nairobi",
    period: "Nov 2021 – May 2022",
    bullets: [
      "Installed and configured operating systems and business software, supporting a user environment reported as more than 100 people.",
      "Assisted with network-device configuration and resolved user login and connectivity issues, escalating faults where specialist access was required.",
      "Supported ERP and CRM application setup and user adoption, alongside hardware and software guidance for day-to-day users.",
    ],
  },
];

export const education = [
  {
    title: "Diploma in Full-Stack Software Engineering",
    org: "ALX Africa",
    date: "Sep 2024",
    detail: "Backend & databases, security & quality, testing & debugging",
  },
  {
    title: "Diploma in ICT Management (DICTM)",
    org: "Institute of Advanced Technology (IAT)",
    date: "Dec 2021",
    detail:
      "Networking, IT support, systems analysis, database management, system administration",
  },
];

export const ciscoBadges = [
  {
    title: "Network Defense",
    issuer: "Cisco",
    credentialType: "Cisco Networking Academy learning badge",
    issued: "Jul 4, 2023",
    image: "https://images.credly.com/images/51526f76-711b-4caf-b04d-27f89512b112/NetworkDefense_v1_091721.png",
    skills: ["Access controls", "Firewalls", "Cloud security", "Network hardening", "Security alert evaluation"],
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    credentialType: "Cisco Networking Academy learning badge",
    issued: "May 6, 2023",
    image: "https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png",
    skills: ["Cybersecurity fundamentals", "Threat detection", "Network vulnerabilities", "Privacy and data confidentiality"],
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco",
    credentialType: "Cisco Networking Academy learning badge",
    issued: "May 8, 2023",
    image: "https://images.credly.com/images/054913b2-e271-49a2-a1a4-9bf1c1f9a404/CyberEssentials.png",
    skills: ["Network security", "Encryption", "Confidentiality", "Integrity", "Availability"],
  },
  {
    title: "Endpoint Security",
    issuer: "Cisco",
    credentialType: "Cisco Networking Academy learning badge",
    issued: "Jul 12, 2023",
    image: "https://images.credly.com/images/0ca5f542-fb5e-4a22-9b7a-c1a1ce4c3db7/EndpointSecurity.png",
    skills: ["Endpoint protection", "Linux basics", "Windows security", "Anti-malware protection", "Application security"],
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    credentialType: "Cisco Networking Academy learning badge",
    issued: "Jun 5, 2023",
    image: "https://images.credly.com/images/5d5ac32b-d239-42b8-9665-8a921dc3ab47/image.png",
    skills: ["Governance", "Risk assessment", "Vulnerability assessment", "Incident response", "Disaster recovery"],
  },
];

export const certifications = [
  {
    title: "Cybersecurity Virtual Experience Program",
    org: "Mastercard (Forage)",
    detail:
      "Completed a job simulation involving threat assessment and network-security tasks.",
  },
  {
    title: "Developer & Technology Job Simulation",
    org: "Accenture (Forage)",
    detail:
      "Completed a job simulation covering software development lifecycle and delivery practices.",
  },
];

export const referees = [
  {
    name: "Rose Nganda",
    role: "Branch Manager, NSSF Ukunda Branch",
  },
  {
    name: "Brian Omugada",
    role: "System Administrator, NSSF",
  },
  {
    name: "Anthony Nthiwa",
    role: "I.T. Infrastructure Manager, CMC Motors Group",
  },
];

export const interests = [
  "AI-for-Good",
  "Digital Public Infrastructure",
  "Agriculture Technology",
  "Data Systems",
  "Human-Centered Technology",
  "Social Impact Tools",
];

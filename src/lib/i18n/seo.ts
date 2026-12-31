import type { Metadata } from "next";
import { supportedLanguages, type Locale } from "./locales";
import siteUrl from "@/lib/site-url";

type PageKind = "home" | "experience";

type PageCopy = {
  title: string;
  description: string;
};

const pagePaths: Record<PageKind, string> = {
  home: "",
  experience: "/experience",
};

const localizedCopy: Record<Locale, Record<PageKind, PageCopy>> = {
  en: {
    home: {
      title: "Wanyoike Mark Edwards — Software, AI & ICT Systems",
      description: "Software engineer and ICT systems professional in Nairobi, Kenya, building full-stack applications, AI-integrated tools, workflow automation and reliable enterprise systems.",
    },
    experience: {
      title: "Professional Experience — Wanyoike Mark Edwards",
      description: "Explore software engineering, ICT support, enterprise systems, infrastructure and independent project experience in Nairobi, Kenya.",
    },
  },
  "zh-CN": {
    home: {
      title: "Wanyoike Mark Edwards — 软件、人工智能与 ICT 系统",
      description: "常驻肯尼亚内罗毕的软件工程师与 ICT 系统专业人士，致力于构建全栈应用、人工智能集成工具、工作流自动化及可靠的企业系统。",
    },
    experience: {
      title: "专业经历 — Wanyoike Mark Edwards",
      description: "了解在内罗毕的软件工程、ICT 支持、企业系统、基础设施及独立项目方面的工作经历。",
    },
  },
  ja: {
    home: {
      title: "Wanyoike Mark Edwards — ソフトウェア、AI、ICTシステム",
      description: "ケニア・ナイロビを拠点とするソフトウェアエンジニア兼ICTシステム専門家。フルスタックアプリ、AI統合ツール、業務自動化、企業システムを構築します。",
    },
    experience: {
      title: "職務経験 — Wanyoike Mark Edwards",
      description: "ナイロビでのソフトウェア開発、ICTサポート、企業システム、インフラストラクチャ、独立プロジェクトの経験を紹介します。",
    },
  },
  ar: {
    home: {
      title: "Wanyoike Mark Edwards — البرمجيات والذكاء الاصطناعي وأنظمة ICT",
      description: "مهندس برمجيات ومتخصص في أنظمة ICT في نيروبي، كينيا، يعمل على تطبيقات متكاملة وأدوات مدعومة بالذكاء الاصطناعي وأتمتة سير العمل وأنظمة المؤسسات.",
    },
    experience: {
      title: "الخبرة المهنية — Wanyoike Mark Edwards",
      description: "استكشف خبرات هندسة البرمجيات ودعم ICT وأنظمة المؤسسات والبنية التحتية والمشروعات المستقلة في نيروبي، كينيا.",
    },
  },
  es: {
    home: {
      title: "Wanyoike Mark Edwards — Software, IA y sistemas TIC",
      description: "Ingeniero de software y especialista en sistemas TIC en Nairobi, Kenia. Desarrollo de aplicaciones full-stack, herramientas con IA, automatización de flujos de trabajo y sistemas empresariales.",
    },
    experience: {
      title: "Experiencia profesional — Wanyoike Mark Edwards",
      description: "Conoce la experiencia en ingeniería de software, soporte TIC, sistemas empresariales, infraestructura y proyectos independientes en Nairobi, Kenia.",
    },
  },
  fr: {
    home: {
      title: "Wanyoike Mark Edwards — Logiciels, IA et systèmes TIC",
      description: "Ingénieur logiciel et spécialiste des systèmes TIC à Nairobi, au Kenya. Applications full-stack, outils intégrant l’IA, automatisation des flux de travail et systèmes d’entreprise.",
    },
    experience: {
      title: "Expérience professionnelle — Wanyoike Mark Edwards",
      description: "Découvrez l’expérience en ingénierie logicielle, assistance TIC, systèmes d’entreprise, infrastructure et projets indépendants à Nairobi, au Kenya.",
    },
  },
  pt: {
    home: {
      title: "Wanyoike Mark Edwards — Software, IA e sistemas TIC",
      description: "Engenheiro de software e profissional de sistemas TIC em Nairóbi, Quênia. Aplicações full-stack, ferramentas integradas com IA, automação de fluxos de trabalho e sistemas empresariais.",
    },
    experience: {
      title: "Experiência profissional — Wanyoike Mark Edwards",
      description: "Conheça a experiência em engenharia de software, suporte TIC, sistemas empresariais, infraestrutura e projetos independentes em Nairóbi, Quênia.",
    },
  },
  ko: {
    home: {
      title: "Wanyoike Mark Edwards — 소프트웨어, AI 및 ICT 시스템",
      description: "케냐 나이로비에서 활동하는 소프트웨어 엔지니어이자 ICT 시스템 전문가입니다. 풀스택 애플리케이션, AI 통합 도구, 업무 자동화 및 기업 시스템을 구축합니다.",
    },
    experience: {
      title: "경력 — Wanyoike Mark Edwards",
      description: "케냐 나이로비에서의 소프트웨어 엔지니어링, ICT 지원, 기업 시스템, 인프라 및 독립 프로젝트 경험을 살펴보세요.",
    },
  },
  de: {
    home: {
      title: "Wanyoike Mark Edwards — Software, KI und ICT-Systeme",
      description: "Softwareentwickler und ICT-Systemfachkraft in Nairobi, Kenia. Full-Stack-Anwendungen, KI-integrierte Tools, Workflow-Automatisierung und zuverlässige Unternehmenssysteme.",
    },
    experience: {
      title: "Berufserfahrung — Wanyoike Mark Edwards",
      description: "Einblicke in Erfahrungen mit Softwareentwicklung, ICT-Support, Unternehmenssystemen, Infrastruktur und unabhängigen Projekten in Nairobi, Kenia.",
    },
  },
  hi: {
    home: {
      title: "Wanyoike Mark Edwards — सॉफ्टवेयर, AI और ICT सिस्टम",
      description: "नैरोबी, केन्या में सॉफ्टवेयर इंजीनियर और ICT सिस्टम पेशेवर। फुल-स्टैक एप्लिकेशन, AI-संचालित टूल, वर्कफ़्लो ऑटोमेशन और विश्वसनीय एंटरप्राइज़ सिस्टम पर काम।",
    },
    experience: {
      title: "पेशेवर अनुभव — Wanyoike Mark Edwards",
      description: "नैरोबी, केन्या में सॉफ्टवेयर इंजीनियरिंग, ICT सहायता, एंटरप्राइज़ सिस्टम, इंफ्रास्ट्रक्चर और स्वतंत्र परियोजनाओं का अनुभव देखें।",
    },
  },
  it: {
    home: {
      title: "Wanyoike Mark Edwards — Software, IA e sistemi ICT",
      description: "Ingegnere software e professionista dei sistemi ICT a Nairobi, in Kenya. Applicazioni full-stack, strumenti con IA integrata, automazione dei flussi di lavoro e sistemi aziendali.",
    },
    experience: {
      title: "Esperienza professionale — Wanyoike Mark Edwards",
      description: "Scopri l’esperienza nello sviluppo software, nel supporto ICT, nei sistemi aziendali, nelle infrastrutture e nei progetti indipendenti a Nairobi, in Kenya.",
    },
  },
};

export function localizedPageMetadata(
  locale: Locale,
  page: PageKind,
): Metadata {
  const { title, description } = localizedCopy[locale][page];
  const base = siteUrl();
  const path = pagePaths[page];
  const canonical = `${base}/${locale}${path}`;

  const languages: Record<string, string> = Object.fromEntries(
    supportedLanguages.map(({ code }) => [
      code,
      `${base}/${code}${path}`,
    ]),
  );

  languages["x-default"] = `${base}/en${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: "Wanyoike Mark Edwards",
      title,
      description,
      url: canonical,
      locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

/**
 * Project case studies are currently written in English.
 * Non-English route copies point to the English canonical and are not indexed.
 */
export function englishOnlyPageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const canonical = `${siteUrl()}/en${path}`;
  const indexable = locale === "en";

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: {
      index: indexable,
      follow: true,
    },
    openGraph: {
      type: "article",
      siteName: "Wanyoike Mark Edwards",
      title,
      description,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

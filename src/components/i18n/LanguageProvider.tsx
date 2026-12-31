"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";

export { supportedLanguages } from "@/lib/i18n/locales";
export type { Locale } from "@/lib/i18n/locales";
import { homeContentTranslations, type HomeContentKey } from "./home-content";

export type MessageKey = HomeContentKey
  | "nav.work" | "nav.services" | "nav.buildStory" | "nav.capabilities" | "nav.experience" | "nav.impact" | "nav.research" | "nav.credentials" | "nav.resume"
  | "nav.selectedProjects" | "nav.timeline" | "nav.aiAutomation" | "nav.infrastructure" | "nav.enterpriseSystems" | "nav.acrossStack"
  | "nav.aiSoftwareCv" | "nav.ictSupportCv" | "nav.downloadCv"
  | "controls.language" | "controls.backToTop" | "controls.goToBottom"
  | "home.startConversation" | "home.exploreExperience" | "home.haveSystem"
  | "contact.yourName" | "contact.email" | "contact.message" | "contact.prepare" | "contact.mailHint"
  | "error.notFoundTitle" | "error.notFoundDescription" | "error.backToPortfolio"
  | "experience.back" | "experience.contact" | "experience.eyebrow" | "experience.title" | "experience.intro" | "experience.professionalRoles" | "experience.independentProject" | "experience.technicalEnvironments" | "experience.responsibilitiesContext" | "experience.responsibilities" | "experience.systems" | "experience.workflowTitle" | "experience.workflowIntro" | "experience.infrastructureTitle" | "experience.infrastructureIntro" | "experience.selectedSystem" | "experience.conceptualSystem" | "experience.continuingWork" | "experience.sentinelCaseStudy" | "experience.backHome" | "experience.footer"
  | "nav.home" | "nav.visitGithub" | "nav.visitLinkedIn" | "nav.contactSection" | "nav.openMenu" | "nav.closeMenu"
  | "experience.role.nssf.title" | "experience.role.nssf.summary" | "experience.role.pjd.title" | "experience.role.pjd.summary" | "experience.role.cmc.title" | "experience.role.cmc.summary" | "experience.role.independent.title" | "experience.role.independent.summary"
  | "footer.descriptor"
  | "home.tagline" | "section.projects" | "section.capabilities" | "section.impact" | "section.timeline" | "section.stack" | "section.experience" | "section.foundation" | "section.beyondCode" | "section.research";

type CoreMessageKey = Exclude<MessageKey, HomeContentKey>;

const en: Record<CoreMessageKey, string> = {


  "nav.work":"Work","nav.services":"Services","nav.buildStory":"Build Story","nav.capabilities":"Capabilities","nav.experience":"Experience","nav.impact":"Impact","nav.research":"Research","nav.credentials":"Credentials","nav.resume":"Resume",
  "nav.selectedProjects":"Selected projects","nav.timeline":"Timeline","nav.aiAutomation":"AI & automation","nav.infrastructure":"Infrastructure","nav.enterpriseSystems":"Enterprise systems","nav.acrossStack":"Across the stack",
  "nav.aiSoftwareCv":"AI & Software CV","nav.ictSupportCv":"ICT Support CV","nav.downloadCv":"Download CV",
  "controls.language":"Choose language","controls.backToTop":"Back to top","controls.goToBottom":"Go to bottom",
  "home.startConversation":"Discuss a project","home.exploreExperience":"Explore experience","home.haveSystem":"Have a system to improve?",
  "contact.yourName":"Your name","contact.email":"Email address","contact.message":"Your message","contact.prepare":"Prepare message","contact.mailHint":"Opens your email app with the message ready to send.",
  "error.notFoundTitle":"Not found.","error.notFoundDescription":"This page may have moved, or the address may be incorrect. Head back to the portfolio and continue exploring.","error.backToPortfolio":"Back to portfolio",
  "footer.descriptor":"SOFTWARE ENGINEER · ICT SYSTEMS PROFESSIONAL",
  "home.tagline":"I connect software engineering, AI-enabled automation and ICT operations to solve practical problems with reliable, maintainable systems.",
  "section.projects":"Projects built to solve real problems.","section.capabilities":"Built for software and the systems around it.","section.impact":"Evidence over adjectives.","section.timeline":"A path across support, systems and software.","section.stack":"Technology is useful when it connects.","section.experience":"Experience across people, platforms and infrastructure.","section.foundation":"Education, credentials and continued learning.","section.beyondCode":"A practical, curious builder.","section.research":"Research, grounded in primary sources.",

  "experience.back": "Back to portfolio",

  "experience.contact": "Contact",

  "experience.eyebrow": "CAREER / EXPERIENCE / 2021—2026",

  "experience.title": "The work behind the systems.",

  "experience.intro": "A closer look at my experience across enterprise IT support, registration operations, business applications, infrastructure and independent software development.",

  "experience.professionalRoles": "Professional roles",

  "experience.independentProject": "Independent project track",

  "experience.technicalEnvironments": "Technical environments",

  "experience.responsibilitiesContext": "Responsibilities, systems and context.",

  "experience.responsibilities": "Responsibilities and contributions",

  "experience.systems": "Systems and concepts",

  "experience.workflowTitle": "How an IT support workflow moves.",

  "experience.workflowIntro": "Explore a sample troubleshooting sequence. It demonstrates a structured method; it is not connected to an employer's live systems.",

  "experience.infrastructureTitle": "The services behind a working network.",

  "experience.infrastructureIntro": "Select a component to see its role in a typical managed Windows and network environment.",

  "experience.selectedSystem": "Selected system",

  "experience.conceptualSystem": "Conceptual system explainer · not a live network",

  "experience.continuingWork": "Continuing the engineering work",

  "experience.sentinelCaseStudy": "Explore the SentinelLab case study",

  "experience.backHome": "Back to home",

  "experience.footer": "Experience",
  "nav.home": "Home",
  "nav.visitGithub": "Visit GitHub profile",
  "nav.visitLinkedIn": "Visit LinkedIn profile",
  "nav.contactSection": "Go to contact section",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "experience.role.nssf.title": "IT Support Technician & Compliance Officer",
  "experience.role.nssf.summary": "A role combining user-facing IT support, registration-data operations, compliance activities and exposure to enterprise infrastructure and disaster-recovery work.",
  "experience.role.pjd.title": "ICT / SAP Assistant",
  "experience.role.pjd.summary": "Enterprise application support focused on SAP workflows, user enablement, documentation and helping business teams work with integrated systems.",
  "experience.role.cmc.title": "IT Support Technician",
  "experience.role.cmc.summary": "End-user computing and business-application support in an operating business environment, helping staff access dependable hardware, software and network services.",
  "experience.role.independent.title": "Freelance & Independent Technology Projects",
  "experience.role.independent.summary": "Independent software engineering and AI-security development, including an offline-first defensive security operations prototype.",
};

const dictionaries: Partial<Record<Locale, Partial<Record<MessageKey, string>>>> = {
  "zh-CN": {
    "nav.services":"服务","nav.buildStory":"构建历程","nav.work":"作品","nav.capabilities":"专业能力","nav.experience":"工作经历","nav.impact":"成果","nav.research":"研究","nav.credentials":"资历","nav.resume":"简历",
    "nav.selectedProjects":"精选项目","nav.timeline":"经历时间线","nav.aiAutomation":"人工智能与自动化","nav.infrastructure":"基础设施","nav.enterpriseSystems":"企业系统","nav.acrossStack":"全栈技术",
    "nav.aiSoftwareCv":"人工智能与软件简历","nav.ictSupportCv":"信息通信技术支持简历","nav.downloadCv":"下载简历",
    "controls.language":"选择语言","controls.backToTop":"返回顶部","controls.goToBottom":"前往底部",
    "home.startConversation":"开始交流","home.exploreExperience":"查看工作经历","home.haveSystem":"有需要改进的系统吗？",
    "contact.yourName":"您的姓名","contact.email":"电子邮箱","contact.message":"您的留言","contact.prepare":"准备邮件","contact.mailHint":"将在您的邮件应用中打开已填写的邮件。",
    "footer.descriptor":"软件 · 系统 · 自动化"
  },
  ja: {
    "nav.services":"サービス","nav.buildStory":"制作の記録","nav.work":"制作実績","nav.capabilities":"スキル","nav.experience":"職務経験","nav.impact":"成果","nav.research":"リサーチ","nav.credentials":"資格","nav.resume":"履歴書",
    "nav.selectedProjects":"主なプロジェクト","nav.timeline":"経歴タイムライン","nav.aiAutomation":"AI・自動化","nav.infrastructure":"インフラ","nav.enterpriseSystems":"エンタープライズシステム","nav.acrossStack":"幅広い技術領域",
    "nav.aiSoftwareCv":"AI・ソフトウェア履歴書","nav.ictSupportCv":"ICTサポート履歴書","nav.downloadCv":"履歴書をダウンロード",
    "controls.language":"言語を選択","controls.backToTop":"ページ上部へ","controls.goToBottom":"ページ下部へ",
    "home.startConversation":"お問い合わせ","home.exploreExperience":"職務経験を見る","home.haveSystem":"改善したいシステムはありますか？",
    "contact.yourName":"お名前","contact.email":"メールアドレス","contact.message":"メッセージ","contact.prepare":"メッセージを準備","contact.mailHint":"メールアプリで送信内容を開きます。",
    "footer.descriptor":"ソフトウェア · システム · 自動化"
  },
  ar: {
    "nav.services":"الخدمات","nav.buildStory":"قصة البناء","nav.work":"المشاريع","nav.capabilities":"المهارات","nav.experience":"الخبرة","nav.impact":"الإنجازات","nav.research":"البحث","nav.credentials":"المؤهلات","nav.resume":"السيرة الذاتية",
    "nav.selectedProjects":"مشاريع مختارة","nav.timeline":"المسار المهني","nav.aiAutomation":"الذكاء الاصطناعي والأتمتة","nav.infrastructure":"البنية التحتية","nav.enterpriseSystems":"أنظمة المؤسسات","nav.acrossStack":"عبر التقنيات",
    "nav.aiSoftwareCv":"السيرة الذاتية للذكاء الاصطناعي والبرمجيات","nav.ictSupportCv":"السيرة الذاتية لدعم تقنية المعلومات","nav.downloadCv":"تنزيل السيرة الذاتية",
    "controls.language":"اختر اللغة","controls.backToTop":"العودة إلى الأعلى","controls.goToBottom":"الانتقال إلى الأسفل",
    "home.startConversation":"ابدأ محادثة","home.exploreExperience":"استكشف الخبرة","home.haveSystem":"هل لديك نظام يحتاج إلى تحسين؟",
    "contact.yourName":"اسمك","contact.email":"البريد الإلكتروني","contact.message":"رسالتك","contact.prepare":"إعداد الرسالة","contact.mailHint":"يفتح تطبيق البريد الإلكتروني مع رسالة جاهزة للإرسال.",
    "footer.descriptor":"البرمجيات · الأنظمة · الأتمتة"
  },
  es: {
    "nav.services":"Servicios","nav.buildStory":"Historia de construcción","nav.work":"Proyectos","nav.capabilities":"Competencias","nav.experience":"Experiencia","nav.impact":"Resultados","nav.research":"Investigación","nav.credentials":"Credenciales","nav.resume":"Currículum",
    "nav.selectedProjects":"Proyectos destacados","nav.timeline":"Trayectoria","nav.aiAutomation":"IA y automatización","nav.infrastructure":"Infraestructura","nav.enterpriseSystems":"Sistemas empresariales","nav.acrossStack":"Tecnologías integrales",
    "nav.aiSoftwareCv":"CV de IA y software","nav.ictSupportCv":"CV de soporte TIC","nav.downloadCv":"Descargar CV",
    "controls.language":"Elegir idioma","controls.backToTop":"Volver arriba","controls.goToBottom":"Ir al final",
    "home.startConversation":"Iniciar una conversación","home.exploreExperience":"Ver experiencia","home.haveSystem":"¿Hay algún sistema que quieras mejorar?",
    "contact.yourName":"Tu nombre","contact.email":"Correo electrónico","contact.message":"Tu mensaje","contact.prepare":"Preparar mensaje","contact.mailHint":"Abre tu aplicación de correo con el mensaje listo para enviar.",
    "footer.descriptor":"SOFTWARE · SISTEMAS · AUTOMATIZACIÓN"
  },
  fr: {
    "nav.services":"Services","nav.buildStory":"Parcours de création","nav.work":"Projets","nav.capabilities":"Compétences","nav.experience":"Expérience","nav.impact":"Résultats","nav.research":"Recherche","nav.credentials":"Qualifications","nav.resume":"CV",
    "nav.selectedProjects":"Projets sélectionnés","nav.timeline":"Parcours","nav.aiAutomation":"IA et automatisation","nav.infrastructure":"Infrastructure","nav.enterpriseSystems":"Systèmes d’entreprise","nav.acrossStack":"Compétences transversales",
    "nav.aiSoftwareCv":"CV IA et logiciel","nav.ictSupportCv":"CV support TIC","nav.downloadCv":"Télécharger le CV",
    "controls.language":"Choisir la langue","controls.backToTop":"Retour en haut","controls.goToBottom":"Aller en bas",
    "home.startConversation":"Entrer en contact","home.exploreExperience":"Voir l’expérience","home.haveSystem":"Un système à améliorer ?",
    "contact.yourName":"Votre nom","contact.email":"Adresse e-mail","contact.message":"Votre message","contact.prepare":"Préparer le message","contact.mailHint":"Ouvre votre application de messagerie avec le message prêt à envoyer.",
    "footer.descriptor":"LOGICIEL · SYSTÈMES · AUTOMATISATION"
  },
  pt: {
    "nav.services":"Serviços","nav.buildStory":"História da construção","nav.work":"Projetos","nav.capabilities":"Competências","nav.experience":"Experiência","nav.impact":"Resultados","nav.research":"Pesquisa","nav.credentials":"Credenciais","nav.resume":"Currículo",
    "nav.selectedProjects":"Projetos selecionados","nav.timeline":"Trajetória","nav.aiAutomation":"IA e automação","nav.infrastructure":"Infraestrutura","nav.enterpriseSystems":"Sistemas empresariais","nav.acrossStack":"Tecnologias integradas",
    "nav.aiSoftwareCv":"CV de IA e software","nav.ictSupportCv":"CV de suporte TIC","nav.downloadCv":"Baixar currículo",
    "controls.language":"Escolher idioma","controls.backToTop":"Voltar ao topo","controls.goToBottom":"Ir para o final",
    "home.startConversation":"Iniciar uma conversa","home.exploreExperience":"Ver experiência","home.haveSystem":"Tem algum sistema para melhorar?",
    "contact.yourName":"Seu nome","contact.email":"Endereço de e-mail","contact.message":"Sua mensagem","contact.prepare":"Preparar mensagem","contact.mailHint":"Abre seu aplicativo de e-mail com a mensagem pronta para enviar.",
    "footer.descriptor":"SOFTWARE · SISTEMAS · AUTOMAÇÃO"
  },
  ko: {
    "nav.services":"서비스","nav.buildStory":"제작 과정","nav.work":"작업","nav.capabilities":"역량","nav.experience":"경력","nav.impact":"성과","nav.research":"연구","nav.credentials":"자격","nav.resume":"이력서",
    "nav.selectedProjects":"주요 프로젝트","nav.timeline":"경력 타임라인","nav.aiAutomation":"AI 및 자동화","nav.infrastructure":"인프라","nav.enterpriseSystems":"엔터프라이즈 시스템","nav.acrossStack":"전체 기술 스택",
    "nav.aiSoftwareCv":"AI 및 소프트웨어 이력서","nav.ictSupportCv":"ICT 지원 이력서","nav.downloadCv":"이력서 다운로드",
    "controls.language":"언어 선택","controls.backToTop":"맨 위로","controls.goToBottom":"맨 아래로",
    "home.startConversation":"문의하기","home.exploreExperience":"경력 살펴보기","home.haveSystem":"개선하고 싶은 시스템이 있나요?",
    "contact.yourName":"이름","contact.email":"이메일 주소","contact.message":"메시지","contact.prepare":"메시지 준비","contact.mailHint":"작성된 메시지를 이메일 앱에서 엽니다.",
    "footer.descriptor":"소프트웨어 · 시스템 · 자동화"
  },
  de: {
    "nav.services":"Leistungen","nav.buildStory":"Entstehungsgeschichte","nav.work":"Projekte","nav.capabilities":"Kompetenzen","nav.experience":"Erfahrung","nav.impact":"Ergebnisse","nav.research":"Forschung","nav.credentials":"Qualifikationen","nav.resume":"Lebenslauf",
    "nav.selectedProjects":"Ausgewählte Projekte","nav.timeline":"Werdegang","nav.aiAutomation":"KI und Automatisierung","nav.infrastructure":"Infrastruktur","nav.enterpriseSystems":"Unternehmenssysteme","nav.acrossStack":"Technologieübergreifend",
    "nav.aiSoftwareCv":"Lebenslauf KI & Software","nav.ictSupportCv":"Lebenslauf ICT-Support","nav.downloadCv":"Lebenslauf herunterladen",
    "controls.language":"Sprache auswählen","controls.backToTop":"Nach oben","controls.goToBottom":"Nach unten",
    "home.startConversation":"Kontakt aufnehmen","home.exploreExperience":"Berufserfahrung ansehen","home.haveSystem":"Gibt es ein System, das verbessert werden soll?",
    "contact.yourName":"Ihr Name","contact.email":"E-Mail-Adresse","contact.message":"Ihre Nachricht","contact.prepare":"Nachricht vorbereiten","contact.mailHint":"Öffnet Ihre E-Mail-App mit der vorbereiteten Nachricht.",
    "footer.descriptor":"SOFTWARE · SYSTEME · AUTOMATISIERUNG"
  },
  hi: {
    "nav.services":"सेवाएँ","nav.buildStory":"निर्माण की कहानी","nav.work":"कार्य","nav.capabilities":"क्षमताएँ","nav.experience":"अनुभव","nav.impact":"परिणाम","nav.research":"अनुसंधान","nav.credentials":"योग्यताएँ","nav.resume":"रिज़्यूमे",
    "nav.selectedProjects":"चुनिंदा परियोजनाएँ","nav.timeline":"कार्य-यात्रा","nav.aiAutomation":"AI और स्वचालन","nav.infrastructure":"इन्फ्रास्ट्रक्चर","nav.enterpriseSystems":"एंटरप्राइज़ सिस्टम","nav.acrossStack":"तकनीकी स्टैक",
    "nav.aiSoftwareCv":"AI और सॉफ़्टवेयर CV","nav.ictSupportCv":"ICT सपोर्ट CV","nav.downloadCv":"CV डाउनलोड करें",
    "controls.language":"भाषा चुनें","controls.backToTop":"ऊपर जाएँ","controls.goToBottom":"नीचे जाएँ",
    "home.startConversation":"बातचीत शुरू करें","home.exploreExperience":"अनुभव देखें","home.haveSystem":"क्या कोई सिस्टम है जिसे बेहतर बनाया जा सकता है?",
    "contact.yourName":"आपका नाम","contact.email":"ईमेल पता","contact.message":"आपका संदेश","contact.prepare":"संदेश तैयार करें","contact.mailHint":"तैयार संदेश आपके ईमेल ऐप में खुलेगा।",
    "footer.descriptor":"सॉफ्टवेयर · सिस्टम · ऑटोमेशन"
  },
  it: {
    "nav.services":"Servizi","nav.buildStory":"Storia del progetto","nav.work":"Progetti","nav.capabilities":"Competenze","nav.experience":"Esperienza","nav.impact":"Risultati","nav.research":"Ricerca","nav.credentials":"Credenziali","nav.resume":"Curriculum",
    "nav.selectedProjects":"Progetti selezionati","nav.timeline":"Percorso","nav.aiAutomation":"IA e automazione","nav.infrastructure":"Infrastruttura","nav.enterpriseSystems":"Sistemi aziendali","nav.acrossStack":"Competenze trasversali",
    "nav.aiSoftwareCv":"CV IA e software","nav.ictSupportCv":"CV supporto ICT","nav.downloadCv":"Scarica CV",
    "controls.language":"Scegli la lingua","controls.backToTop":"Torna all’inizio","controls.goToBottom":"Vai in fondo",
    "home.startConversation":"Inizia una conversazione","home.exploreExperience":"Esplora l’esperienza","home.haveSystem":"C’è un sistema da migliorare?",
    "contact.yourName":"Il tuo nome","contact.email":"Indirizzo e-mail","contact.message":"Il tuo messaggio","contact.prepare":"Prepara il messaggio","contact.mailHint":"Apre l’app di posta con il messaggio pronto per l’invio.",
    "footer.descriptor":"SOFTWARE · SISTEMI · AUTOMAZIONE"
  }
};

const extendedTranslations: Partial<Record<Locale, Partial<Record<MessageKey, string>>>> = {
  ar: {



    "home.tagline":"أحوّل التحديات التشغيلية المعقدة إلى برمجيات موثوقة وأتمتة ذكية وأنظمة مرنة، مع التركيز على الأشخاص الذين يعتمدون عليها.",
    "section.projects":"مشاريع صُممت لحل مشكلات واقعية","section.capabilities":"قدرات في تطوير البرمجيات والأنظمة المحيطة بها","section.impact":"الأدلة أهم من الأوصاف","section.timeline":"مسار مهني يجمع بين الدعم والأنظمة والبرمجيات","section.stack":"تزداد قيمة التقنية عندما تربط بين العناصر","section.experience":"خبرة تشمل الأشخاص والمنصات والبنية التحتية","section.foundation":"التعلّم والمؤهلات والاتجاه المهني","section.beyondCode":"مطور عملي وفضولي","section.research":"بحث يستند إلى مصادر أولية",
  
    "error.notFoundTitle": "الصفحة غير موجودة.",
    "error.notFoundDescription": "ربما تم نقل هذه الصفحة أو أن العنوان غير صحيح. عُد إلى ملف الأعمال لمواصلة التصفح.",
    "error.backToPortfolio": "العودة إلى ملف الأعمال",
    "experience.back": "العودة إلى ملف الأعمال",
    "experience.contact": "اتصل بي",
    "experience.eyebrow": "المسار المهني / الخبرة / 2021—2026",
    "experience.title": "العمل وراء الأنظمة.",
    "experience.intro": "نظرة أقرب إلى خبرتي في دعم تقنية المعلومات المؤسسية وعمليات التسجيل وتطبيقات الأعمال والبنية التحتية وتطوير البرمجيات المستقل.",
    "experience.professionalRoles": "الأدوار المهنية",
    "experience.independentProject": "مشروع مستقل",
    "experience.technicalEnvironments": "البيئات التقنية",
    "experience.responsibilitiesContext": "المسؤوليات والأنظمة والسياق.",
    "experience.responsibilities": "المسؤوليات والمساهمات",
    "experience.systems": "الأنظمة والمفاهيم",
    "experience.workflowTitle": "مسار عمل دعم تقنية المعلومات",
    "experience.workflowIntro": "استكشف تسلسلًا نموذجيًا لاستكشاف الأخطاء وإصلاحها. يوضح هذا منهجية منظمة، ولا يتصل بأنظمة جهة عمل مباشرة.",
    "experience.infrastructureTitle": "الخدمات التي تدعم شبكة عاملة.",
    "experience.infrastructureIntro": "اختر مكوّنًا لمعرفة دوره في بيئة Windows والشبكات المُدارة.",
    "experience.selectedSystem": "النظام المحدد",
    "experience.conceptualSystem": "شرح توضيحي للنظام · ليس شبكة مباشرة",
    "experience.continuingWork": "العمل الهندسي المستمر",
    "experience.sentinelCaseStudy": "استكشف دراسة حالة SentinelLab",
    "experience.backHome": "العودة إلى الصفحة الرئيسية",
    "experience.footer": "الخبرة",
    "nav.home": "الرئيسية",
    "nav.visitGithub": "زيارة ملف GitHub",
    "nav.visitLinkedIn": "زيارة ملف LinkedIn",
    "nav.contactSection": "الانتقال إلى قسم التواصل",
    "nav.openMenu": "فتح القائمة",
    "nav.closeMenu": "إغلاق القائمة",
    "experience.role.nssf.title": "فني دعم تقنية المعلومات ومسؤول الامتثال",
    "experience.role.nssf.summary": "دور يجمع بين دعم المستخدمين وعمليات بيانات التسجيل وأنشطة الامتثال والتعرّف على البنية التحتية للمؤسسات وأعمال التعافي من الكوارث.",
    "experience.role.pjd.title": "مساعد تقنية المعلومات / SAP",
    "experience.role.pjd.summary": "دعم تطبيقات المؤسسات مع التركيز على إجراءات SAP وتمكين المستخدمين والتوثيق ومساعدة فرق الأعمال على استخدام الأنظمة المتكاملة.",
    "experience.role.cmc.title": "فني دعم تقنية المعلومات",
    "experience.role.cmc.summary": "دعم أجهزة المستخدمين وتطبيقات الأعمال في بيئة تشغيلية، لمساعدة الموظفين على الوصول إلى أجهزة وبرامج وخدمات شبكة موثوقة.",
    "experience.role.independent.title": "مشاريع تقنية مستقلة وعمل حر",
    "experience.role.independent.summary": "تطوير برمجيات مستقل وتطوير في أمن الذكاء الاصطناعي، بما في ذلك نموذج أولي لعمليات الأمن الدفاعي يعمل دون اتصال بالإنترنت.",
  },
  "zh-CN": {



    "home.tagline":"我将复杂的运营挑战转化为可靠的软件、智能自动化和稳健系统，并始终关注依赖这些系统的人。",
    "section.projects":"为解决真实问题而打造的项目","section.capabilities":"面向软件及其周边系统的能力","section.impact":"用成果说话","section.timeline":"从技术支持、系统到软件的职业路径","section.stack":"技术的价值在于连接","section.experience":"跨越人员、平台与基础设施的经验","section.foundation":"学习、资历与发展方向","section.beyondCode":"务实而充满好奇的创造者","section.research":"以一手资料为依据的研究",
  
    "error.notFoundTitle": "未找到页面。",
    "error.notFoundDescription": "此页面可能已移动，或网址不正确。请返回作品集继续浏览。",
    "error.backToPortfolio": "返回作品集",
    "experience.back": "返回作品集",
    "experience.contact": "联系我",
    "experience.eyebrow": "职业 / 经历 / 2021—2026",
    "experience.title": "系统背后的工作。",
    "experience.intro": "深入了解我在企业 IT 支持、注册运营、业务应用、基础设施和独立软件开发方面的经验。",
    "experience.professionalRoles": "专业职位",
    "experience.independentProject": "独立项目",
    "experience.technicalEnvironments": "技术环境",
    "experience.responsibilitiesContext": "职责、系统与背景。",
    "experience.responsibilities": "职责与贡献",
    "experience.systems": "系统与概念",
    "experience.workflowTitle": "IT 支持工作流程",
    "experience.workflowIntro": "查看一个示例故障排查流程。它展示的是结构化方法，并未连接雇主的实时系统。",
    "experience.infrastructureTitle": "支撑网络运行的服务。",
    "experience.infrastructureIntro": "选择一个组件，了解它在典型的受管 Windows 和网络环境中的作用。",
    "experience.selectedSystem": "所选系统",
    "experience.conceptualSystem": "概念性系统说明 · 非实时网络",
    "experience.continuingWork": "持续进行的工程工作",
    "experience.sentinelCaseStudy": "查看 SentinelLab 案例研究",
    "experience.backHome": "返回首页",
    "experience.footer": "工作经历",
    "nav.home": "首页",
    "nav.visitGithub": "访问 GitHub 个人资料",
    "nav.visitLinkedIn": "访问 LinkedIn 个人资料",
    "nav.contactSection": "前往联系部分",
    "nav.openMenu": "打开菜单",
    "nav.closeMenu": "关闭菜单",
    "experience.role.nssf.title": "IT 支持技术员与合规专员",
    "experience.role.nssf.summary": "该职位结合了面向用户的 IT 支持、注册数据运营、合规工作，以及对企业基础设施和灾难恢复工作的接触。",
    "experience.role.pjd.title": "ICT / SAP 助理",
    "experience.role.pjd.summary": "企业应用支持工作，重点包括 SAP 流程、用户赋能、文档编写，以及帮助业务团队使用集成系统。",
    "experience.role.cmc.title": "IT 支持技术员",
    "experience.role.cmc.summary": "在实际业务环境中提供终端用户计算和业务应用支持，帮助员工稳定使用硬件、软件和网络服务。",
    "experience.role.independent.title": "自由职业与独立技术项目",
    "experience.role.independent.summary": "独立软件工程与 AI 安全开发，包括一个离线优先的防御性安全运营原型。",
  },
  ja: {



    "home.tagline":"複雑な業務課題を、信頼できるソフトウェア、インテリジェントな自動化、そして利用する人々を中心に考えた堅牢なシステムへと変えていきます。",
    "section.projects":"実際の課題を解決するためのプロジェクト","section.capabilities":"ソフトウェアと周辺システムを支えるスキル","section.impact":"形容詞ではなく成果で示す","section.timeline":"サポート、システム、ソフトウェアを横断する歩み","section.stack":"技術はつながることで価値を生む","section.experience":"人・プラットフォーム・インフラにまたがる経験","section.foundation":"学習、資格、これからの方向性","section.beyondCode":"実践的で好奇心旺盛な開発者","section.research":"一次情報に基づくリサーチ",
  
    "error.notFoundTitle": "ページが見つかりません。",
    "error.notFoundDescription": "ページが移動したか、アドレスが正しくない可能性があります。ポートフォリオに戻って引き続きご覧ください。",
    "error.backToPortfolio": "ポートフォリオに戻る",
    "experience.back": "ポートフォリオに戻る",
    "experience.contact": "お問い合わせ",
    "experience.eyebrow": "キャリア / 職務経験 / 2021—2026",
    "experience.title": "システムを支える仕事。",
    "experience.intro": "企業向けITサポート、登録業務、業務アプリケーション、インフラ、独立したソフトウェア開発に関する経験を紹介します。",
    "experience.professionalRoles": "職務経験",
    "experience.independentProject": "独立プロジェクト",
    "experience.technicalEnvironments": "技術環境",
    "experience.responsibilitiesContext": "担当業務、システム、背景。",
    "experience.responsibilities": "担当業務と貢献",
    "experience.systems": "システムと概念",
    "experience.workflowTitle": "ITサポートのワークフロー",
    "experience.workflowIntro": "トラブルシューティングの手順例を紹介します。構造化された方法を示すもので、勤務先の実システムには接続されていません。",
    "experience.infrastructureTitle": "ネットワークを支えるサービス。",
    "experience.infrastructureIntro": "コンポーネントを選択すると、一般的なWindows管理・ネットワーク環境での役割を確認できます。",
    "experience.selectedSystem": "選択中のシステム",
    "experience.conceptualSystem": "概念的なシステム解説 · 実ネットワークではありません",
    "experience.continuingWork": "エンジニアリングの継続的な取り組み",
    "experience.sentinelCaseStudy": "SentinelLabのケーススタディを見る",
    "experience.backHome": "ホームに戻る",
    "experience.footer": "職務経験",
    "nav.home": "ホーム",
    "nav.visitGithub": "GitHubプロフィールを見る",
    "nav.visitLinkedIn": "LinkedInプロフィールを見る",
    "nav.contactSection": "お問い合わせセクションへ移動",
    "nav.openMenu": "メニューを開く",
    "nav.closeMenu": "メニューを閉じる",
    "experience.role.nssf.title": "ITサポート技術者・コンプライアンス担当",
    "experience.role.nssf.summary": "ユーザー向けITサポート、登録データ業務、コンプライアンス活動に加え、企業インフラや災害復旧業務に触れる役割です。",
    "experience.role.pjd.title": "ICT / SAPアシスタント",
    "experience.role.pjd.summary": "SAPのワークフロー、ユーザー支援、ドキュメント作成、業務チームによる統合システムの活用を支援する企業アプリケーションサポートです。",
    "experience.role.cmc.title": "ITサポート技術者",
    "experience.role.cmc.summary": "業務環境でエンドユーザー向けコンピューティングと業務アプリケーションを支援し、信頼できるハードウェア、ソフトウェア、ネットワークサービスへのアクセスを支えます。",
    "experience.role.independent.title": "フリーランス・独立した技術プロジェクト",
    "experience.role.independent.summary": "オフライン優先の防御的セキュリティ運用プロトタイプを含む、独立したソフトウェアエンジニアリングとAIセキュリティ開発です。",
  },
  es: {



    "home.tagline":"Convierto desafíos operativos complejos en software fiable, automatización inteligente y sistemas resilientes, centrados en las personas que dependen de ellos.",
    "section.projects":"Proyectos creados para resolver problemas reales","section.capabilities":"Capacidades para el software y los sistemas que lo rodean","section.impact":"Resultados por encima de los adjetivos","section.timeline":"Un recorrido entre soporte, sistemas y software","section.stack":"La tecnología aporta valor cuando conecta","section.experience":"Experiencia con personas, plataformas e infraestructura","section.foundation":"Aprendizaje, credenciales y dirección","section.beyondCode":"Un creador práctico y curioso","section.research":"Investigación basada en fuentes primarias",
  
    "error.notFoundTitle": "Página no encontrada.",
    "error.notFoundDescription": "Es posible que esta página se haya movido o que la dirección sea incorrecta. Vuelve al portafolio para seguir explorando.",
    "error.backToPortfolio": "Volver al portafolio",
    "experience.back": "Volver al portafolio",
    "experience.contact": "Contacto",
    "experience.eyebrow": "CARRERA / EXPERIENCIA / 2021—2026",
    "experience.title": "El trabajo que sostiene los sistemas.",
    "experience.intro": "Un recorrido más detallado por mi experiencia en soporte de TI empresarial, operaciones de registro, aplicaciones de negocio, infraestructura y desarrollo de software independiente.",
    "experience.professionalRoles": "Puestos profesionales",
    "experience.independentProject": "Proyecto independiente",
    "experience.technicalEnvironments": "Entornos técnicos",
    "experience.responsibilitiesContext": "Responsabilidades, sistemas y contexto.",
    "experience.responsibilities": "Responsabilidades y contribuciones",
    "experience.systems": "Sistemas y conceptos",
    "experience.workflowTitle": "Cómo funciona un flujo de soporte de TI",
    "experience.workflowIntro": "Explora una secuencia de diagnóstico de ejemplo. Muestra un método estructurado; no está conectada a los sistemas reales de ningún empleador.",
    "experience.infrastructureTitle": "Los servicios que mantienen una red en funcionamiento.",
    "experience.infrastructureIntro": "Selecciona un componente para conocer su función en un entorno típico de Windows y redes administradas.",
    "experience.selectedSystem": "Sistema seleccionado",
    "experience.conceptualSystem": "Explicación conceptual del sistema · no es una red activa",
    "experience.continuingWork": "Trabajo de ingeniería en curso",
    "experience.sentinelCaseStudy": "Explorar el caso de estudio de SentinelLab",
    "experience.backHome": "Volver al inicio",
    "experience.footer": "Experiencia",
    "nav.home": "Inicio",
    "nav.visitGithub": "Visitar el perfil de GitHub",
    "nav.visitLinkedIn": "Visitar el perfil de LinkedIn",
    "nav.contactSection": "Ir a la sección de contacto",
    "nav.openMenu": "Abrir menú",
    "nav.closeMenu": "Cerrar menú",
    "experience.role.nssf.title": "Técnico de soporte informático y responsable de cumplimiento",
    "experience.role.nssf.summary": "Un puesto que combina soporte de TI a usuarios, operaciones de datos de registro, actividades de cumplimiento y exposición a infraestructura empresarial y recuperación ante desastres.",
    "experience.role.pjd.title": "Asistente de TIC / SAP",
    "experience.role.pjd.summary": "Soporte de aplicaciones empresariales centrado en flujos de trabajo SAP, capacitación de usuarios, documentación y apoyo a los equipos para trabajar con sistemas integrados.",
    "experience.role.cmc.title": "Técnico de soporte informático",
    "experience.role.cmc.summary": "Soporte de equipos de usuario y aplicaciones empresariales en un entorno operativo, ayudando al personal a acceder a hardware, software y servicios de red fiables.",
    "experience.role.independent.title": "Proyectos tecnológicos independientes y trabajo autónomo",
    "experience.role.independent.summary": "Desarrollo de software independiente y de seguridad de IA, incluido un prototipo de operaciones de seguridad defensiva diseñado para funcionar sin conexión.",
  },
  fr: {



    "home.tagline":"Je transforme des défis opérationnels complexes en logiciels fiables, automatisations intelligentes et systèmes résilients, conçus autour des personnes qui en dépendent.",
    "section.projects":"Des projets conçus pour résoudre de vrais problèmes","section.capabilities":"Des compétences au service du logiciel et des systèmes associés","section.impact":"Des résultats plutôt que des adjectifs","section.timeline":"Un parcours entre support, systèmes et logiciel","section.stack":"La technologie est utile lorsqu’elle relie","section.experience":"Une expérience au croisement des personnes, plateformes et infrastructures","section.foundation":"Apprentissage, qualifications et orientation","section.beyondCode":"Un créateur pragmatique et curieux","section.research":"Une recherche fondée sur des sources primaires",
  
    "error.notFoundTitle": "Page introuvable.",
    "error.notFoundDescription": "Cette page a peut-être été déplacée ou l’adresse est incorrecte. Retournez au portfolio pour continuer votre visite.",
    "error.backToPortfolio": "Retour au portfolio",
    "experience.back": "Retour au portfolio",
    "experience.contact": "Contact",
    "experience.eyebrow": "PARCOURS / EXPÉRIENCE / 2021—2026",
    "experience.title": "Le travail derrière les systèmes.",
    "experience.intro": "Un aperçu détaillé de mon expérience en support informatique d’entreprise, opérations d’enregistrement, applications métier, infrastructure et développement logiciel indépendant.",
    "experience.professionalRoles": "Postes professionnels",
    "experience.independentProject": "Projet indépendant",
    "experience.technicalEnvironments": "Environnements techniques",
    "experience.responsibilitiesContext": "Responsabilités, systèmes et contexte.",
    "experience.responsibilities": "Responsabilités et contributions",
    "experience.systems": "Systèmes et concepts",
    "experience.workflowTitle": "Déroulement d’un processus de support informatique",
    "experience.workflowIntro": "Découvrez un exemple de séquence de dépannage. Il illustre une méthode structurée et n’est pas connecté aux systèmes réels d’un employeur.",
    "experience.infrastructureTitle": "Les services qui font fonctionner un réseau.",
    "experience.infrastructureIntro": "Sélectionnez un composant pour découvrir son rôle dans un environnement Windows et réseau administré classique.",
    "experience.selectedSystem": "Système sélectionné",
    "experience.conceptualSystem": "Présentation conceptuelle du système · réseau non connecté",
    "experience.continuingWork": "Poursuite du travail d’ingénierie",
    "experience.sentinelCaseStudy": "Voir l’étude de cas SentinelLab",
    "experience.backHome": "Retour à l’accueil",
    "experience.footer": "Expérience",
    "nav.home": "Accueil",
    "nav.visitGithub": "Voir le profil GitHub",
    "nav.visitLinkedIn": "Voir le profil LinkedIn",
    "nav.contactSection": "Accéder à la section contact",
    "nav.openMenu": "Ouvrir le menu",
    "nav.closeMenu": "Fermer le menu",
    "experience.role.nssf.title": "Technicien support informatique et chargé de conformité",
    "experience.role.nssf.summary": "Un poste associant le support informatique aux utilisateurs, les opérations sur les données d’inscription, les activités de conformité et une exposition aux infrastructures d’entreprise et à la reprise après sinistre.",
    "experience.role.pjd.title": "Assistant TIC / SAP",
    "experience.role.pjd.summary": "Support applicatif d’entreprise axé sur les processus SAP, l’accompagnement des utilisateurs, la documentation et l’aide aux équipes métier dans l’utilisation de systèmes intégrés.",
    "experience.role.cmc.title": "Technicien support informatique",
    "experience.role.cmc.summary": "Support des postes utilisateurs et des applications métier dans un environnement opérationnel, afin d’aider le personnel à accéder à du matériel, des logiciels et des services réseau fiables.",
    "experience.role.independent.title": "Projets technologiques indépendants et missions freelance",
    "experience.role.independent.summary": "Développement logiciel indépendant et travaux en sécurité de l’IA, notamment un prototype d’opérations de sécurité défensive conçu pour fonctionner hors ligne.",
  },
  pt: {



    "home.tagline":"Transformo desafios operacionais complexos em software confiável, automação inteligente e sistemas resilientes, pensados para as pessoas que dependem deles.",
    "section.projects":"Projetos criados para resolver problemas reais","section.capabilities":"Competências para software e os sistemas ao seu redor","section.impact":"Resultados acima de adjetivos","section.timeline":"Uma trajetória entre suporte, sistemas e software","section.stack":"A tecnologia é útil quando conecta","section.experience":"Experiência com pessoas, plataformas e infraestrutura","section.foundation":"Aprendizagem, credenciais e direção","section.beyondCode":"Um criador prático e curioso","section.research":"Pesquisa fundamentada em fontes primárias",
  
    "error.notFoundTitle": "Página não encontrada.",
    "error.notFoundDescription": "Esta página pode ter sido movida ou o endereço pode estar incorreto. Volte ao portfólio para continuar explorando.",
    "error.backToPortfolio": "Voltar ao portfólio",
    "experience.back": "Voltar ao portfólio",
    "experience.contact": "Contato",
    "experience.eyebrow": "CARREIRA / EXPERIÊNCIA / 2021—2026",
    "experience.title": "O trabalho por trás dos sistemas.",
    "experience.intro": "Uma visão mais detalhada da minha experiência em suporte de TI empresarial, operações de cadastro, aplicações de negócios, infraestrutura e desenvolvimento independente de software.",
    "experience.professionalRoles": "Cargos profissionais",
    "experience.independentProject": "Projeto independente",
    "experience.technicalEnvironments": "Ambientes técnicos",
    "experience.responsibilitiesContext": "Responsabilidades, sistemas e contexto.",
    "experience.responsibilities": "Responsabilidades e contribuições",
    "experience.systems": "Sistemas e conceitos",
    "experience.workflowTitle": "Como funciona um fluxo de suporte de TI",
    "experience.workflowIntro": "Explore uma sequência de solução de problemas. Ela demonstra um método estruturado e não está conectada aos sistemas reais de um empregador.",
    "experience.infrastructureTitle": "Os serviços por trás de uma rede funcional.",
    "experience.infrastructureIntro": "Selecione um componente para ver sua função em um ambiente típico de Windows e rede gerenciada.",
    "experience.selectedSystem": "Sistema selecionado",
    "experience.conceptualSystem": "Explicação conceitual do sistema · não é uma rede ativa",
    "experience.continuingWork": "Continuidade do trabalho de engenharia",
    "experience.sentinelCaseStudy": "Explorar o estudo de caso do SentinelLab",
    "experience.backHome": "Voltar ao início",
    "experience.footer": "Experiência",
    "nav.home": "Início",
    "nav.visitGithub": "Visitar perfil do GitHub",
    "nav.visitLinkedIn": "Visitar perfil do LinkedIn",
    "nav.contactSection": "Ir para a seção de contato",
    "nav.openMenu": "Abrir menu",
    "nav.closeMenu": "Fechar menu",
    "experience.role.nssf.title": "Técnico de Suporte de TI e Responsável por Conformidade",
    "experience.role.nssf.summary": "Uma função que combina suporte de TI aos usuários, operações de dados de cadastro, atividades de conformidade e contato com infraestrutura empresarial e recuperação de desastres.",
    "experience.role.pjd.title": "Assistente de TIC / SAP",
    "experience.role.pjd.summary": "Suporte a aplicações empresariais com foco em fluxos SAP, capacitação de usuários, documentação e apoio às equipes de negócio no uso de sistemas integrados.",
    "experience.role.cmc.title": "Técnico de Suporte de TI",
    "experience.role.cmc.summary": "Suporte a computadores de usuários e aplicações empresariais em um ambiente operacional, ajudando a equipe a acessar hardware, software e serviços de rede confiáveis.",
    "experience.role.independent.title": "Projetos Tecnológicos Independentes e Freelance",
    "experience.role.independent.summary": "Engenharia de software independente e desenvolvimento em segurança de IA, incluindo um protótipo de operações de segurança defensiva com prioridade para uso offline.",
  },
  ko: {



    "home.tagline":"복잡한 운영 과제를 신뢰할 수 있는 소프트웨어, 지능형 자동화, 그리고 이를 사용하는 사람을 중심으로 설계한 탄탄한 시스템으로 전환합니다.",
    "section.projects":"실제 문제 해결을 위해 만든 프로젝트","section.capabilities":"소프트웨어와 주변 시스템을 위한 역량","section.impact":"수식어보다 성과로 증명","section.timeline":"지원, 시스템, 소프트웨어를 잇는 여정","section.stack":"기술은 연결될 때 가치가 있습니다","section.experience":"사람, 플랫폼, 인프라 전반의 경험","section.foundation":"학습, 자격, 성장 방향","section.beyondCode":"실용적이고 호기심 많은 빌더","section.research":"1차 자료에 기반한 리서치",
  
    "error.notFoundTitle": "페이지를 찾을 수 없습니다.",
    "error.notFoundDescription": "페이지가 이동했거나 주소가 잘못되었을 수 있습니다. 포트폴리오로 돌아가 계속 둘러보세요.",
    "error.backToPortfolio": "포트폴리오로 돌아가기",
    "experience.back": "포트폴리오로 돌아가기",
    "experience.contact": "문의",
    "experience.eyebrow": "경력 / 경험 / 2021—2026",
    "experience.title": "시스템을 움직이는 실제 업무.",
    "experience.intro": "기업 IT 지원, 등록 운영, 비즈니스 애플리케이션, 인프라 및 독립 소프트웨어 개발 경험을 자세히 살펴봅니다.",
    "experience.professionalRoles": "전문 경력",
    "experience.independentProject": "독립 프로젝트",
    "experience.technicalEnvironments": "기술 환경",
    "experience.responsibilitiesContext": "책임, 시스템 및 업무 맥락.",
    "experience.responsibilities": "책임 및 기여",
    "experience.systems": "시스템 및 개념",
    "experience.workflowTitle": "IT 지원 워크플로 살펴보기",
    "experience.workflowIntro": "예시 문제 해결 절차를 확인하세요. 체계적인 방법을 보여주는 예시이며 실제 고용주의 시스템에 연결되어 있지 않습니다.",
    "experience.infrastructureTitle": "네트워크를 작동시키는 서비스.",
    "experience.infrastructureIntro": "구성 요소를 선택하면 일반적인 관리형 Windows 및 네트워크 환경에서의 역할을 볼 수 있습니다.",
    "experience.selectedSystem": "선택한 시스템",
    "experience.conceptualSystem": "개념 설명 · 실제 네트워크 아님",
    "experience.continuingWork": "지속적인 엔지니어링 작업",
    "experience.sentinelCaseStudy": "SentinelLab 사례 연구 보기",
    "experience.backHome": "홈으로 돌아가기",
    "experience.footer": "경력",
    "nav.home": "홈",
    "nav.visitGithub": "GitHub 프로필 방문",
    "nav.visitLinkedIn": "LinkedIn 프로필 방문",
    "nav.contactSection": "연락처 섹션으로 이동",
    "nav.openMenu": "메뉴 열기",
    "nav.closeMenu": "메뉴 닫기",
    "experience.role.nssf.title": "IT 지원 기술자 및 규정 준수 담당자",
    "experience.role.nssf.summary": "사용자 대상 IT 지원, 등록 데이터 운영, 규정 준수 활동과 기업 인프라 및 재해 복구 업무에 대한 경험을 결합한 역할입니다.",
    "experience.role.pjd.title": "ICT / SAP 보조 담당자",
    "experience.role.pjd.summary": "SAP 워크플로, 사용자 지원, 문서화 및 비즈니스 팀의 통합 시스템 활용을 돕는 엔터프라이즈 애플리케이션 지원 업무입니다.",
    "experience.role.cmc.title": "IT 지원 기술자",
    "experience.role.cmc.summary": "실제 업무 환경에서 최종 사용자 컴퓨팅과 비즈니스 애플리케이션을 지원하며 직원들이 안정적인 하드웨어, 소프트웨어 및 네트워크 서비스를 이용하도록 돕습니다.",
    "experience.role.independent.title": "프리랜서 및 독립 기술 프로젝트",
    "experience.role.independent.summary": "오프라인 우선 방어 보안 운영 프로토타입을 포함한 독립 소프트웨어 엔지니어링 및 AI 보안 개발입니다.",
  },
  de: {



    "home.tagline":"Ich verwandle komplexe betriebliche Herausforderungen in zuverlässige Software, intelligente Automatisierung und robuste Systeme – ausgerichtet auf die Menschen, die darauf angewiesen sind.",
    "section.projects":"Projekte zur Lösung realer Probleme","section.capabilities":"Kompetenzen für Software und die Systeme dahinter","section.impact":"Belege statt bloßer Schlagwörter","section.timeline":"Ein Weg durch Support, Systeme und Software","section.stack":"Technologie ist wertvoll, wenn sie verbindet","section.experience":"Erfahrung mit Menschen, Plattformen und Infrastruktur","section.foundation":"Lernen, Qualifikationen und Ausrichtung","section.beyondCode":"Ein praxisorientierter, neugieriger Entwickler","section.research":"Forschung auf Basis von Primärquellen",
  
    "error.notFoundTitle": "Seite nicht gefunden.",
    "error.notFoundDescription": "Diese Seite wurde möglicherweise verschoben oder die Adresse ist falsch. Kehren Sie zum Portfolio zurück und entdecken Sie weitere Inhalte.",
    "error.backToPortfolio": "Zurück zum Portfolio",
    "experience.back": "Zurück zum Portfolio",
    "experience.contact": "Kontakt",
    "experience.eyebrow": "BERUFSWEG / ERFAHRUNG / 2021—2026",
    "experience.title": "Die Arbeit hinter den Systemen.",
    "experience.intro": "Ein genauerer Einblick in meine Erfahrung mit IT-Support in Unternehmen, Registrierungsabläufen, Geschäftsanwendungen, Infrastruktur und unabhängiger Softwareentwicklung.",
    "experience.professionalRoles": "Berufliche Positionen",
    "experience.independentProject": "Unabhängiges Projekt",
    "experience.technicalEnvironments": "Technische Umgebungen",
    "experience.responsibilitiesContext": "Aufgaben, Systeme und Kontext.",
    "experience.responsibilities": "Aufgaben und Beiträge",
    "experience.systems": "Systeme und Konzepte",
    "experience.workflowTitle": "Ablauf eines IT-Supportprozesses",
    "experience.workflowIntro": "Entdecken Sie eine beispielhafte Fehlerbehebungssequenz. Sie zeigt eine strukturierte Methode und ist nicht mit den Live-Systemen eines Arbeitgebers verbunden.",
    "experience.infrastructureTitle": "Die Dienste hinter einem funktionierenden Netzwerk.",
    "experience.infrastructureIntro": "Wählen Sie eine Komponente aus, um ihre Aufgabe in einer typischen verwalteten Windows- und Netzwerkumgebung kennenzulernen.",
    "experience.selectedSystem": "Ausgewähltes System",
    "experience.conceptualSystem": "Konzeptionelle Systemerklärung · kein Live-Netzwerk",
    "experience.continuingWork": "Laufende Entwicklungsarbeit",
    "experience.sentinelCaseStudy": "SentinelLab-Fallstudie ansehen",
    "experience.backHome": "Zurück zur Startseite",
    "experience.footer": "Erfahrung",
    "nav.home": "Startseite",
    "nav.visitGithub": "GitHub-Profil besuchen",
    "nav.visitLinkedIn": "LinkedIn-Profil besuchen",
    "nav.contactSection": "Zum Kontaktbereich",
    "nav.openMenu": "Menü öffnen",
    "nav.closeMenu": "Menü schließen",
    "experience.role.nssf.title": "IT-Supporttechniker und Compliance-Beauftragter",
    "experience.role.nssf.summary": "Eine Tätigkeit, die IT-Support für Anwender, Registrierungsdatenprozesse und Compliance-Aufgaben verbindet und Einblicke in Unternehmensinfrastruktur und Notfallwiederherstellung bietet.",
    "experience.role.pjd.title": "ICT- / SAP-Assistent",
    "experience.role.pjd.summary": "Support für Unternehmensanwendungen mit Schwerpunkt auf SAP-Workflows, Benutzerunterstützung, Dokumentation und der Begleitung von Geschäftsteams bei integrierten Systemen.",
    "experience.role.cmc.title": "IT-Supporttechniker",
    "experience.role.cmc.summary": "Support für Endgeräte und Geschäftsanwendungen in einem laufenden Geschäftsumfeld, damit Mitarbeitende zuverlässig auf Hardware, Software und Netzwerkdienste zugreifen können.",
    "experience.role.independent.title": "Freiberufliche und unabhängige Technologieprojekte",
    "experience.role.independent.summary": "Unabhängige Softwareentwicklung und KI-Sicherheitsarbeit, einschließlich eines Offline-first-Prototyps für defensive Security Operations.",
  },
  hi: {



    "home.tagline":"मैं जटिल संचालन संबंधी चुनौतियों को भरोसेमंद सॉफ़्टवेयर, बुद्धिमान ऑटोमेशन और उन लोगों को ध्यान में रखकर बनाए गए मजबूत सिस्टम में बदलता हूँ जो उन पर निर्भर हैं।",
    "section.projects":"वास्तविक समस्याएँ हल करने के लिए बनाए गए प्रोजेक्ट","section.capabilities":"सॉफ़्टवेयर और उससे जुड़े सिस्टम की क्षमताएँ","section.impact":"विशेषण नहीं, ठोस परिणाम","section.timeline":"सपोर्ट, सिस्टम और सॉफ़्टवेयर की यात्रा","section.stack":"तकनीक तब उपयोगी है जब वह जोड़ती है","section.experience":"लोगों, प्लेटफ़ॉर्म और इन्फ्रास्ट्रक्चर का अनुभव","section.foundation":"सीखना, योग्यताएँ और दिशा","section.beyondCode":"व्यावहारिक और जिज्ञासु निर्माता","section.research":"प्राथमिक स्रोतों पर आधारित शोध",
  
    "error.notFoundTitle": "पेज नहीं मिला।",
    "error.notFoundDescription": "हो सकता है यह पेज स्थानांतरित हो गया हो या पता गलत हो। पोर्टफोलियो पर लौटें और आगे देखें।",
    "error.backToPortfolio": "पोर्टफोलियो पर वापस जाएँ",
    "experience.back": "पोर्टफोलियो पर वापस जाएँ",
    "experience.contact": "संपर्क करें",
    "experience.eyebrow": "करियर / अनुभव / 2021—2026",
    "experience.title": "सिस्टम के पीछे का काम।",
    "experience.intro": "एंटरप्राइज़ IT सहायता, पंजीकरण संचालन, व्यावसायिक एप्लिकेशन, इन्फ्रास्ट्रक्चर और स्वतंत्र सॉफ़्टवेयर विकास में मेरे अनुभव का विस्तृत परिचय।",
    "experience.professionalRoles": "पेशेवर भूमिकाएँ",
    "experience.independentProject": "स्वतंत्र परियोजना",
    "experience.technicalEnvironments": "तकनीकी वातावरण",
    "experience.responsibilitiesContext": "ज़िम्मेदारियाँ, सिस्टम और संदर्भ।",
    "experience.responsibilities": "ज़िम्मेदारियाँ और योगदान",
    "experience.systems": "सिस्टम और अवधारणाएँ",
    "experience.workflowTitle": "IT सहायता कार्यप्रवाह कैसे चलता है",
    "experience.workflowIntro": "समस्या-समाधान के एक उदाहरण क्रम को देखें। यह एक व्यवस्थित तरीका दिखाता है; यह किसी नियोक्ता के लाइव सिस्टम से जुड़ा नहीं है।",
    "experience.infrastructureTitle": "कार्यशील नेटवर्क के पीछे की सेवाएँ।",
    "experience.infrastructureIntro": "किसी घटक को चुनें और सामान्य प्रबंधित Windows तथा नेटवर्क वातावरण में उसकी भूमिका जानें।",
    "experience.selectedSystem": "चयनित सिस्टम",
    "experience.conceptualSystem": "संकल्पनात्मक सिस्टम विवरण · लाइव नेटवर्क नहीं",
    "experience.continuingWork": "इंजीनियरिंग का निरंतर काम",
    "experience.sentinelCaseStudy": "SentinelLab केस स्टडी देखें",
    "experience.backHome": "होम पर वापस जाएँ",
    "experience.footer": "अनुभव",
    "nav.home": "होम",
    "nav.visitGithub": "GitHub प्रोफ़ाइल देखें",
    "nav.visitLinkedIn": "LinkedIn प्रोफ़ाइल देखें",
    "nav.contactSection": "संपर्क अनुभाग पर जाएँ",
    "nav.openMenu": "मेनू खोलें",
    "nav.closeMenu": "मेनू बंद करें",
    "experience.role.nssf.title": "IT सहायता तकनीशियन और अनुपालन अधिकारी",
    "experience.role.nssf.summary": "इस भूमिका में उपयोगकर्ताओं को IT सहायता, पंजीकरण डेटा संचालन, अनुपालन गतिविधियाँ तथा एंटरप्राइज़ इन्फ्रास्ट्रक्चर और आपदा-पुनर्प्राप्ति कार्यों का अनुभव शामिल है।",
    "experience.role.pjd.title": "ICT / SAP सहायक",
    "experience.role.pjd.summary": "SAP वर्कफ़्लो, उपयोगकर्ता सहायता, दस्तावेज़ीकरण और व्यावसायिक टीमों को एकीकृत सिस्टम के साथ काम करने में मदद देने पर केंद्रित एंटरप्राइज़ एप्लिकेशन सहायता।",
    "experience.role.cmc.title": "IT सहायता तकनीशियन",
    "experience.role.cmc.summary": "कार्यशील व्यावसायिक वातावरण में अंतिम-उपयोगकर्ता कंप्यूटिंग और व्यावसायिक एप्लिकेशन सहायता, ताकि कर्मचारी भरोसेमंद हार्डवेयर, सॉफ़्टवेयर और नेटवर्क सेवाओं तक पहुँच सकें।",
    "experience.role.independent.title": "फ्रीलांस और स्वतंत्र तकनीकी परियोजनाएँ",
    "experience.role.independent.summary": "स्वतंत्र सॉफ़्टवेयर इंजीनियरिंग और AI सुरक्षा विकास, जिसमें ऑफ़लाइन-प्रथम रक्षात्मक सुरक्षा संचालन प्रोटोटाइप भी शामिल है।",
  },
  it: {



    "home.tagline":"Trasformo sfide operative complesse in software affidabile, automazione intelligente e sistemi resilienti, progettati attorno alle persone che ne dipendono.",
    "section.projects":"Progetti creati per risolvere problemi reali","section.capabilities":"Competenze per il software e i sistemi che lo supportano","section.impact":"I risultati contano più degli aggettivi","section.timeline":"Un percorso tra supporto, sistemi e software","section.stack":"La tecnologia è utile quando mette in connessione","section.experience":"Esperienza tra persone, piattaforme e infrastrutture","section.foundation":"Apprendimento, credenziali e direzione","section.beyondCode":"Un creatore pratico e curioso","section.research":"Ricerca basata su fonti primarie",
  
    "error.notFoundTitle": "Pagina non trovata.",
    "error.notFoundDescription": "La pagina potrebbe essere stata spostata oppure l’indirizzo non è corretto. Torna al portfolio per continuare a esplorare.",
    "error.backToPortfolio": "Torna al portfolio",
    "experience.back": "Torna al portfolio",
    "experience.contact": "Contatti",
    "experience.eyebrow": "PERCORSO / ESPERIENZA / 2021—2026",
    "experience.title": "Il lavoro dietro i sistemi.",
    "experience.intro": "Uno sguardo più approfondito alla mia esperienza nel supporto IT aziendale, nelle operazioni di registrazione, nelle applicazioni aziendali, nell’infrastruttura e nello sviluppo software indipendente.",
    "experience.professionalRoles": "Ruoli professionali",
    "experience.independentProject": "Progetto indipendente",
    "experience.technicalEnvironments": "Ambienti tecnici",
    "experience.responsibilitiesContext": "Responsabilità, sistemi e contesto.",
    "experience.responsibilities": "Responsabilità e contributi",
    "experience.systems": "Sistemi e concetti",
    "experience.workflowTitle": "Come funziona un flusso di supporto IT",
    "experience.workflowIntro": "Esplora una sequenza di risoluzione dei problemi di esempio. Mostra un metodo strutturato e non è collegata ai sistemi attivi di un datore di lavoro.",
    "experience.infrastructureTitle": "I servizi alla base di una rete funzionante.",
    "experience.infrastructureIntro": "Seleziona un componente per scoprirne il ruolo in un tipico ambiente Windows e di rete gestito.",
    "experience.selectedSystem": "Sistema selezionato",
    "experience.conceptualSystem": "Spiegazione concettuale del sistema · non è una rete attiva",
    "experience.continuingWork": "Il lavoro di ingegneria continua",
    "experience.sentinelCaseStudy": "Esplora il caso studio SentinelLab",
    "experience.backHome": "Torna alla home",
    "experience.footer": "Esperienza",
    "nav.home": "Home",
    "nav.visitGithub": "Visita il profilo GitHub",
    "nav.visitLinkedIn": "Visita il profilo LinkedIn",
    "nav.contactSection": "Vai alla sezione contatti",
    "nav.openMenu": "Apri menu",
    "nav.closeMenu": "Chiudi menu",
    "experience.role.nssf.title": "Tecnico di supporto IT e responsabile della conformità",
    "experience.role.nssf.summary": "Un ruolo che combina supporto IT agli utenti, operazioni sui dati di registrazione, attività di conformità ed esperienza con infrastrutture aziendali e ripristino di emergenza.",
    "experience.role.pjd.title": "Assistente ICT / SAP",
    "experience.role.pjd.summary": "Supporto alle applicazioni aziendali incentrato sui flussi SAP, sull’assistenza agli utenti, sulla documentazione e sul supporto ai team aziendali nell’uso di sistemi integrati.",
    "experience.role.cmc.title": "Tecnico di supporto IT",
    "experience.role.cmc.summary": "Supporto ai dispositivi degli utenti e alle applicazioni aziendali in un ambiente operativo, aiutando il personale ad accedere a hardware, software e servizi di rete affidabili.",
    "experience.role.independent.title": "Progetti tecnologici indipendenti e freelance",
    "experience.role.independent.summary": "Ingegneria software indipendente e sviluppo nell’ambito della sicurezza IA, incluso un prototipo di operazioni di sicurezza difensiva progettato per funzionare offline.",
  }
};

const context = createContext<{ locale: Locale; setLocale: (locale: Locale) => void; t: (key: MessageKey) => string }>({
  locale: "en",
  setLocale: () => undefined,
  t: (key) => homeContentTranslations.en?.[key as HomeContentKey] ?? en[key as CoreMessageKey],
});

export function LanguageProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("portfolio-locale", locale);
  }, [locale]);

  const value = useMemo(() => ({
    locale,
    setLocale: (next: Locale) => setLocaleState(next),
    t: (key: MessageKey) => homeContentTranslations[locale]?.[key as HomeContentKey] ?? extendedTranslations[locale]?.[key as CoreMessageKey] ?? dictionaries[locale]?.[key as CoreMessageKey] ?? homeContentTranslations.en?.[key as HomeContentKey] ?? en[key as CoreMessageKey],
  }), [locale]);

  return <context.Provider value={value}>{children}</context.Provider>;
}

export function useLanguage() {
  return useContext(context);
}

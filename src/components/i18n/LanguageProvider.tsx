"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export const supportedLanguages = [
  { code: "en", label: "English", native: "English" },
  { code: "zh-CN", label: "Simplified Chinese", native: "简体中文" },
  { code: "ja", label: "Japanese", native: "日本語" },
  { code: "zh-TW", label: "Traditional Chinese", native: "繁體中文" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "ko", label: "Korean", native: "한국어" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "it", label: "Italian", native: "Italiano" },
] as const;

export type Locale = (typeof supportedLanguages)[number]["code"];
export type MessageKey =
  | "nav.work" | "nav.capabilities" | "nav.experience" | "nav.impact" | "nav.research" | "nav.credentials" | "nav.resume"
  | "nav.selectedProjects" | "nav.timeline" | "nav.aiAutomation" | "nav.infrastructure" | "nav.enterpriseSystems" | "nav.acrossStack"
  | "nav.aiSoftwareCv" | "nav.ictSupportCv" | "nav.downloadCv"
  | "controls.language" | "controls.backToTop" | "controls.goToBottom"
  | "home.startConversation" | "home.exploreExperience" | "home.haveSystem"
  | "contact.yourName" | "contact.email" | "contact.message" | "contact.prepare" | "contact.mailHint"
  | "footer.descriptor";

const en: Record<MessageKey, string> = {
  "nav.work":"Work","nav.capabilities":"Capabilities","nav.experience":"Experience","nav.impact":"Impact","nav.research":"Research","nav.credentials":"Credentials","nav.resume":"Resume",
  "nav.selectedProjects":"Selected projects","nav.timeline":"Timeline","nav.aiAutomation":"AI & automation","nav.infrastructure":"Infrastructure","nav.enterpriseSystems":"Enterprise systems","nav.acrossStack":"Across the stack",
  "nav.aiSoftwareCv":"AI & Software CV","nav.ictSupportCv":"ICT Support CV","nav.downloadCv":"Download CV",
  "controls.language":"Choose language","controls.backToTop":"Back to top","controls.goToBottom":"Go to bottom",
  "home.startConversation":"Start a conversation","home.exploreExperience":"Explore experience","home.haveSystem":"Have a system to improve?",
  "contact.yourName":"Your name","contact.email":"Email address","contact.message":"Your message","contact.prepare":"Prepare message","contact.mailHint":"Opens your email app with the message ready to send.",
  "footer.descriptor":"SOFTWARE · SYSTEMS · AUTOMATION"
};

const dictionaries: Partial<Record<Locale, Record<MessageKey,string>>> = {
  "zh-CN": {
    "nav.work":"作品","nav.capabilities":"专业能力","nav.experience":"工作经历","nav.impact":"成果","nav.research":"研究","nav.credentials":"资历","nav.resume":"简历",
    "nav.selectedProjects":"精选项目","nav.timeline":"经历时间线","nav.aiAutomation":"人工智能与自动化","nav.infrastructure":"基础设施","nav.enterpriseSystems":"企业系统","nav.acrossStack":"全栈技术",
    "nav.aiSoftwareCv":"人工智能与软件简历","nav.ictSupportCv":"信息通信技术支持简历","nav.downloadCv":"下载简历",
    "controls.language":"选择语言","controls.backToTop":"返回顶部","controls.goToBottom":"前往底部",
    "home.startConversation":"开始交流","home.exploreExperience":"查看工作经历","home.haveSystem":"有需要改进的系统吗？",
    "contact.yourName":"您的姓名","contact.email":"电子邮箱","contact.message":"您的留言","contact.prepare":"准备邮件","contact.mailHint":"将在您的邮件应用中打开已填写的邮件。",
    "footer.descriptor":"软件 · 系统 · 自动化"
  },
  ja: {
    "nav.work":"制作実績","nav.capabilities":"スキル","nav.experience":"職務経験","nav.impact":"成果","nav.research":"リサーチ","nav.credentials":"資格","nav.resume":"履歴書",
    "nav.selectedProjects":"主なプロジェクト","nav.timeline":"経歴タイムライン","nav.aiAutomation":"AI・自動化","nav.infrastructure":"インフラ","nav.enterpriseSystems":"エンタープライズシステム","nav.acrossStack":"幅広い技術領域",
    "nav.aiSoftwareCv":"AI・ソフトウェア履歴書","nav.ictSupportCv":"ICTサポート履歴書","nav.downloadCv":"履歴書をダウンロード",
    "controls.language":"言語を選択","controls.backToTop":"ページ上部へ","controls.goToBottom":"ページ下部へ",
    "home.startConversation":"お問い合わせ","home.exploreExperience":"職務経験を見る","home.haveSystem":"改善したいシステムはありますか？",
    "contact.yourName":"お名前","contact.email":"メールアドレス","contact.message":"メッセージ","contact.prepare":"メッセージを準備","contact.mailHint":"メールアプリで送信内容を開きます。",
    "footer.descriptor":"ソフトウェア · システム · 自動化"
  },
  "zh-TW": {
    "nav.work":"作品","nav.capabilities":"專業能力","nav.experience":"工作經歷","nav.impact":"成果","nav.research":"研究","nav.credentials":"資歷","nav.resume":"履歷",
    "nav.selectedProjects":"精選專案","nav.timeline":"經歷時間軸","nav.aiAutomation":"人工智慧與自動化","nav.infrastructure":"基礎架構","nav.enterpriseSystems":"企業系統","nav.acrossStack":"全端技術",
    "nav.aiSoftwareCv":"人工智慧與軟體履歷","nav.ictSupportCv":"資訊通信技術支援履歷","nav.downloadCv":"下載履歷",
    "controls.language":"選擇語言","controls.backToTop":"回到頂端","controls.goToBottom":"前往底部",
    "home.startConversation":"開始交流","home.exploreExperience":"查看工作經歷","home.haveSystem":"有需要改善的系統嗎？",
    "contact.yourName":"您的姓名","contact.email":"電子郵件地址","contact.message":"您的訊息","contact.prepare":"準備訊息","contact.mailHint":"將在您的電子郵件應用程式中開啟已填寫的訊息。",
    "footer.descriptor":"軟體 · 系統 · 自動化"
  },
  es: {
    "nav.work":"Proyectos","nav.capabilities":"Competencias","nav.experience":"Experiencia","nav.impact":"Resultados","nav.research":"Investigación","nav.credentials":"Credenciales","nav.resume":"Currículum",
    "nav.selectedProjects":"Proyectos destacados","nav.timeline":"Trayectoria","nav.aiAutomation":"IA y automatización","nav.infrastructure":"Infraestructura","nav.enterpriseSystems":"Sistemas empresariales","nav.acrossStack":"Tecnologías integrales",
    "nav.aiSoftwareCv":"CV de IA y software","nav.ictSupportCv":"CV de soporte TIC","nav.downloadCv":"Descargar CV",
    "controls.language":"Elegir idioma","controls.backToTop":"Volver arriba","controls.goToBottom":"Ir al final",
    "home.startConversation":"Iniciar una conversación","home.exploreExperience":"Ver experiencia","home.haveSystem":"¿Hay algún sistema que quieras mejorar?",
    "contact.yourName":"Tu nombre","contact.email":"Correo electrónico","contact.message":"Tu mensaje","contact.prepare":"Preparar mensaje","contact.mailHint":"Abre tu aplicación de correo con el mensaje listo para enviar.",
    "footer.descriptor":"SOFTWARE · SISTEMAS · AUTOMATIZACIÓN"
  },
  fr: {
    "nav.work":"Projets","nav.capabilities":"Compétences","nav.experience":"Expérience","nav.impact":"Résultats","nav.research":"Recherche","nav.credentials":"Qualifications","nav.resume":"CV",
    "nav.selectedProjects":"Projets sélectionnés","nav.timeline":"Parcours","nav.aiAutomation":"IA et automatisation","nav.infrastructure":"Infrastructure","nav.enterpriseSystems":"Systèmes d’entreprise","nav.acrossStack":"Compétences transversales",
    "nav.aiSoftwareCv":"CV IA et logiciel","nav.ictSupportCv":"CV support TIC","nav.downloadCv":"Télécharger le CV",
    "controls.language":"Choisir la langue","controls.backToTop":"Retour en haut","controls.goToBottom":"Aller en bas",
    "home.startConversation":"Entrer en contact","home.exploreExperience":"Voir l’expérience","home.haveSystem":"Un système à améliorer ?",
    "contact.yourName":"Votre nom","contact.email":"Adresse e-mail","contact.message":"Votre message","contact.prepare":"Préparer le message","contact.mailHint":"Ouvre votre application de messagerie avec le message prêt à envoyer.",
    "footer.descriptor":"LOGICIEL · SYSTÈMES · AUTOMATISATION"
  },
  pt: {
    "nav.work":"Projetos","nav.capabilities":"Competências","nav.experience":"Experiência","nav.impact":"Resultados","nav.research":"Pesquisa","nav.credentials":"Credenciais","nav.resume":"Currículo",
    "nav.selectedProjects":"Projetos selecionados","nav.timeline":"Trajetória","nav.aiAutomation":"IA e automação","nav.infrastructure":"Infraestrutura","nav.enterpriseSystems":"Sistemas empresariais","nav.acrossStack":"Tecnologias integradas",
    "nav.aiSoftwareCv":"CV de IA e software","nav.ictSupportCv":"CV de suporte TIC","nav.downloadCv":"Baixar currículo",
    "controls.language":"Escolher idioma","controls.backToTop":"Voltar ao topo","controls.goToBottom":"Ir para o final",
    "home.startConversation":"Iniciar uma conversa","home.exploreExperience":"Ver experiência","home.haveSystem":"Tem algum sistema para melhorar?",
    "contact.yourName":"Seu nome","contact.email":"Endereço de e-mail","contact.message":"Sua mensagem","contact.prepare":"Preparar mensagem","contact.mailHint":"Abre seu aplicativo de e-mail com a mensagem pronta para enviar.",
    "footer.descriptor":"SOFTWARE · SISTEMAS · AUTOMAÇÃO"
  },
  ko: {
    "nav.work":"작업","nav.capabilities":"역량","nav.experience":"경력","nav.impact":"성과","nav.research":"연구","nav.credentials":"자격","nav.resume":"이력서",
    "nav.selectedProjects":"주요 프로젝트","nav.timeline":"경력 타임라인","nav.aiAutomation":"AI 및 자동화","nav.infrastructure":"인프라","nav.enterpriseSystems":"엔터프라이즈 시스템","nav.acrossStack":"전체 기술 스택",
    "nav.aiSoftwareCv":"AI 및 소프트웨어 이력서","nav.ictSupportCv":"ICT 지원 이력서","nav.downloadCv":"이력서 다운로드",
    "controls.language":"언어 선택","controls.backToTop":"맨 위로","controls.goToBottom":"맨 아래로",
    "home.startConversation":"문의하기","home.exploreExperience":"경력 살펴보기","home.haveSystem":"개선하고 싶은 시스템이 있나요?",
    "contact.yourName":"이름","contact.email":"이메일 주소","contact.message":"메시지","contact.prepare":"메시지 준비","contact.mailHint":"작성된 메시지를 이메일 앱에서 엽니다.",
    "footer.descriptor":"소프트웨어 · 시스템 · 자동화"
  },
  de: {
    "nav.work":"Projekte","nav.capabilities":"Kompetenzen","nav.experience":"Erfahrung","nav.impact":"Ergebnisse","nav.research":"Forschung","nav.credentials":"Qualifikationen","nav.resume":"Lebenslauf",
    "nav.selectedProjects":"Ausgewählte Projekte","nav.timeline":"Werdegang","nav.aiAutomation":"KI und Automatisierung","nav.infrastructure":"Infrastruktur","nav.enterpriseSystems":"Unternehmenssysteme","nav.acrossStack":"Technologieübergreifend",
    "nav.aiSoftwareCv":"Lebenslauf KI & Software","nav.ictSupportCv":"Lebenslauf ICT-Support","nav.downloadCv":"Lebenslauf herunterladen",
    "controls.language":"Sprache auswählen","controls.backToTop":"Nach oben","controls.goToBottom":"Nach unten",
    "home.startConversation":"Kontakt aufnehmen","home.exploreExperience":"Berufserfahrung ansehen","home.haveSystem":"Gibt es ein System, das verbessert werden soll?",
    "contact.yourName":"Ihr Name","contact.email":"E-Mail-Adresse","contact.message":"Ihre Nachricht","contact.prepare":"Nachricht vorbereiten","contact.mailHint":"Öffnet Ihre E-Mail-App mit der vorbereiteten Nachricht.",
    "footer.descriptor":"SOFTWARE · SYSTEME · AUTOMATISIERUNG"
  },
  hi: {
    "nav.work":"कार्य","nav.capabilities":"क्षमताएँ","nav.experience":"अनुभव","nav.impact":"परिणाम","nav.research":"अनुसंधान","nav.credentials":"योग्यताएँ","nav.resume":"रिज़्यूमे",
    "nav.selectedProjects":"चुनिंदा परियोजनाएँ","nav.timeline":"कार्य-यात्रा","nav.aiAutomation":"AI और स्वचालन","nav.infrastructure":"इन्फ्रास्ट्रक्चर","nav.enterpriseSystems":"एंटरप्राइज़ सिस्टम","nav.acrossStack":"तकनीकी स्टैक",
    "nav.aiSoftwareCv":"AI और सॉफ़्टवेयर CV","nav.ictSupportCv":"ICT सपोर्ट CV","nav.downloadCv":"CV डाउनलोड करें",
    "controls.language":"भाषा चुनें","controls.backToTop":"ऊपर जाएँ","controls.goToBottom":"नीचे जाएँ",
    "home.startConversation":"बातचीत शुरू करें","home.exploreExperience":"अनुभव देखें","home.haveSystem":"क्या कोई सिस्टम है जिसे बेहतर बनाया जा सकता है?",
    "contact.yourName":"आपका नाम","contact.email":"ईमेल पता","contact.message":"आपका संदेश","contact.prepare":"संदेश तैयार करें","contact.mailHint":"तैयार संदेश आपके ईमेल ऐप में खुलेगा।",
    "footer.descriptor":"सॉफ्टवेयर · सिस्टम · ऑटोमेशन"
  },
  it: {
    "nav.work":"Progetti","nav.capabilities":"Competenze","nav.experience":"Esperienza","nav.impact":"Risultati","nav.research":"Ricerca","nav.credentials":"Credenziali","nav.resume":"Curriculum",
    "nav.selectedProjects":"Progetti selezionati","nav.timeline":"Percorso","nav.aiAutomation":"IA e automazione","nav.infrastructure":"Infrastruttura","nav.enterpriseSystems":"Sistemi aziendali","nav.acrossStack":"Competenze trasversali",
    "nav.aiSoftwareCv":"CV IA e software","nav.ictSupportCv":"CV supporto ICT","nav.downloadCv":"Scarica CV",
    "controls.language":"Scegli la lingua","controls.backToTop":"Torna all’inizio","controls.goToBottom":"Vai in fondo",
    "home.startConversation":"Inizia una conversazione","home.exploreExperience":"Esplora l’esperienza","home.haveSystem":"C’è un sistema da migliorare?",
    "contact.yourName":"Il tuo nome","contact.email":"Indirizzo e-mail","contact.message":"Il tuo messaggio","contact.prepare":"Prepara il messaggio","contact.mailHint":"Apre l’app di posta con il messaggio pronto per l’invio.",
    "footer.descriptor":"SOFTWARE · SISTEMI · AUTOMAZIONE"
  }
};

const context = createContext<{ locale: Locale; setLocale: (locale: Locale) => void; t: (key: MessageKey) => string }>({
  locale: "en",
  setLocale: () => undefined,
  t: (key) => en[key],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-locale");
    if (supportedLanguages.some((language) => language.code === saved)) {
      setLocaleState(saved as Locale);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("portfolio-locale", locale);
  }, [locale]);

  const value = useMemo(() => ({
    locale,
    setLocale: (next: Locale) => setLocaleState(next),
    t: (key: MessageKey) => dictionaries[locale]?.[key] ?? en[key],
  }), [locale]);

  return <context.Provider value={value}>{children}</context.Provider>;
}

export function useLanguage() {
  return useContext(context);
}

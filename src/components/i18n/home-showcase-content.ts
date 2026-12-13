import type { Locale } from "./LanguageProvider";

export type ShowcaseCopy = {
  groupLabels: string[]; eyebrow: string; title: string; description: string;
  autoPaused: string; autoFlipping: string; manualFlip: string; pause: string; resume: string;
  pauseTitle: string; resumeTitle: string; groupAria: string; pauseHint: string; reducedMotionHint: string;
  previous: string; next: string; disclaimer: string;
};

const en: ShowcaseCopy = {
  groupLabels:["APPLICATION DEVELOPMENT","PLATFORMS & INFRASTRUCTURE","SYSTEMS & AUTOMATION"],
  eyebrow:"TOOLS / TECHNOLOGY / PLATFORMS",title:"Technologies behind the work.",
  description:"Eighteen technologies across application development, infrastructure, systems and automation.",
  autoPaused:"AUTO-FLIP PAUSED",autoFlipping:"AUTO-FLIPPING · 4.5 SEC / FACE",manualFlip:"MANUAL FLIP",
  pause:"Pause technology showcase flipping",resume:"Resume technology showcase flipping",pauseTitle:"Pause flipping",resumeTitle:"Resume flipping",
  groupAria:"Technology group",pauseHint:"Each complete set flips as one panel. Pause or browse the groups at any time.",
  reducedMotionHint:"Automatic flipping is off because reduced motion is enabled. Browse the groups manually.",
  previous:"Previous technology group",next:"Next technology group",
  disclaimer:"A selection of technologies represented across my projects, learning and professional experience—not a list of client endorsements or formal vendor partnerships."
};

const translations: Partial<Record<Locale,ShowcaseCopy>> = {
"zh-CN":{
groupLabels:["应用开发","平台与基础设施","系统与自动化"],eyebrow:"工具 / 技术 / 平台",title:"支撑这些工作的技术。",description:"涵盖应用开发、基础设施、系统和自动化的 18 项技术。",
autoPaused:"自动翻转已暂停",autoFlipping:"自动翻转 · 每面 4.5 秒",manualFlip:"手动翻转",pause:"暂停技术展示翻转",resume:"继续技术展示翻转",pauseTitle:"暂停翻转",resumeTitle:"继续翻转",groupAria:"技术分组",pauseHint:"每组技术卡片作为一个整体翻转。可随时暂停或浏览分组。",reducedMotionHint:"由于启用了减少动态效果，自动翻转已关闭。请手动浏览分组。",previous:"上一组技术",next:"下一组技术",disclaimer:"这些技术来自我的项目、学习和专业经历，并不代表客户背书或正式供应商合作关系。"
},
ja:{
groupLabels:["アプリケーション開発","プラットフォームとインフラ","システムと自動化"],eyebrow:"ツール / 技術 / プラットフォーム",title:"仕事を支えるテクノロジー。",description:"アプリケーション開発、インフラ、システム、自動化に関する 18 の技術。",
autoPaused:"自動切り替えを一時停止中",autoFlipping:"自動切り替え · 1 面 4.5 秒",manualFlip:"手動切り替え",pause:"技術ショーケースの切り替えを一時停止",resume:"技術ショーケースの切り替えを再開",pauseTitle:"切り替えを一時停止",resumeTitle:"切り替えを再開",groupAria:"技術グループ",pauseHint:"各セットはパネル全体として切り替わります。いつでも一時停止またはグループを閲覧できます。",reducedMotionHint:"動きを減らす設定が有効なため、自動切り替えは停止しています。手動でグループを閲覧してください。",previous:"前の技術グループ",next:"次の技術グループ",disclaimer:"ここに示す技術はプロジェクト、学習、職務経験に基づくもので、顧客からの推薦や正式なベンダー提携を示すものではありません。"
},
ar:{
groupLabels:["تطوير التطبيقات","المنصات والبنية التحتية","الأنظمة والأتمتة"],eyebrow:"الأدوات / التقنية / المنصات",title:"التقنيات التي تقف وراء العمل.",description:"18 تقنية تغطي تطوير التطبيقات والبنية التحتية والأنظمة والأتمتة.",
autoPaused:"تم إيقاف التقليب التلقائي مؤقتاً",autoFlipping:"تقليب تلقائي · 4.5 ثانية لكل وجه",manualFlip:"تقليب يدوي",pause:"إيقاف تقليب عرض التقنيات مؤقتاً",resume:"استئناف تقليب عرض التقنيات",pauseTitle:"إيقاف التقليب",resumeTitle:"استئناف التقليب",groupAria:"مجموعة التقنيات",pauseHint:"تتقلب كل مجموعة كاملة كلوحة واحدة. يمكنك الإيقاف المؤقت أو تصفح المجموعات في أي وقت.",reducedMotionHint:"تم إيقاف التقليب التلقائي لأن إعداد تقليل الحركة مفعّل. تصفح المجموعات يدوياً.",previous:"مجموعة التقنيات السابقة",next:"مجموعة التقنيات التالية",disclaimer:"هذه مجموعة من التقنيات الواردة في مشاريعي وتعلمي وخبرتي المهنية، وليست قائمة بتوصيات العملاء أو شراكات رسمية مع الموردين."
},
es:{
groupLabels:["DESARROLLO DE APLICACIONES","PLATAFORMAS E INFRAESTRUCTURA","SISTEMAS Y AUTOMATIZACIÓN"],eyebrow:"HERRAMIENTAS / TECNOLOGÍA / PLATAFORMAS",title:"Tecnologías que hacen posible el trabajo.",description:"Dieciocho tecnologías de desarrollo de aplicaciones, infraestructura, sistemas y automatización.",
autoPaused:"CAMBIO AUTOMÁTICO EN PAUSA",autoFlipping:"CAMBIO AUTOMÁTICO · 4,5 S POR CARA",manualFlip:"CAMBIO MANUAL",pause:"Pausar el cambio de la muestra tecnológica",resume:"Reanudar el cambio de la muestra tecnológica",pauseTitle:"Pausar cambios",resumeTitle:"Reanudar cambios",groupAria:"Grupo tecnológico",pauseHint:"Cada conjunto completo cambia como un solo panel. Puedes pausar o explorar los grupos en cualquier momento.",reducedMotionHint:"El cambio automático está desactivado porque está habilitada la reducción de movimiento. Explora los grupos manualmente.",previous:"Grupo tecnológico anterior",next:"Grupo tecnológico siguiente",disclaimer:"Selección de tecnologías presentes en mis proyectos, aprendizaje y experiencia profesional; no representa recomendaciones de clientes ni asociaciones formales con proveedores."
},
fr:{
groupLabels:["DÉVELOPPEMENT D’APPLICATIONS","PLATEFORMES ET INFRASTRUCTURE","SYSTÈMES ET AUTOMATISATION"],eyebrow:"OUTILS / TECHNOLOGIE / PLATEFORMES",title:"Les technologies au cœur du travail.",description:"Dix-huit technologies couvrant le développement d’applications, l’infrastructure, les systèmes et l’automatisation.",
autoPaused:"DÉFILEMENT AUTOMATIQUE EN PAUSE",autoFlipping:"DÉFILEMENT AUTOMATIQUE · 4,5 S PAR FACE",manualFlip:"DÉFILEMENT MANUEL",pause:"Mettre en pause le défilement de la présentation technologique",resume:"Reprendre le défilement de la présentation technologique",pauseTitle:"Mettre en pause",resumeTitle:"Reprendre",groupAria:"Groupe technologique",pauseHint:"Chaque ensemble complet bascule comme un seul panneau. Vous pouvez mettre en pause ou parcourir les groupes à tout moment.",reducedMotionHint:"Le défilement automatique est désactivé car la réduction des animations est activée. Parcourez les groupes manuellement.",previous:"Groupe technologique précédent",next:"Groupe technologique suivant",disclaimer:"Sélection de technologies représentées dans mes projets, ma formation et mon expérience professionnelle ; il ne s’agit pas de recommandations de clients ni de partenariats officiels avec des fournisseurs."
},
pt:{
groupLabels:["DESENVOLVIMENTO DE APLICAÇÕES","PLATAFORMAS E INFRAESTRUTURA","SISTEMAS E AUTOMAÇÃO"],eyebrow:"FERRAMENTAS / TECNOLOGIA / PLATAFORMAS",title:"Tecnologias por trás do trabalho.",description:"Dezoito tecnologias de desenvolvimento de aplicações, infraestrutura, sistemas e automação.",
autoPaused:"MUDANÇA AUTOMÁTICA EM PAUSA",autoFlipping:"MUDANÇA AUTOMÁTICA · 4,5 S POR FACE",manualFlip:"MUDANÇA MANUAL",pause:"Pausar a mudança da apresentação tecnológica",resume:"Retomar a mudança da apresentação tecnológica",pauseTitle:"Pausar mudança",resumeTitle:"Retomar mudança",groupAria:"Grupo tecnológico",pauseHint:"Cada conjunto completo muda como um único painel. Pode pausar ou explorar os grupos a qualquer momento.",reducedMotionHint:"A mudança automática está desativada porque a redução de movimento está ativa. Explore os grupos manualmente.",previous:"Grupo tecnológico anterior",next:"Grupo tecnológico seguinte",disclaimer:"Seleção de tecnologias presentes nos meus projetos, aprendizagem e experiência profissional; não representa recomendações de clientes nem parcerias formais com fornecedores."
},
ko:{
groupLabels:["애플리케이션 개발","플랫폼 및 인프라","시스템 및 자동화"],eyebrow:"도구 / 기술 / 플랫폼",title:"업무를 뒷받침하는 기술.",description:"애플리케이션 개발, 인프라, 시스템, 자동화 전반의 18가지 기술입니다.",
autoPaused:"자동 전환 일시 중지",autoFlipping:"자동 전환 · 화면당 4.5초",manualFlip:"수동 전환",pause:"기술 쇼케이스 전환 일시 중지",resume:"기술 쇼케이스 전환 재개",pauseTitle:"전환 일시 중지",resumeTitle:"전환 재개",groupAria:"기술 그룹",pauseHint:"각 기술 세트는 하나의 패널처럼 함께 전환됩니다. 언제든지 일시 중지하거나 그룹을 둘러볼 수 있습니다.",reducedMotionHint:"동작 줄이기 설정이 켜져 있어 자동 전환이 꺼져 있습니다. 그룹을 수동으로 살펴보세요.",previous:"이전 기술 그룹",next:"다음 기술 그룹",disclaimer:"프로젝트, 학습 및 실무 경험에 포함된 기술을 소개합니다. 고객 추천이나 공식 공급업체 제휴 목록은 아닙니다."
},
de:{
groupLabels:["ANWUNGSENTWICKLUNG","PLATTFORMEN UND INFRASTRUKTUR","SYSTEME UND AUTOMATISIERUNG"],eyebrow:"WERKZEUGE / TECHNOLOGIE / PLATTFORMEN",title:"Technologien hinter der Arbeit.",description:"Achtzehn Technologien aus Anwendungsentwicklung, Infrastruktur, Systemen und Automatisierung.",
autoPaused:"AUTOMATISCHER WECHSEL PAUSIERT",autoFlipping:"AUTOMATISCHER WECHSEL · 4,5 SEK. PRO SEITE",manualFlip:"MANUELLER WECHSEL",pause:"Technologiepräsentation pausieren",resume:"Technologiepräsentation fortsetzen",pauseTitle:"Wechsel pausieren",resumeTitle:"Wechsel fortsetzen",groupAria:"Technologiegruppe",pauseHint:"Jeder vollständige Satz wechselt als eine gemeinsame Fläche. Sie können jederzeit pausieren oder Gruppen durchsuchen.",reducedMotionHint:"Der automatische Wechsel ist deaktiviert, weil reduzierte Bewegung aktiviert ist. Durchsuchen Sie die Gruppen manuell.",previous:"Vorherige Technologiegruppe",next:"Nächste Technologiegruppe",disclaimer:"Eine Auswahl von Technologien aus meinen Projekten, Lernaktivitäten und beruflichen Erfahrungen – keine Kundenempfehlungen oder formellen Anbieterpartnerschaften."
},
hi:{
groupLabels:["एप्लिकेशन विकास","प्लेटफ़ॉर्म और इन्फ्रास्ट्रक्चर","सिस्टम और ऑटोमेशन"],eyebrow:"टूल / तकनीक / प्लेटफ़ॉर्म",title:"काम के पीछे की तकनीकें।",description:"एप्लिकेशन विकास, इन्फ्रास्ट्रक्चर, सिस्टम और ऑटोमेशन की 18 तकनीकें।",
autoPaused:"ऑटो-फ्लिप रुका हुआ",autoFlipping:"ऑटो-फ्लिप · प्रत्येक पैनल 4.5 सेकंड",manualFlip:"मैनुअल फ्लिप",pause:"तकनीकी शोकेस फ्लिप रोकें",resume:"तकनीकी शोकेस फ्लिप फिर शुरू करें",pauseTitle:"फ्लिप रोकें",resumeTitle:"फ्लिप फिर शुरू करें",groupAria:"तकनीकी समूह",pauseHint:"हर पूरा सेट एक पैनल की तरह एक साथ बदलता है। आप कभी भी रोक सकते हैं या समूह देख सकते हैं।",reducedMotionHint:"कम गति सेटिंग चालू होने के कारण ऑटो-फ्लिप बंद है। समूहों को मैन्युअल रूप से देखें।",previous:"पिछला तकनीकी समूह",next:"अगला तकनीकी समूह",disclaimer:"यह मेरे प्रोजेक्ट, सीखने और पेशेवर अनुभव में शामिल तकनीकों का चयन है—ग्राहक समर्थन या औपचारिक विक्रेता साझेदारी की सूची नहीं।"
},
it:{
groupLabels:["SVILUPPO DI APPLICAZIONI","PIATTAFORME E INFRASTRUTTURA","SISTEMI E AUTOMAZIONE"],eyebrow:"STRUMENTI / TECNOLOGIA / PIATTAFORME",title:"Le tecnologie alla base del lavoro.",description:"Diciotto tecnologie tra sviluppo di applicazioni, infrastruttura, sistemi e automazione.",
autoPaused:"CAMBIO AUTOMATICO IN PAUSA",autoFlipping:"CAMBIO AUTOMATICO · 4,5 SEC. PER LATO",manualFlip:"CAMBIO MANUALE",pause:"Metti in pausa il cambio della presentazione tecnologica",resume:"Riprendi il cambio della presentazione tecnologica",pauseTitle:"Metti in pausa",resumeTitle:"Riprendi",groupAria:"Gruppo tecnologico",pauseHint:"Ogni set completo cambia come un unico pannello. Puoi mettere in pausa o esplorare i gruppi in qualsiasi momento.",reducedMotionHint:"Il cambio automatico è disattivato perché è attiva la preferenza per il movimento ridotto. Esplora i gruppi manualmente.",previous:"Gruppo tecnologico precedente",next:"Gruppo tecnologico successivo",disclaimer:"Una selezione di tecnologie presenti nei miei progetti, nella formazione e nell’esperienza professionale; non è un elenco di approvazioni dei clienti o partnership formali con fornitori."
}
};

export function getHomeShowcaseCopy(locale: Locale): ShowcaseCopy {
  return translations[locale] ?? en;
}

import type { Locale } from "./LanguageProvider";

type Pair = readonly [string,string];
type LayoutCopy = {
  heroLocation: string; heroAvailability: string; heroFocus: string[];
  eyebrows: string[]; processFigure: string; timelineWorkType: string; timelineLearningType: string;
  honeypotLabel: string; mailSubject: string; mailName: string; mailEmail: string;
  stackCards: Pair[]; credentialCount: string; issuedLabel: string; credentialType: string; viewOnCredly: string;
  badgeSkills: string[][];
};

const en: LayoutCopy = {
  heroLocation:"NAIROBI, KENYA",heroAvailability:"OPEN TO SOFTWARE ENGINEERING & ICT SYSTEMS ROLES · SELECTED PROJECTS",
  heroFocus:["AI & automation","Full-stack builds","ICT infrastructure","Enterprise systems"],
  eyebrows:["01 / SELECTED WORK","02 / CAPABILITIES","03 / SELECTED IMPACT","04 / CAREER TIMELINE","05 / ACROSS THE STACK","06 / EXPERIENCE","07 / FOUNDATION","08 / BEYOND THE CODE","08 / RESEARCH & INTELLIGENCE","09 / CONTACT"],
  processFigure:"FIG. 01 / PROCESS",timelineWorkType:"WORK EXPERIENCE",timelineLearningType:"EDUCATION / PROJECT",
  honeypotLabel:"Leave this field empty",mailSubject:"Portfolio enquiry from",mailName:"Name",mailEmail:"Email",
  stackCards:[
    ["AI & workflow automation","LLM integrations, prompt design, workflow mapping and practical automations."],
    ["Infrastructure & operations","Networks, identity, virtualisation, disaster recovery and technical support."],
    ["Full-stack engineering","Web applications, APIs, data models and deployment workflows."],
    ["Enterprise & data systems","ERP/CRM support, SAP workflows, data quality, documentation and training."]
  ],
  credentialCount:"05 CREDENTIALS",issuedLabel:"Issued",credentialType:"Cisco Networking Academy learning badge",viewOnCredly:"View on Credly",
  badgeSkills:[
    ["Access controls","Firewalls","Cloud security","Network hardening","Security alert evaluation"],
    ["Cybersecurity fundamentals","Threat detection","Network vulnerabilities","Privacy","Data confidentiality"],
    ["Network security","Encryption","Confidentiality","Integrity","Availability"],
    ["Endpoint protection","Linux basics","Windows security","Anti-malware protection","Application security"],
    ["Governance","Risk assessment","Vulnerability assessment","Incident response","Disaster recovery"]
  ]
};

const translations: Partial<Record<Locale,LayoutCopy>> = {
"zh-CN":{
heroLocation:"肯尼亚·内罗毕",heroAvailability:"2026 · 承接精选项目",heroFocus:["AI 与自动化","全栈开发","ICT 基础设施","企业系统"],
eyebrows:["01 / 精选作品","02 / 专业能力","03 / 代表成果","04 / 职业时间线","05 / 技术全栈","06 / 工作经历","07 / 专业基础","08 / 代码之外","08 / 研究与技术动态","09 / 联系方式"],processFigure:"图 01 / 流程",timelineWorkType:"工作经历",timelineLearningType:"教育 / 项目",
honeypotLabel:"请将此字段留空",mailSubject:"作品集咨询来自",mailName:"姓名",mailEmail:"电子邮件",
stackCards:[["AI 与工作流自动化","LLM 集成、提示设计、工作流梳理和实用自动化。"],["基础设施与运维","网络、身份管理、虚拟化、灾难恢复和技术支持。"],["全栈工程","Web 应用、API、数据模型和部署流程。"],["企业与数据系统","ERP/CRM 支持、SAP 工作流、数据质量、文档和培训。"]],
credentialCount:"05 项凭证",issuedLabel:"颁发日期",credentialType:"Cisco Networking Academy 学习徽章",viewOnCredly:"在 Credly 查看",
badgeSkills:[["访问控制","防火墙","云安全","网络加固","安全告警评估"],["网络安全基础","威胁检测","网络漏洞","隐私保护","数据机密性"],["网络安全","加密","保密性","完整性","可用性"],["终端保护","Linux 基础","Windows 安全","反恶意软件保护","应用安全"],["治理","风险评估","漏洞评估","事件响应","灾难恢复"]]
},
ja:{
heroLocation:"ケニア・ナイロビ",heroAvailability:"2026 · 選定プロジェクトを受付中",heroFocus:["AI と自動化","フルスタック開発","ICT インフラ","エンタープライズシステム"],
eyebrows:["01 / 主なプロジェクト","02 / 能力","03 / 主な成果","04 / キャリア年表","05 / 技術スタック全体","06 / 職務経験","07 / 専門基盤","08 / コードの先へ","08 / 研究と技術動向","09 / お問い合わせ"],processFigure:"図 01 / プロセス",timelineWorkType:"職務経験",timelineLearningType:"学歴 / プロジェクト",
honeypotLabel:"この欄は空欄のままにしてください",mailSubject:"ポートフォリオへのお問い合わせ：",mailName:"氏名",mailEmail:"メール",
stackCards:[["AI とワークフロー自動化","LLM 統合、プロンプト設計、ワークフロー設計、実用的な自動化。"],["インフラと運用","ネットワーク、ID 管理、仮想化、災害復旧、技術サポート。"],["フルスタック開発","Web アプリケーション、API、データモデル、デプロイワークフロー。"],["企業・データシステム","ERP/CRM 支援、SAP ワークフロー、データ品質、文書化、トレーニング。"]],
credentialCount:"資格 05 件",issuedLabel:"発行日",credentialType:"Cisco Networking Academy 学習バッジ",viewOnCredly:"Credly で見る",
badgeSkills:[["アクセス制御","ファイアウォール","クラウドセキュリティ","ネットワーク強化","セキュリティアラート評価"],["サイバーセキュリティの基礎","脅威検知","ネットワーク脆弱性","プライバシー","データ機密性"],["ネットワークセキュリティ","暗号化","機密性","完全性","可用性"],["エンドポイント保護","Linux の基礎","Windows セキュリティ","マルウェア対策","アプリケーションセキュリティ"],["ガバナンス","リスク評価","脆弱性評価","インシデント対応","災害復旧"]]
},
ar:{
heroLocation:"نيروبي، كينيا",heroAvailability:"2026 · متاح لمشاريع مختارة",heroFocus:["الذكاء الاصطناعي والأتمتة","التطوير المتكامل","بنية ICT التحتية","أنظمة المؤسسات"],
eyebrows:["01 / أعمال مختارة","02 / القدرات","03 / الأثر المختار","04 / المسار المهني","05 / عبر طبقات التقنية","06 / الخبرة","07 / الأساس المهني","08 / ما وراء البرمجة","08 / البحث والتقنية","09 / التواصل"],processFigure:"الشكل 01 / العملية",timelineWorkType:"الخبرة العملية",timelineLearningType:"التعليم / المشروع",
honeypotLabel:"اترك هذا الحقل فارغاً",mailSubject:"استفسار عن ملف الأعمال من",mailName:"الاسم",mailEmail:"البريد الإلكتروني",
stackCards:[["الذكاء الاصطناعي وأتمتة سير العمل","تكامل LLM وتصميم التعليمات ورسم سير العمل والأتمتة العملية."],["البنية التحتية والعمليات","الشبكات والهوية والافتراضية والتعافي من الكوارث والدعم التقني."],["الهندسة المتكاملة","تطبيقات الويب وواجهات API ونماذج البيانات وسير عمل النشر."],["أنظمة المؤسسات والبيانات","دعم ERP/CRM وسير عمل SAP وجودة البيانات والتوثيق والتدريب."]],
credentialCount:"05 مؤهلات",issuedLabel:"تاريخ الإصدار",credentialType:"شارة تعليمية من Cisco Networking Academy",viewOnCredly:"عرض على Credly",
badgeSkills:[["ضوابط الوصول","جدران الحماية","أمن السحابة","تحصين الشبكات","تقييم التنبيهات الأمنية"],["أساسيات الأمن السيبراني","اكتشاف التهديدات","ثغرات الشبكات","الخصوصية","سرية البيانات"],["أمن الشبكات","التشفير","السرية","السلامة","التوافر"],["حماية نقاط النهاية","أساسيات Linux","أمن Windows","الحماية من البرمجيات الخبيثة","أمن التطبيقات"],["الحوكمة","تقييم المخاطر","تقييم الثغرات","الاستجابة للحوادث","التعافي من الكوارث"]]
},
es:{
heroLocation:"NAIROBI, KENIA",heroAvailability:"2026 · DISPONIBLE PARA PROYECTOS SELECCIONADOS",heroFocus:["IA y automatización","Desarrollo full-stack","Infraestructura ICT","Sistemas empresariales"],
eyebrows:["01 / TRABAJO SELECCIONADO","02 / CAPACIDADES","03 / IMPACTO SELECCIONADO","04 / CRONOLOGÍA PROFESIONAL","05 / A TRAVÉS DE LA PILA","06 / EXPERIENCIA","07 / FORMACIÓN","08 / MÁS ALLÁ DEL CÓDIGO","08 / INVESTIGACIÓN E INTELIGENCIA","09 / CONTACTO"],processFigure:"FIG. 01 / PROCESO",timelineWorkType:"EXPERIENCIA LABORAL",timelineLearningType:"FORMACIÓN / PROYECTO",
honeypotLabel:"Deja este campo vacío",mailSubject:"Consulta sobre el portafolio de",mailName:"Nombre",mailEmail:"Correo electrónico",
stackCards:[["IA y automatización de flujos","Integraciones LLM, diseño de prompts, mapeo de flujos y automatizaciones prácticas."],["Infraestructura y operaciones","Redes, identidad, virtualización, recuperación ante desastres y soporte técnico."],["Ingeniería full-stack","Aplicaciones web, API, modelos de datos y flujos de despliegue."],["Sistemas empresariales y datos","Soporte ERP/CRM, flujos SAP, calidad de datos, documentación y formación."]],
credentialCount:"05 CREDENCIALES",issuedLabel:"Emitido",credentialType:"Insignia formativa de Cisco Networking Academy",viewOnCredly:"Ver en Credly",
badgeSkills:[["Controles de acceso","Cortafuegos","Seguridad en la nube","Protección de redes","Evaluación de alertas de seguridad"],["Fundamentos de ciberseguridad","Detección de amenazas","Vulnerabilidades de red","Privacidad","Confidencialidad de datos"],["Seguridad de redes","Cifrado","Confidencialidad","Integridad","Disponibilidad"],["Protección de endpoints","Fundamentos de Linux","Seguridad de Windows","Protección antimalware","Seguridad de aplicaciones"],["Gobernanza","Evaluación de riesgos","Evaluación de vulnerabilidades","Respuesta a incidentes","Recuperación ante desastres"]]
},
fr:{
heroLocation:"NAIROBI, KENYA",heroAvailability:"2026 · DISPONIBLE POUR DES PROJETS SÉLECTIONNÉS",heroFocus:["IA et automatisation","Développement full-stack","Infrastructure ICT","Systèmes d’entreprise"],
eyebrows:["01 / PROJETS SÉLECTIONNÉS","02 / COMPÉTENCES","03 / IMPACT SÉLECTIONNÉ","04 / PARCOURS PROFESSIONNEL","05 / À TRAVERS LA PILE","06 / EXPÉRIENCE","07 / FORMATION","08 / AU-DELÀ DU CODE","08 / RECHERCHE ET TECHNOLOGIE","09 / CONTACT"],processFigure:"FIG. 01 / PROCESSUS",timelineWorkType:"EXPÉRIENCE PROFESSIONNELLE",timelineLearningType:"FORMATION / PROJET",
honeypotLabel:"Laissez ce champ vide",mailSubject:"Demande concernant le portfolio de",mailName:"Nom",mailEmail:"E-mail",
stackCards:[["IA et automatisation des processus","Intégrations LLM, conception de prompts, cartographie des processus et automatisations pratiques."],["Infrastructure et opérations","Réseaux, identité, virtualisation, reprise après sinistre et support technique."],["Ingénierie full-stack","Applications Web, API, modèles de données et processus de déploiement."],["Systèmes d’entreprise et données","Support ERP/CRM, processus SAP, qualité des données, documentation et formation."]],
credentialCount:"05 CERTIFICATIONS",issuedLabel:"Délivré le",credentialType:"Badge d’apprentissage Cisco Networking Academy",viewOnCredly:"Voir sur Credly",
badgeSkills:[["Contrôles d’accès","Pare-feu","Sécurité cloud","Renforcement réseau","Évaluation des alertes de sécurité"],["Fondamentaux de cybersécurité","Détection des menaces","Vulnérabilités réseau","Confidentialité","Protection des données"],["Sécurité réseau","Chiffrement","Confidentialité","Intégrité","Disponibilité"],["Protection des terminaux","Bases de Linux","Sécurité Windows","Protection anti-malware","Sécurité des applications"],["Gouvernance","Évaluation des risques","Évaluation des vulnérabilités","Réponse aux incidents","Reprise après sinistre"]]
},
pt:{
heroLocation:"NAIRÓBI, QUÉNIA",heroAvailability:"2026 · DISPONÍVEL PARA PROJETOS SELECIONADOS",heroFocus:["IA e automação","Desenvolvimento full-stack","Infraestrutura ICT","Sistemas empresariais"],
eyebrows:["01 / TRABALHO SELECIONADO","02 / CAPACIDADES","03 / IMPACTO SELECIONADO","04 / LINHA DO TEMPO PROFISSIONAL","05 / EM TODA A PILHA","06 / EXPERIÊNCIA","07 / FORMAÇÃO","08 / ALÉM DO CÓDIGO","08 / INVESTIGAÇÃO E TECNOLOGIA","09 / CONTACTO"],processFigure:"FIG. 01 / PROCESSO",timelineWorkType:"EXPERIÊNCIA PROFISSIONAL",timelineLearningType:"FORMAÇÃO / PROJETO",
honeypotLabel:"Deixe este campo vazio",mailSubject:"Pedido de informação sobre o portefólio de",mailName:"Nome",mailEmail:"E-mail",
stackCards:[["IA e automação de fluxos","Integrações LLM, desenho de prompts, mapeamento de fluxos e automações práticas."],["Infraestrutura e operações","Redes, identidade, virtualização, recuperação de desastres e suporte técnico."],["Engenharia full-stack","Aplicações web, APIs, modelos de dados e fluxos de implementação."],["Sistemas empresariais e dados","Suporte ERP/CRM, fluxos SAP, qualidade de dados, documentação e formação."]],
credentialCount:"05 CREDENCIAIS",issuedLabel:"Emitido em",credentialType:"Distintivo de aprendizagem Cisco Networking Academy",viewOnCredly:"Ver no Credly",
badgeSkills:[["Controlos de acesso","Firewalls","Segurança na cloud","Proteção de redes","Avaliação de alertas de segurança"],["Fundamentos de cibersegurança","Deteção de ameaças","Vulnerabilidades de rede","Privacidade","Confidencialidade dos dados"],["Segurança de rede","Encriptação","Confidencialidade","Integridade","Disponibilidade"],["Proteção de endpoints","Noções básicas de Linux","Segurança do Windows","Proteção antimalware","Segurança de aplicações"],["Governação","Avaliação de riscos","Avaliação de vulnerabilidades","Resposta a incidentes","Recuperação de desastres"]]
},
ko:{
heroLocation:"케냐 나이로비",heroAvailability:"2026 · 일부 프로젝트 진행 가능",heroFocus:["AI 및 자동화","풀스택 개발","ICT 인프라","엔터프라이즈 시스템"],
eyebrows:["01 / 주요 작업","02 / 역량","03 / 주요 성과","04 / 경력 타임라인","05 / 기술 전반","06 / 경력","07 / 전문 기반","08 / 코드 너머","08 / 연구 및 기술 동향","09 / 연락"],processFigure:"그림 01 / 프로세스",timelineWorkType:"업무 경력",timelineLearningType:"교육 / 프로젝트",
honeypotLabel:"이 입력란은 비워 두세요",mailSubject:"포트폴리오 문의 — 보낸 사람",mailName:"이름",mailEmail:"이메일",
stackCards:[["AI 및 워크플로 자동화","LLM 통합, 프롬프트 설계, 워크플로 매핑 및 실용적인 자동화."],["인프라 및 운영","네트워크, ID, 가상화, 재해 복구 및 기술 지원."],["풀스택 엔지니어링","웹 애플리케이션, API, 데이터 모델 및 배포 워크플로."],["엔터프라이즈 및 데이터 시스템","ERP/CRM 지원, SAP 워크플로, 데이터 품질, 문서화 및 교육."]],
credentialCount:"자격 05개",issuedLabel:"발급일",credentialType:"Cisco Networking Academy 학습 배지",viewOnCredly:"Credly에서 보기",
badgeSkills:[["접근 제어","방화벽","클라우드 보안","네트워크 강화","보안 경고 평가"],["사이버 보안 기초","위협 탐지","네트워크 취약점","개인정보 보호","데이터 기밀성"],["네트워크 보안","암호화","기밀성","무결성","가용성"],["엔드포인트 보호","Linux 기초","Windows 보안","악성코드 방지","애플리케이션 보안"],["거버넌스","위험 평가","취약점 평가","사고 대응","재해 복구"]]
},
de:{
heroLocation:"NAIROBI, KENIA",heroAvailability:"2026 · VERFÜGBAR FÜR AUSGEWÄHLTE PROJEKTE",heroFocus:["KI und Automatisierung","Full-Stack-Entwicklung","ICT-Infrastruktur","Unternehmenssysteme"],
eyebrows:["01 / AUSGEWÄHLTE ARBEIT","02 / KOMPETENZEN","03 / AUSGEWÄHLTE WIRKUNG","04 / BERUFLICHER ZEITSTRAHL","05 / ÜBER DEN STACK HINWEG","06 / ERFAHRUNG","07 / GRUNDLAGEN","08 / JENSEITS DES CODES","08 / FORSCHUNG UND INTELLIGENZ","09 / KONTAKT"],processFigure:"ABB. 01 / PROZESS",timelineWorkType:"BERUFSERFAHRUNG",timelineLearningType:"AUSBILDUNG / PROJEKT",
honeypotLabel:"Dieses Feld leer lassen",mailSubject:"Portfolio-Anfrage von",mailName:"Name",mailEmail:"E-Mail",
stackCards:[["KI- und Workflow-Automatisierung","LLM-Integrationen, Prompt-Design, Workflow-Abbildung und praktische Automatisierungen."],["Infrastruktur und Betrieb","Netzwerke, Identität, Virtualisierung, Notfallwiederherstellung und technischer Support."],["Full-Stack-Engineering","Webanwendungen, APIs, Datenmodelle und Deployment-Workflows."],["Unternehmens- und Datensysteme","ERP/CRM-Support, SAP-Workflows, Datenqualität, Dokumentation und Schulung."]],
credentialCount:"05 NACHWEISE",issuedLabel:"Ausgestellt",credentialType:"Lernabzeichen der Cisco Networking Academy",viewOnCredly:"Auf Credly ansehen",
badgeSkills:[["Zugriffskontrollen","Firewalls","Cloud-Sicherheit","Netzwerkhärtung","Bewertung von Sicherheitswarnungen"],["Cybersecurity-Grundlagen","Bedrohungserkennung","Netzwerkschwachstellen","Datenschutz","Vertraulichkeit von Daten"],["Netzwerksicherheit","Verschlüsselung","Vertraulichkeit","Integrität","Verfügbarkeit"],["Endpunktschutz","Linux-Grundlagen","Windows-Sicherheit","Schutz vor Malware","Anwendungssicherheit"],["Governance","Risikobewertung","Schwachstellenbewertung","Incident Response","Notfallwiederherstellung"]]
},
hi:{
heroLocation:"नैरोबी, केन्या",heroAvailability:"2026 · चुनिंदा परियोजनाओं के लिए उपलब्ध",heroFocus:["AI और ऑटोमेशन","फुल-स्टैक निर्माण","ICT इन्फ्रास्ट्रक्चर","एंटरप्राइज़ सिस्टम"],
eyebrows:["01 / चुना हुआ कार्य","02 / क्षमताएँ","03 / चयनित प्रभाव","04 / करियर टाइमलाइन","05 / तकनीकी स्टैक में","06 / अनुभव","07 / आधार","08 / कोड से आगे","08 / शोध और तकनीकी जानकारी","09 / संपर्क"],processFigure:"चित्र 01 / प्रक्रिया",timelineWorkType:"कार्य अनुभव",timelineLearningType:"शिक्षा / परियोजना",
honeypotLabel:"इस फ़ील्ड को खाली छोड़ें",mailSubject:"पोर्टफ़ोलियो के बारे में पूछताछ —",mailName:"नाम",mailEmail:"ईमेल",
stackCards:[["AI और वर्कफ़्लो ऑटोमेशन","LLM एकीकरण, प्रॉम्प्ट डिज़ाइन, वर्कफ़्लो मैपिंग और व्यावहारिक ऑटोमेशन।"],["इन्फ्रास्ट्रक्चर और संचालन","नेटवर्क, पहचान, वर्चुअलाइज़ेशन, आपदा पुनर्प्राप्ति और तकनीकी सहायता।"],["फुल-स्टैक इंजीनियरिंग","वेब एप्लिकेशन, API, डेटा मॉडल और डिप्लॉयमेंट वर्कफ़्लो।"],["एंटरप्राइज़ और डेटा सिस्टम","ERP/CRM सहायता, SAP वर्कफ़्लो, डेटा गुणवत्ता, दस्तावेज़ीकरण और प्रशिक्षण।"]],
credentialCount:"05 प्रमाण-पत्र",issuedLabel:"जारी",credentialType:"Cisco Networking Academy लर्निंग बैज",viewOnCredly:"Credly पर देखें",
badgeSkills:[["एक्सेस नियंत्रण","फ़ायरवॉल","क्लाउड सुरक्षा","नेटवर्क सुदृढ़ीकरण","सुरक्षा अलर्ट मूल्यांकन"],["साइबर सुरक्षा की बुनियाद","खतरे का पता लगाना","नेटवर्क कमज़ोरियाँ","गोपनीयता","डेटा गोपनीयता"],["नेटवर्क सुरक्षा","एन्क्रिप्शन","गोपनीयता","अखंडता","उपलब्धता"],["एंडपॉइंट सुरक्षा","Linux की बुनियाद","Windows सुरक्षा","मैलवेयर सुरक्षा","एप्लिकेशन सुरक्षा"],["शासन","जोखिम मूल्यांकन","कमज़ोरी मूल्यांकन","घटना प्रतिक्रिया","आपदा पुनर्प्राप्ति"]]
},
it:{
heroLocation:"NAIROBI, KENYA",heroAvailability:"2026 · DISPONIBILE PER PROGETTI SELEZIONATI",heroFocus:["IA e automazione","Sviluppo full-stack","Infrastruttura ICT","Sistemi aziendali"],
eyebrows:["01 / LAVORI SELEZIONATI","02 / COMPETENZE","03 / IMPATTO SELEZIONATO","04 / CRONOLOGIA PROFESSIONALE","05 / ATTRAVERSO LO STACK","06 / ESPERIENZA","07 / FORMAZIONE","08 / OLTRE IL CODICE","08 / RICERCA E INTELLIGENZA","09 / CONTATTI"],processFigure:"FIG. 01 / PROCESSO",timelineWorkType:"ESPERIENZA LAVORATIVA",timelineLearningType:"FORMAZIONE / PROGETTO",
honeypotLabel:"Lascia vuoto questo campo",mailSubject:"Richiesta sul portfolio da",mailName:"Nome",mailEmail:"E-mail",
stackCards:[["IA e automazione dei flussi","Integrazioni LLM, progettazione dei prompt, mappatura dei flussi e automazioni pratiche."],["Infrastruttura e operations","Reti, identità, virtualizzazione, disaster recovery e supporto tecnico."],["Ingegneria full-stack","Applicazioni web, API, modelli di dati e flussi di distribuzione."],["Sistemi aziendali e dati","Supporto ERP/CRM, flussi SAP, qualità dei dati, documentazione e formazione."]],
credentialCount:"05 CREDENZIALI",issuedLabel:"Rilasciato",credentialType:"Badge formativo Cisco Networking Academy",viewOnCredly:"Visualizza su Credly",
badgeSkills:[["Controlli di accesso","Firewall","Sicurezza cloud","Rafforzamento della rete","Valutazione degli avvisi di sicurezza"],["Fondamenti di cybersecurity","Rilevamento delle minacce","Vulnerabilità di rete","Privacy","Riservatezza dei dati"],["Sicurezza di rete","Crittografia","Riservatezza","Integrità","Disponibilità"],["Protezione degli endpoint","Fondamenti Linux","Sicurezza Windows","Protezione antimalware","Sicurezza delle applicazioni"],["Governance","Valutazione dei rischi","Valutazione delle vulnerabilità","Risposta agli incidenti","Disaster recovery"]]
}
};

export function getHomeLayoutCopy(locale: Locale): LayoutCopy {
  return translations[locale] ?? en;
}

import type { Locale } from "@/lib/i18n/locales";

export type HomeContentKey =
  | "methodEyebrow" | "methodTitle" | "methodDescription"
  | "projectsDescription" | "capabilitiesDescription" | "impactNote"
  | "timelineAll" | "timelineWork" | "timelineLearning"
  | "contactIntro" | "contactNamePlaceholder" | "contactMessagePlaceholder"
  | "contactSending" | "contactSent" | "contactFallback"
  | "contactPreviewTitle" | "contactPreviewDesc" | "contactPreviewFollowing" | "contactPreviewStart" | "contactPreviewAdd" | "contactPreviewSmall"
  | "actionOpenProject" | "actionLiveDemo" | "actionSourceCode" | "actionPresentation" | "actionDemoVideo" | "actionExploreRole" | "actionViewExperience" | "actionReadSource"
  | "researchDescription" | "researchEditorialNote";

export const homeContentTranslations: Partial<Record<Locale, Partial<Record<HomeContentKey, string>>>> = {
  en: {
    methodEyebrow:"A working method", methodTitle:"From a messy problem to a working system.", methodDescription:"I start by understanding the people, process and technical environment. Then I map the workflow, build the smallest useful solution, and verify it through testing, review and clear documentation.",
    projectsDescription:"Selected builds across health information, application security, defensive security, Web3 and cultural data—showing the problem, the approach and the current state of each project.",
    capabilitiesDescription:"I work across software, AI-enabled workflows, infrastructure and enterprise operations—connecting applications to the systems, processes and people that keep work moving.",
    impactNote:"Figures reflect the experience and project details supplied in the CVs; they are not independently audited benchmarks. Select any metric to replay its count-up animation.",
    timelineAll:"All milestones", timelineWork:"Work", timelineLearning:"Learning",
    contactIntro:"If you are hiring for software engineering, AI and automation, or ICT systems—or you need help improving a workflow—share the role, problem or outcome you have in mind. I welcome thoughtful conversations with teams and organizations.",
    contactNamePlaceholder:"How should I address you?", contactMessagePlaceholder:"A little context about what you have in mind...",
    contactSending:"Sending your message…", contactSent:"Your message has been sent. Thank you.", contactFallback:"Direct delivery is unavailable. Opening your email app.",
    contactPreviewTitle:"A message is taking shape.", contactPreviewDesc:"Add any final details, then prepare your message.", contactPreviewFollowing:"I’m following along.", contactPreviewStart:"A good conversation starts here.", contactPreviewAdd:"Add any final details, then prepare your message.", contactPreviewSmall:"A small note is enough to get the conversation moving.",
    actionOpenProject:"Open project", actionLiveDemo:"Live demo", actionSourceCode:"Source code", actionPresentation:"Presentation", actionDemoVideo:"Demo video", actionExploreRole:"Explore role details", actionViewExperience:"View detailed professional experience", actionReadSource:"Read original source",
    researchDescription:"A curated research desk covering intelligent systems, AI evaluation and cryptographic resilience. Each update links to its original publisher and carries its publication date.",
    researchEditorialNote:"Editorial note: summaries are written for this portfolio; original findings, publication dates and claims belong to the linked publishers. This page is a curated feed, not an autonomous live research agent."
  },
  "zh-CN": {
    methodEyebrow:"工作方法", methodTitle:"从复杂问题到可运行的系统。", methodDescription:"这是我处理技术工作的示意流程：了解现有环境、制定计划、谨慎实施，然后验证并记录。这是作品集中的示意图，并非正在运行的智能体会话。",
    projectsDescription:"展示我在文化人工智能、健康信息、应用安全、Web3、防御性安全和能源效率系统方面的独立开发与探索。",
    capabilitiesDescription:"结合工程、基础设施和运营经验，将应用层与依赖它的人员及流程连接起来。",
    impactNote:"数据来自简历和项目资料中提供的经历与成果，并非经过独立审计的基准。选择任一指标可重新播放数字动画。",
    timelineAll:"全部经历", timelineWork:"工作", timelineLearning:"学习",
    contactIntro:"告诉我你正在做什么、遇到了哪些困难，以及理想的成果是什么。我关注软件、人工智能、自动化和系统领域中有意义的工作。",
    contactNamePlaceholder:"我该如何称呼您？", contactMessagePlaceholder:"简单介绍一下您的想法……",
    contactSending:"正在发送消息……", contactSent:"消息已发送。谢谢！", contactFallback:"暂时无法直接发送，正在打开您的邮件应用。",
    contactPreviewTitle:"一条消息正在成形。", contactPreviewDesc:"补充最后的细节，然后准备发送消息。", contactPreviewFollowing:"我正在关注。", contactPreviewStart:"一段好的交流由此开始。", contactPreviewAdd:"添加一些细节，然后准备发送消息。", contactPreviewSmall:"简单留言就足以开启交流。",
    actionOpenProject:"打开项目", actionLiveDemo:"在线演示", actionSourceCode:"源代码", actionPresentation:"演示文稿", actionDemoVideo:"演示视频", actionExploreRole:"查看职位详情", actionViewExperience:"查看详细职业经历", actionReadSource:"阅读原始来源",
    researchDescription:"精选研究内容，涵盖智能系统、人工智能评估和密码学韧性。每条更新均链接至原始发布方，并标注发布日期。",
    researchEditorialNote:"编辑说明：摘要为本作品集撰写；原始发现、发布日期和观点归原发布方所有。本页面是精选信息流，并非自主运行的实时研究代理。"
  },
  ja: {
    methodEyebrow:"仕事の進め方", methodTitle:"複雑な課題から、動くシステムへ。", methodDescription:"技術的な仕事への取り組み方を示す図です。既存環境を理解し、計画を立て、慎重に実装し、検証して記録します。これはポートフォリオ上のイメージであり、実際に稼働中のエージェントではありません。",
    projectsDescription:"文化分野のAI、医療情報、アプリケーションセキュリティ、Web3、防御的セキュリティ、エネルギー効率に関する個人開発と探究を紹介します。",
    capabilitiesDescription:"エンジニアリング、インフラ、運用の経験を組み合わせ、アプリケーション層と、それに依存する人々や業務プロセスをつなぎます。",
    impactNote:"数値はCVとプロジェクト資料で提供された経験・実績を反映したもので、独立監査済みの指標ではありません。各指標を選択するとカウントアップを再生できます。",
    timelineAll:"すべて", timelineWork:"職務", timelineLearning:"学習",
    contactIntro:"取り組んでいること、難しいと感じていること、実現したい成果を教えてください。ソフトウェア、AI、自動化、システムに関する意義ある仕事に関心があります。",
    contactNamePlaceholder:"どのようにお呼びすればよいですか？", contactMessagePlaceholder:"考えていることを少し教えてください……",
    contactSending:"メッセージを送信しています……", contactSent:"メッセージを送信しました。ありがとうございます。", contactFallback:"直接送信できないため、メールアプリを開きます。",
    contactPreviewTitle:"メッセージが形になってきました。", contactPreviewDesc:"最後の詳細を追加してから送信内容を準備してください。", contactPreviewFollowing:"内容を確認しています。", contactPreviewStart:"良い対話はここから始まります。", contactPreviewAdd:"詳細を追加してからメッセージを準備してください。", contactPreviewSmall:"短いメッセージだけでも会話を始められます。",
    actionOpenProject:"プロジェクトを開く", actionLiveDemo:"ライブデモ", actionSourceCode:"ソースコード", actionPresentation:"プレゼンテーション", actionDemoVideo:"デモ動画", actionExploreRole:"職務の詳細を見る", actionViewExperience:"職務経験の詳細を見る", actionReadSource:"原文を読む",
    researchDescription:"インテリジェントシステム、AI評価、暗号技術の耐性を扱う厳選リサーチです。各更新には原文の発行元と公開日を記載しています。",
    researchEditorialNote:"編集注：要約はこのポートフォリオ向けに作成されています。元の調査結果、公開日、主張はリンク先の発行元に帰属します。このページは厳選された情報フィードであり、自律型のライブ調査エージェントではありません。"
  },
  ar: {
    methodEyebrow:"منهجية العمل", methodTitle:"من مشكلة معقدة إلى نظام يعمل.", methodDescription:"تصوّر مرئي لطريقتي في العمل التقني: فهم البيئة الحالية، ووضع خطة، والتنفيذ بعناية، ثم التحقق والتوثيق. هذا رسم توضيحي في ملف الأعمال وليس جلسة وكيل تعمل مباشرة.",
    projectsDescription:"مجموعة من المشاريع والتجارب المستقلة في الذكاء الاصطناعي الثقافي، والمعلومات الصحية، وأمن التطبيقات، وWeb3، والأمن الدفاعي، وأنظمة كفاءة الطاقة.",
    capabilitiesDescription:"مزيج عملي من الخبرة الهندسية والبنية التحتية والعمليات، يربط طبقة التطبيقات بالأشخاص والعمليات التي تعتمد عليها.",
    impactNote:"تعكس الأرقام الخبرات وتفاصيل المشاريع الواردة في السير الذاتية؛ وهي ليست مؤشرات خضعت لتدقيق مستقل. اختر أي مؤشر لإعادة تشغيل حركة العد.",
    timelineAll:"كل المحطات", timelineWork:"العمل", timelineLearning:"التعلّم",
    contactIntro:"أخبرني بما تعمل عليه، وما الذي يبدو صعباً، وما النتيجة المفيدة التي تتطلع إليها. أهتم بالأعمال الهادفة في البرمجيات والذكاء الاصطناعي والأتمتة والأنظمة.",
    contactNamePlaceholder:"كيف تفضّل أن أخاطبك؟", contactMessagePlaceholder:"أضف بعض السياق حول ما تفكر فيه…",
    contactSending:"جارٍ إرسال رسالتك…", contactSent:"تم إرسال رسالتك. شكراً لك.", contactFallback:"الإرسال المباشر غير متاح حالياً. جارٍ فتح تطبيق البريد.",
    contactPreviewTitle:"رسالتك بدأت تتشكّل.", contactPreviewDesc:"أضف التفاصيل الأخيرة ثم جهّز رسالتك للإرسال.", contactPreviewFollowing:"أنا أتابع معك.", contactPreviewStart:"محادثة جيدة تبدأ من هنا.", contactPreviewAdd:"أضف التفاصيل الأخيرة ثم جهّز الرسالة.", contactPreviewSmall:"ملاحظة قصيرة تكفي لبدء الحوار.",
    actionOpenProject:"فتح المشروع", actionLiveDemo:"عرض مباشر", actionSourceCode:"الكود المصدري", actionPresentation:"العرض التقديمي", actionDemoVideo:"فيديو توضيحي", actionExploreRole:"استكشف تفاصيل الدور", actionViewExperience:"عرض الخبرة المهنية بالتفصيل", actionReadSource:"قراءة المصدر الأصلي",
    researchDescription:"مساحة بحث منتقاة تغطي الأنظمة الذكية وتقييم الذكاء الاصطناعي والمرونة التشفيرية. يرتبط كل تحديث بمصدره الأصلي ويتضمن تاريخ النشر.",
    researchEditorialNote:"ملاحظة تحريرية: كُتبت الملخصات لهذا الملف التعريفي؛ أما النتائج الأصلية وتواريخ النشر والادعاءات فتعود إلى الجهات الناشرة المرتبطة. هذه صفحة موجز منتقى وليست وكيلاً بحثياً مباشراً مستقلاً."
  },
  es: {
    methodEyebrow:"Método de trabajo", methodTitle:"De un problema complejo a un sistema funcional.", methodDescription:"Un esquema visual de cómo abordo el trabajo técnico: comprender el entorno existente, planificar, implementar con cuidado y después verificar y documentar. Es una ilustración del portafolio, no una sesión activa de un agente.",
    projectsDescription:"Una selección de desarrollos y exploraciones independientes en IA cultural, información sanitaria, seguridad de aplicaciones, Web3, seguridad defensiva y eficiencia energética.",
    capabilitiesDescription:"Una combinación práctica de ingeniería, infraestructura y operaciones que conecta la capa de aplicación con las personas y procesos que dependen de ella.",
    impactNote:"Las cifras reflejan la experiencia y los detalles de proyectos incluidos en los CV; no son métricas auditadas de forma independiente. Selecciona una cifra para repetir su animación.",
    timelineAll:"Todos los hitos", timelineWork:"Trabajo", timelineLearning:"Aprendizaje",
    contactIntro:"Cuéntame en qué estás trabajando, qué te resulta difícil y cómo sería un resultado útil. Me interesan los proyectos con propósito en software, IA, automatización y sistemas.",
    contactNamePlaceholder:"¿Cómo debería dirigirme a ti?", contactMessagePlaceholder:"Cuéntame un poco qué tienes en mente…",
    contactSending:"Enviando tu mensaje…", contactSent:"Tu mensaje se ha enviado. Gracias.", contactFallback:"El envío directo no está configurado. Abriendo tu aplicación de correo.",
    contactPreviewTitle:"Tu mensaje está tomando forma.", contactPreviewDesc:"Añade los últimos detalles y prepara el mensaje.", contactPreviewFollowing:"Estoy siguiendo el hilo.", contactPreviewStart:"Una buena conversación empieza aquí.", contactPreviewAdd:"Añade los últimos detalles y prepara el mensaje.", contactPreviewSmall:"Una nota breve basta para iniciar la conversación.",
    actionOpenProject:"Abrir proyecto", actionLiveDemo:"Demostración en vivo", actionSourceCode:"Código fuente", actionPresentation:"Presentación", actionDemoVideo:"Vídeo de demostración", actionExploreRole:"Explorar los detalles del puesto", actionViewExperience:"Ver la experiencia profesional detallada", actionReadSource:"Leer la fuente original",
    researchDescription:"Una selección de investigaciones sobre sistemas inteligentes, evaluación de IA y resiliencia criptográfica. Cada actualización enlaza con su editor original e incluye la fecha de publicación.",
    researchEditorialNote:"Nota editorial: los resúmenes se han redactado para este portafolio; los hallazgos originales, las fechas y las afirmaciones pertenecen a sus editores. Esta página es un feed curado, no un agente de investigación autónomo en directo."
  },
  fr: {
    methodEyebrow:"Méthode de travail", methodTitle:"D’un problème complexe à un système opérationnel.", methodDescription:"Une représentation visuelle de ma méthode : comprendre l’environnement existant, planifier, mettre en œuvre avec soin, puis vérifier et documenter. Il s’agit d’une illustration du portfolio, pas d’une session d’agent en direct.",
    projectsDescription:"Une sélection de réalisations et d’explorations indépendantes autour de l’IA culturelle, de l’information de santé, de la sécurité applicative, du Web3, de la sécurité défensive et de l’efficacité énergétique.",
    capabilitiesDescription:"Une combinaison concrète d’ingénierie, d’infrastructure et d’expérience opérationnelle, reliant la couche applicative aux personnes et aux processus qui en dépendent.",
    impactNote:"Les chiffres reflètent les expériences et les projets décrits dans les CV ; ils ne constituent pas des indicateurs audités de manière indépendante. Sélectionnez une valeur pour relancer son animation.",
    timelineAll:"Toutes les étapes", timelineWork:"Travail", timelineLearning:"Formation",
    contactIntro:"Parlez-moi de votre projet, de ce qui vous semble difficile et du résultat utile que vous recherchez. Je m’intéresse aux projets réfléchis dans les domaines du logiciel, de l’IA, de l’automatisation et des systèmes.",
    contactNamePlaceholder:"Comment puis-je vous appeler ?", contactMessagePlaceholder:"Donnez un peu de contexte sur votre idée…",
    contactSending:"Envoi de votre message…", contactSent:"Votre message a été envoyé. Merci.", contactFallback:"L’envoi direct n’est pas configuré. Ouverture de votre application de messagerie.",
    contactPreviewTitle:"Votre message prend forme.", contactPreviewDesc:"Ajoutez les derniers détails, puis préparez votre message.", contactPreviewFollowing:"Je vous suis.", contactPreviewStart:"Une bonne conversation commence ici.", contactPreviewAdd:"Ajoutez les derniers détails, puis préparez votre message.", contactPreviewSmall:"Un court message suffit pour lancer la conversation.",
    actionOpenProject:"Ouvrir le projet", actionLiveDemo:"Démo en direct", actionSourceCode:"Code source", actionPresentation:"Présentation", actionDemoVideo:"Vidéo de démonstration", actionExploreRole:"Découvrir le détail du poste", actionViewExperience:"Voir l’expérience professionnelle détaillée", actionReadSource:"Lire la source originale",
    researchDescription:"Une sélection de recherches sur les systèmes intelligents, l’évaluation de l’IA et la résilience cryptographique. Chaque actualité renvoie à son éditeur d’origine et indique sa date de publication.",
    researchEditorialNote:"Note éditoriale : les résumés sont rédigés pour ce portfolio ; les résultats, dates et affirmations d’origine appartiennent aux éditeurs cités. Cette page est un fil sélectionné, pas un agent de recherche autonome en direct."
  },
  pt: {
    methodEyebrow:"Método de trabalho", methodTitle:"De um problema complexo a um sistema funcional.", methodDescription:"Uma representação visual de como abordo o trabalho técnico: compreender o ambiente atual, planejar, implementar com cuidado e depois verificar e documentar. É uma ilustração do portfólio, não uma sessão ativa de agente.",
    projectsDescription:"Uma seleção de projetos e explorações independentes em IA cultural, informação de saúde, segurança de aplicações, Web3, segurança defensiva e eficiência energética.",
    capabilitiesDescription:"Uma combinação prática de engenharia, infraestrutura e experiência operacional, conectando a camada da aplicação às pessoas e aos processos que dependem dela.",
    impactNote:"Os números refletem experiências e detalhes de projetos informados nos CVs; não são métricas auditadas de forma independente. Selecione um indicador para repetir sua animação.",
    timelineAll:"Todos os marcos", timelineWork:"Trabalho", timelineLearning:"Aprendizagem",
    contactIntro:"Conte-me no que está trabalhando, o que parece difícil e qual seria um resultado útil. Tenho interesse em projetos relevantes de software, IA, automação e sistemas.",
    contactNamePlaceholder:"Como devo chamar você?", contactMessagePlaceholder:"Conte um pouco sobre o que tem em mente…",
    contactSending:"Enviando sua mensagem…", contactSent:"Sua mensagem foi enviada. Obrigado.", contactFallback:"O envio direto não está configurado. Abrindo seu aplicativo de e-mail.",
    contactPreviewTitle:"Sua mensagem está tomando forma.", contactPreviewDesc:"Adicione os detalhes finais e prepare a mensagem.", contactPreviewFollowing:"Estou acompanhando.", contactPreviewStart:"Uma boa conversa começa aqui.", contactPreviewAdd:"Adicione os detalhes finais e prepare a mensagem.", contactPreviewSmall:"Uma nota breve já inicia a conversa.",
    actionOpenProject:"Abrir projeto", actionLiveDemo:"Demonstração ao vivo", actionSourceCode:"Código-fonte", actionPresentation:"Apresentação", actionDemoVideo:"Vídeo de demonstração", actionExploreRole:"Explorar detalhes da função", actionViewExperience:"Ver experiência profissional detalhada", actionReadSource:"Ler a fonte original",
    researchDescription:"Uma seleção de pesquisas sobre sistemas inteligentes, avaliação de IA e resiliência criptográfica. Cada atualização aponta para o editor original e informa a data de publicação.",
    researchEditorialNote:"Nota editorial: os resumos foram escritos para este portfólio; descobertas, datas e afirmações originais pertencem aos editores vinculados. Esta página é um feed selecionado, não um agente de pesquisa autônomo em tempo real."
  },
  ko: {
    methodEyebrow:"작업 방식", methodTitle:"복잡한 문제에서 작동하는 시스템으로.", methodDescription:"기술 업무를 진행하는 방식을 시각화한 개념도입니다. 현재 환경을 이해하고, 계획을 세우고, 신중하게 구현한 뒤 검증하고 문서화합니다. 실제 에이전트 세션이 아닌 포트폴리오용 설명 이미지입니다.",
    projectsDescription:"문화 분야 AI, 건강 정보, 애플리케이션 보안, Web3, 방어 보안 및 에너지 효율 시스템에 관한 독립 프로젝트와 탐구를 소개합니다.",
    capabilitiesDescription:"엔지니어링, 인프라 및 운영 경험을 결합해 애플리케이션 계층과 이를 사용하는 사람 및 프로세스를 연결합니다.",
    impactNote:"수치는 CV와 프로젝트 자료에 제공된 경험과 세부 내용을 반영하며 독립적으로 감사된 지표는 아닙니다. 지표를 선택하면 숫자 애니메이션을 다시 재생합니다.",
    timelineAll:"전체 이력", timelineWork:"업무", timelineLearning:"학습",
    contactIntro:"현재 진행 중인 일, 어려운 점, 원하는 결과를 알려주세요. 소프트웨어, AI, 자동화 및 시스템 분야의 의미 있는 작업에 관심이 있습니다.",
    contactNamePlaceholder:"어떻게 불러드리면 될까요?", contactMessagePlaceholder:"생각하고 계신 내용을 간단히 알려주세요…",
    contactSending:"메시지를 보내는 중…", contactSent:"메시지가 전송되었습니다. 감사합니다.", contactFallback:"직접 전송을 사용할 수 없어 이메일 앱을 엽니다.",
    contactPreviewTitle:"메시지가 구체화되고 있습니다.", contactPreviewDesc:"마지막 세부 내용을 추가한 다음 메시지를 준비하세요.", contactPreviewFollowing:"내용을 확인하고 있습니다.", contactPreviewStart:"좋은 대화는 여기서 시작됩니다.", contactPreviewAdd:"마지막 세부 내용을 추가한 다음 메시지를 준비하세요.", contactPreviewSmall:"짧은 메모만으로도 대화를 시작할 수 있습니다.",
    actionOpenProject:"프로젝트 열기", actionLiveDemo:"라이브 데모", actionSourceCode:"소스 코드", actionPresentation:"프레젠테이션", actionDemoVideo:"데모 영상", actionExploreRole:"직무 상세 보기", actionViewExperience:"상세 경력 보기", actionReadSource:"원문 읽기",
    researchDescription:"지능형 시스템, AI 평가 및 암호 기술의 회복탄력성에 관한 선별 연구 자료입니다. 각 업데이트는 원문 게시처와 발행일로 연결됩니다.",
    researchEditorialNote:"편집자 주: 요약은 이 포트폴리오를 위해 작성되었으며, 원래의 연구 결과와 발행일 및 주장은 연결된 게시처에 속합니다. 이 페이지는 선별된 피드이며 자율 실시간 연구 에이전트가 아닙니다."
  },
  de: {
    methodEyebrow:"Arbeitsweise", methodTitle:"Vom komplexen Problem zum funktionierenden System.", methodDescription:"Eine visuelle Darstellung meines technischen Vorgehens: die bestehende Umgebung verstehen, planen, sorgfältig umsetzen und anschließend prüfen und dokumentieren. Dies ist eine Portfolio-Illustration und keine laufende Agentensitzung.",
    projectsDescription:"Eine Auswahl unabhängiger Entwicklungen und Erkundungen zu kultureller KI, Gesundheitsinformationen, Anwendungssicherheit, Web3, defensiver Sicherheit und Energieeffizienz.",
    capabilitiesDescription:"Eine praktische Verbindung aus Engineering, Infrastruktur und Betriebserfahrung, die die Anwendungsebene mit den Menschen und Prozessen verbindet, die darauf angewiesen sind.",
    impactNote:"Die Zahlen spiegeln die in den Lebensläufen angegebenen Erfahrungen und Projektdetails wider; sie sind keine unabhängig geprüften Kennzahlen. Wählen Sie einen Wert, um die Zählanimation erneut abzuspielen.",
    timelineAll:"Alle Meilensteine", timelineWork:"Arbeit", timelineLearning:"Lernen",
    contactIntro:"Erzählen Sie mir, woran Sie arbeiten, was schwierig ist und wie ein hilfreiches Ergebnis aussehen würde. Mich interessieren durchdachte Aufgaben in Software, KI, Automatisierung und Systemen.",
    contactNamePlaceholder:"Wie darf ich Sie ansprechen?", contactMessagePlaceholder:"Geben Sie mir etwas Kontext zu Ihrer Idee …",
    contactSending:"Ihre Nachricht wird gesendet …", contactSent:"Ihre Nachricht wurde gesendet. Vielen Dank.", contactFallback:"Direkter Versand ist nicht eingerichtet. Ihre E-Mail-App wird geöffnet.",
    contactPreviewTitle:"Ihre Nachricht nimmt Gestalt an.", contactPreviewDesc:"Ergänzen Sie die letzten Details und bereiten Sie die Nachricht vor.", contactPreviewFollowing:"Ich folge Ihren Angaben.", contactPreviewStart:"Ein gutes Gespräch beginnt hier.", contactPreviewAdd:"Ergänzen Sie die letzten Details und bereiten Sie die Nachricht vor.", contactPreviewSmall:"Eine kurze Nachricht reicht für den Anfang.",
    actionOpenProject:"Projekt öffnen", actionLiveDemo:"Live-Demo", actionSourceCode:"Quellcode", actionPresentation:"Präsentation", actionDemoVideo:"Demo-Video", actionExploreRole:"Details zur Rolle ansehen", actionViewExperience:"Detaillierte Berufserfahrung ansehen", actionReadSource:"Originalquelle lesen",
    researchDescription:"Eine kuratierte Rechercheauswahl zu intelligenten Systemen, KI-Evaluierung und kryptografischer Resilienz. Jede Aktualisierung verweist auf den Originalverlag und nennt das Veröffentlichungsdatum.",
    researchEditorialNote:"Redaktioneller Hinweis: Die Zusammenfassungen wurden für dieses Portfolio verfasst; Originalergebnisse, Veröffentlichungsdaten und Aussagen gehören den verlinkten Herausgebern. Diese Seite ist ein kuratierter Feed und kein autonomer Live-Rechercheagent."
  },
  hi: {
    methodEyebrow:"काम करने का तरीका", methodTitle:"जटिल समस्या से काम करने वाले सिस्टम तक।", methodDescription:"तकनीकी काम के प्रति मेरे दृष्टिकोण का दृश्य रूप: मौजूदा माहौल को समझना, योजना बनाना, सावधानी से लागू करना, फिर जाँच और दस्तावेज़ तैयार करना। यह पोर्टफोलियो का चित्रण है, कोई लाइव एजेंट सत्र नहीं।",
    projectsDescription:"सांस्कृतिक AI, स्वास्थ्य जानकारी, एप्लिकेशन सुरक्षा, Web3, रक्षात्मक सुरक्षा और ऊर्जा दक्षता प्रणालियों से जुड़े स्वतंत्र निर्माण और प्रयोग।",
    capabilitiesDescription:"इंजीनियरिंग, इन्फ्रास्ट्रक्चर और संचालन के अनुभव का व्यावहारिक मेल, जो एप्लिकेशन परत को उस पर निर्भर लोगों और प्रक्रियाओं से जोड़ता है।",
    impactNote:"आँकड़े CV और परियोजना विवरणों में दी गई जानकारी पर आधारित हैं; ये स्वतंत्र रूप से ऑडिट किए गए मानक नहीं हैं। किसी भी आँकड़े को चुनकर उसकी गिनती का एनीमेशन दोबारा चलाएँ।",
    timelineAll:"सभी पड़ाव", timelineWork:"कार्य", timelineLearning:"सीखना",
    contactIntro:"बताएँ कि आप किस पर काम कर रहे हैं, क्या कठिन लग रहा है और उपयोगी परिणाम कैसा होगा। मुझे सॉफ़्टवेयर, AI, ऑटोमेशन और सिस्टम से जुड़े सार्थक काम में रुचि है।",
    contactNamePlaceholder:"मैं आपको किस नाम से संबोधित करूँ?", contactMessagePlaceholder:"अपने विचार के बारे में थोड़ा संदर्भ दें…",
    contactSending:"आपका संदेश भेजा जा रहा है…", contactSent:"आपका संदेश भेज दिया गया है। धन्यवाद।", contactFallback:"सीधा संदेश भेजना अभी उपलब्ध नहीं है। आपका ईमेल ऐप खोला जा रहा है।",
    contactPreviewTitle:"आपका संदेश आकार ले रहा है।", contactPreviewDesc:"अंतिम विवरण जोड़ें, फिर संदेश तैयार करें।", contactPreviewFollowing:"मैं आपकी बात समझ रहा हूँ।", contactPreviewStart:"अच्छी बातचीत यहीं से शुरू होती है।", contactPreviewAdd:"अंतिम विवरण जोड़ें, फिर संदेश तैयार करें।", contactPreviewSmall:"बातचीत शुरू करने के लिए एक छोटा संदेश काफी है।",
    actionOpenProject:"प्रोजेक्ट खोलें", actionLiveDemo:"लाइव डेमो", actionSourceCode:"सोर्स कोड", actionPresentation:"प्रस्तुति", actionDemoVideo:"डेमो वीडियो", actionExploreRole:"भूमिका का विवरण देखें", actionViewExperience:"विस्तृत कार्य अनुभव देखें", actionReadSource:"मूल स्रोत पढ़ें",
    researchDescription:"बुद्धिमान प्रणालियों, AI मूल्यांकन और क्रिप्टोग्राफ़िक मजबूती पर चुनी हुई शोध सामग्री। हर अपडेट मूल प्रकाशक से जुड़ा है और उसमें प्रकाशन तिथि दी गई है।",
    researchEditorialNote:"संपादकीय टिप्पणी: सारांश इस पोर्टफोलियो के लिए लिखे गए हैं; मूल निष्कर्ष, प्रकाशन तिथियाँ और दावे संबंधित प्रकाशकों के हैं। यह चुनी हुई सामग्री का फ़ीड है, स्वायत्त लाइव शोध एजेंट नहीं।"
  },
  it: {
    methodEyebrow:"Metodo di lavoro", methodTitle:"Da un problema complesso a un sistema funzionante.", methodDescription:"Una rappresentazione visiva del mio approccio al lavoro tecnico: comprendere l’ambiente esistente, pianificare, implementare con attenzione, quindi verificare e documentare. È un’illustrazione del portfolio, non una sessione attiva di un agente.",
    projectsDescription:"Una selezione di progetti ed esplorazioni indipendenti su IA culturale, informazioni sanitarie, sicurezza delle applicazioni, Web3, sicurezza difensiva ed efficienza energetica.",
    capabilitiesDescription:"Un mix concreto di ingegneria, infrastruttura ed esperienza operativa che collega il livello applicativo alle persone e ai processi che ne dipendono.",
    impactNote:"I dati riflettono le esperienze e i dettagli dei progetti indicati nei CV; non sono metriche verificate in modo indipendente. Seleziona un valore per riprodurre l’animazione del conteggio.",
    timelineAll:"Tutte le tappe", timelineWork:"Lavoro", timelineLearning:"Formazione",
    contactIntro:"Raccontami a cosa stai lavorando, cosa trovi difficile e quale sarebbe un risultato utile. Mi interessano progetti significativi in software, IA, automazione e sistemi.",
    contactNamePlaceholder:"Come preferisci che ti chiami?", contactMessagePlaceholder:"Aggiungi qualche dettaglio su ciò che hai in mente…",
    contactSending:"Invio del messaggio…", contactSent:"Il messaggio è stato inviato. Grazie.", contactFallback:"L’invio diretto non è configurato. Apertura dell’app di posta.",
    contactPreviewTitle:"Il tuo messaggio sta prendendo forma.", contactPreviewDesc:"Aggiungi gli ultimi dettagli e prepara il messaggio.", contactPreviewFollowing:"Sto seguendo.", contactPreviewStart:"Una buona conversazione inizia qui.", contactPreviewAdd:"Aggiungi gli ultimi dettagli e prepara il messaggio.", contactPreviewSmall:"Basta una breve nota per iniziare la conversazione.",
    actionOpenProject:"Apri progetto", actionLiveDemo:"Demo dal vivo", actionSourceCode:"Codice sorgente", actionPresentation:"Presentazione", actionDemoVideo:"Video dimostrativo", actionExploreRole:"Esplora i dettagli del ruolo", actionViewExperience:"Visualizza l’esperienza professionale completa", actionReadSource:"Leggi la fonte originale",
    researchDescription:"Una selezione di ricerche su sistemi intelligenti, valutazione dell’IA e resilienza crittografica. Ogni aggiornamento rimanda all’editore originale e riporta la data di pubblicazione.",
    researchEditorialNote:"Nota editoriale: i riepiloghi sono stati scritti per questo portfolio; risultati originali, date di pubblicazione e affermazioni appartengono agli editori collegati. Questa pagina è un feed selezionato, non un agente di ricerca autonomo in tempo reale."
  }
};

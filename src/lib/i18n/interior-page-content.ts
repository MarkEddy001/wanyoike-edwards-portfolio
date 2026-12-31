import type { Locale } from "./locales";

type Service = { title: string; description: string; areas: string[] };
type Stage = { title: string; body: string };
type Lesson = { title: string; body: string };
type InteriorCopy = {
  services: {
    title: string; eyebrow: string; description: string; items: Service[];
    collaboration: string; question: string; invitation: string; discuss: string; projects: string;
  };
  story: {
    title: string; eyebrow: string; description: string; framework: string;
    application: string; styling: string; structure: string; lessons: string;
    stages: Stage[]; decisions: Lesson[]; status: string; statusBody: string;
  };
};

const en: InteriorCopy = {
  services: {
    title: "Engineering practical systems for real operational needs.",
    eyebrow: "Capabilities · Services",
    description: "I work across software engineering, AI-enabled automation and ICT operations. The focus is on useful outcomes, clear technical decisions and systems that can be understood and maintained.",
    items: [
      { title: "Software Engineering", description: "Design and development of practical web applications, APIs and digital products, with attention to maintainability, usability and dependable implementation.", areas: ["Full-stack web applications", "Backend and API development", "Authentication and access control", "Technical integration"] },
      { title: "AI & Workflow Automation", description: "Applying AI and automation to reduce repetitive work, connect information and support human decision-making with controlled tool access.", areas: ["AI-assisted workflows", "Agent and tool-access prototypes", "Process automation", "Research and data workflows"] },
      { title: "ICT Infrastructure & Support", description: "Practical support for business technology environments, including troubleshooting, user support and core infrastructure operations.", areas: ["Systems and desktop support", "Network troubleshooting", "Directory and infrastructure fundamentals", "Documentation and user guidance"] },
      { title: "Security & Technical Assurance", description: "Security-conscious implementation and defensive technical assessment, with clear scope, permission and reporting.", areas: ["Secure application foundations", "Access-control reviews", "Defensive security lab development", "Technical documentation"] }
    ],
    collaboration: "Working together", question: "Have a project or technical challenge to discuss?",
    invitation: "Share the problem, the intended outcome and any existing constraints. We can establish a realistic scope before deciding on an implementation.",
    discuss: "Discuss a project", projects: "Explore projects"
  },
  story: {
    title: "Building a portfolio as a working software product.",
    eyebrow: "Engineering notes · Portfolio case study",
    description: "This project is more than a collection of profile sections. It is an evolving application shaped by architecture, content strategy, internationalization, quality checks and deployment decisions.",
    framework: "Framework", application: "Application", styling: "Styling",
    structure: "How the work is structured", lessons: "Engineering decisions and lessons",
    stages: [
      { title: "01 · Foundation", body: "The portfolio is built with Next.js, React, TypeScript and Tailwind CSS. The application uses a locale-based route structure and shared components to keep the experience consistent." },
      { title: "02 · Content and architecture", body: "Professional experience, capabilities, credentials and project information are organized into reusable data and content modules instead of being scattered across unrelated page components." },
      { title: "03 · Internationalization", body: "The site supports English, Simplified Chinese, Japanese, Arabic, Spanish, French, Portuguese, Korean, German, Hindi and Italian. Shared interface content is localized; some detailed project and experience narratives remain in English." },
      { title: "04 · Search and discoverability", body: "The project includes locale-aware metadata helpers, sitemap and robots support. Page titles, descriptions and routes are part of the technical foundation rather than an afterthought." },
      { title: "05 · Quality and delivery", body: "TypeScript checks, translation validation, production builds and preview deployment checks form the verification workflow. Changes are developed on a dedicated redesign branch before any production release." }
    ],
    decisions: [
      { title: "Consistency matters", body: "Shared components and structured content make it easier to maintain a coherent experience across routes and languages." },
      { title: "Rendering must be deterministic", body: "Interactive visual elements need stable server and browser output. Numeric precision and hydration behaviour are part of quality work." },
      { title: "Evidence over claims", body: "Projects are described according to their actual state: deployed application, prototype, repository demonstration or early concept." },
      { title: "Preview before production", body: "A successful build is not the end of verification. Routes, layout, responsive behaviour and browser rendering must also be checked." }
    ],
    status: "Current project status",
    statusBody: "This portfolio is an active engineering project. The implementation, testing and deployment process is ongoing; this page documents the architecture and intended quality workflow without claiming that unverified deployment or delivery steps are complete."
  }
};

const translations: Partial<Record<Locale, InteriorCopy>> = {
  "zh-CN": {
    services: {
      title: "为真实运营需求构建实用系统。", eyebrow: "能力 · 服务",
      description: "我的工作涵盖软件工程、人工智能自动化和信息通信技术运营，重点是实用成果、清晰的技术决策，以及易于理解和维护的系统。",
      items: [
        { title: "软件工程", description: "设计和开发实用的 Web 应用、API 与数字产品，注重可维护性、易用性和可靠实现。", areas: ["全栈 Web 应用", "后端与 API 开发", "身份验证与访问控制", "技术集成"] },
        { title: "人工智能与工作流自动化", description: "运用人工智能和自动化减少重复工作、连接信息，并通过受控工具访问支持人工决策。", areas: ["AI 辅助工作流", "智能代理与工具访问原型", "流程自动化", "研究与数据工作流"] },
        { title: "ICT 基础设施与支持", description: "为企业技术环境提供实际支持，包括故障排查、用户支持和核心基础设施运营。", areas: ["系统与桌面支持", "网络故障排查", "目录服务与基础设施基础", "文档与用户指导"] },
        { title: "安全与技术保障", description: "以安全为导向的实施和防御性技术评估，明确范围、授权和报告。", areas: ["安全应用基础", "访问控制审查", "防御性安全实验室开发", "技术文档"] }
      ],
      collaboration: "合作方式", question: "有项目或技术挑战想要讨论吗？", invitation: "请分享问题、预期成果和现有约束。在确定实施方案前，我们可以先明确合理的工作范围。", discuss: "讨论项目", projects: "查看项目"
    },
    story: {
      title: "将作品集构建为真正运行的软件产品。", eyebrow: "工程笔记 · 作品集案例研究",
      description: "这个项目不只是个人资料页面的集合，而是一个持续演进的应用，由架构、内容策略、国际化、质量检查和部署决策共同塑造。",
      framework: "框架", application: "应用技术", styling: "样式技术", structure: "项目如何组织", lessons: "工程决策与经验",
      stages: [
        { title: "01 · 基础架构", body: "作品集使用 Next.js、React、TypeScript 和 Tailwind CSS 构建。应用采用基于语言区域的路由结构和共享组件，以保持一致的体验。" },
        { title: "02 · 内容与架构", body: "职业经历、能力、资历和项目信息被组织为可复用的数据与内容模块，而不是分散在互不相关的页面组件中。" },
        { title: "03 · 国际化", body: "网站支持英语、简体中文、日语、阿拉伯语、西班牙语、法语、葡萄牙语、韩语、德语、印地语和意大利语。共享界面内容已本地化；部分详细项目和经历叙述仍为英语。" },
        { title: "04 · 搜索与可发现性", body: "项目包含适配语言区域的元数据工具、站点地图和 robots 支持。页面标题、描述和路由都是技术基础的一部分。" },
        { title: "05 · 质量与交付", body: "TypeScript 检查、翻译验证、生产构建和预览部署检查共同构成验证流程。任何生产发布前，变更都会先在专用 redesign 分支开发。" }
      ],
      decisions: [
        { title: "一致性很重要", body: "共享组件和结构化内容有助于在不同路由和语言之间保持连贯体验。" },
        { title: "渲染必须确定", body: "交互式视觉元素需要稳定的服务器端和浏览器端输出。数值精度和 hydration 行为也是质量工作的一部分。" },
        { title: "以证据为依据", body: "项目描述遵循实际状态：已部署应用、原型、代码库演示或早期概念。" },
        { title: "先预览，再发布", body: "构建成功并不代表验证结束，还需要检查路由、布局、响应式行为和浏览器渲染。" }
      ],
      status: "当前项目状态", statusBody: "这个作品集仍是一个持续进行的工程项目。实现、测试和部署流程仍在推进；本页记录架构和预期质量流程，不会将未经验证的部署或交付步骤描述为已完成。"
    }
  },
  ja: {
    services: {
      title: "実際の業務課題に応えるシステムを構築します。", eyebrow: "対応領域 · サービス",
      description: "ソフトウェア開発、AIを活用した自動化、ICT運用に取り組みます。実用的な成果、明確な技術判断、理解しやすく保守できるシステムを重視します。",
      items: [
        { title: "ソフトウェア開発", description: "保守性、使いやすさ、確実な実装を重視し、実用的なWebアプリ、API、デジタル製品を設計・開発します。", areas: ["フルスタックWebアプリ", "バックエンド・API開発", "認証とアクセス制御", "技術統合"] },
        { title: "AI・ワークフロー自動化", description: "AIと自動化で反復作業を減らし、情報をつなぎ、制御されたツールアクセスで人の意思決定を支援します。", areas: ["AI支援ワークフロー", "エージェント・ツールアクセスの試作", "業務プロセス自動化", "調査・データワークフロー"] },
        { title: "ICTインフラ・サポート", description: "トラブルシューティング、ユーザー支援、基盤運用など、企業の技術環境を実務的に支援します。", areas: ["システム・デスクトップサポート", "ネットワーク障害対応", "ディレクトリ・インフラ基礎", "文書作成とユーザー案内"] },
        { title: "セキュリティ・技術保証", description: "範囲、権限、報告を明確にしたセキュリティ重視の実装と防御的な技術評価を行います。", areas: ["安全なアプリケーション基盤", "アクセス制御レビュー", "防御的セキュリティラボ開発", "技術文書"] }
      ],
      collaboration: "協業について", question: "相談したいプロジェクトや技術課題はありますか？", invitation: "課題、目指す成果、既存の制約をお聞かせください。実装を決める前に、現実的な範囲を整理できます。", discuss: "プロジェクトを相談", projects: "プロジェクトを見る"
    },
    story: {
      title: "ポートフォリオを実際に動くソフトウェア製品として構築する。", eyebrow: "エンジニアリングノート · ポートフォリオ事例",
      description: "これはプロフィール欄の集合ではありません。アーキテクチャ、コンテンツ戦略、多言語化、品質確認、デプロイ判断によって進化するアプリケーションです。",
      framework: "フレームワーク", application: "アプリケーション", styling: "スタイリング", structure: "開発の構成", lessons: "技術的な判断と学び",
      stages: [
        { title: "01 · 基盤", body: "Next.js、React、TypeScript、Tailwind CSSで構築しています。言語別ルート構成と共有コンポーネントにより、一貫した体験を保ちます。" },
        { title: "02 · コンテンツと設計", body: "職務経験、能力、資格、プロジェクト情報を再利用可能なデータ・コンテンツモジュールに整理し、ページ間の重複を抑えています。" },
        { title: "03 · 多言語対応", body: "英語、簡体字中国語、日本語、アラビア語、スペイン語、フランス語、ポルトガル語、韓国語、ドイツ語、ヒンディー語、イタリア語に対応します。共通UIは翻訳され、一部の詳細なプロジェクト・職歴説明は英語です。" },
        { title: "04 · 検索と発見性", body: "言語別メタデータ、サイトマップ、robots対応を備えています。ページタイトル、説明、ルートも技術基盤の一部です。" },
        { title: "05 · 品質とリリース", body: "TypeScript検査、翻訳検証、本番ビルド、プレビュー確認を検証工程としています。本番公開前の変更は専用の redesign ブランチで進めます。" }
      ],
      decisions: [
        { title: "一貫性を保つ", body: "共有コンポーネントと構造化コンテンツにより、ルートや言語をまたいだ一貫性を維持しやすくなります。" },
        { title: "描画の再現性", body: "インタラクティブな表示はサーバーとブラウザーで安定した出力が必要です。数値精度や hydration の挙動も品質の一部です。" },
        { title: "主張より証拠", body: "プロジェクトは実際の状態、つまり公開済みアプリ、試作品、リポジトリのデモ、初期コンセプトに応じて説明します。" },
        { title: "本番前にプレビュー", body: "ビルド成功だけでは検証は終わりません。ルート、レイアウト、レスポンシブ動作、ブラウザー表示も確認します。" }
      ],
      status: "現在のプロジェクト状況", statusBody: "このポートフォリオは現在も開発中です。実装、テスト、デプロイの工程は継続しており、未確認の公開や納品を完了済みとは記載せず、設計と品質方針を説明しています。"
    }
  },
  ar: {
    services: {
      title: "هندسة أنظمة عملية لتلبية احتياجات التشغيل الحقيقية.", eyebrow: "القدرات · الخدمات",
      description: "أعمل في هندسة البرمجيات والأتمتة المدعومة بالذكاء الاصطناعي وعمليات تقنية المعلومات والاتصالات. أركز على النتائج المفيدة والقرارات التقنية الواضحة والأنظمة القابلة للفهم والصيانة.",
      items: [
        { title: "هندسة البرمجيات", description: "تصميم وتطوير تطبيقات ويب وواجهات API ومنتجات رقمية عملية، مع الاهتمام بسهولة الصيانة والاستخدام وموثوقية التنفيذ.", areas: ["تطبيقات ويب متكاملة", "تطوير الواجهات الخلفية وواجهات API", "المصادقة والتحكم في الوصول", "التكامل التقني"] },
        { title: "الذكاء الاصطناعي وأتمتة سير العمل", description: "استخدام الذكاء الاصطناعي والأتمتة لتقليل الأعمال المتكررة وربط المعلومات ودعم القرار البشري مع ضبط صلاحيات الأدوات.", areas: ["سير عمل بمساعدة الذكاء الاصطناعي", "نماذج أولية للوكلاء وصلاحيات الأدوات", "أتمتة العمليات", "سير عمل البحث والبيانات"] },
        { title: "البنية التحتية والدعم التقني", description: "دعم عملي لبيئات تقنية الأعمال، بما في ذلك استكشاف الأعطال ودعم المستخدمين وتشغيل البنية التحتية الأساسية.", areas: ["دعم الأنظمة وأجهزة المستخدمين", "استكشاف أعطال الشبكات", "أساسيات الدليل والبنية التحتية", "التوثيق وإرشاد المستخدمين"] },
        { title: "الأمن والضمان التقني", description: "تنفيذ يراعي الأمن وتقييم تقني دفاعي مع تحديد واضح للنطاق والصلاحيات والتقارير.", areas: ["أسس التطبيقات الآمنة", "مراجعة التحكم في الوصول", "تطوير مختبرات الأمن الدفاعي", "التوثيق التقني"] }
      ],
      collaboration: "آلية التعاون", question: "هل لديك مشروع أو تحدٍ تقني ترغب في مناقشته؟", invitation: "شارك المشكلة والنتيجة المطلوبة وأي قيود قائمة. يمكننا تحديد نطاق واقعي قبل اختيار طريقة التنفيذ.", discuss: "ناقش مشروعاً", projects: "استكشف المشاريع"
    },
    story: {
      title: "بناء معرض الأعمال كمنتج برمجي قيد التشغيل.", eyebrow: "ملاحظات هندسية · دراسة حالة للمعرض",
      description: "هذا المشروع أكثر من مجموعة أقسام تعريفية؛ إنه تطبيق متطور تشكّله البنية والتخطيط للمحتوى والتدويل وفحوص الجودة وقرارات النشر.",
      framework: "إطار العمل", application: "التطبيق", styling: "التنسيق", structure: "كيفية تنظيم العمل", lessons: "قرارات ودروس هندسية",
      stages: [
        { title: "01 · الأساس", body: "بُني المعرض باستخدام Next.js وReact وTypeScript وTailwind CSS. ويستخدم التطبيق مسارات تعتمد على اللغة ومكونات مشتركة للحفاظ على تجربة متسقة." },
        { title: "02 · المحتوى والبنية", body: "نُظمت الخبرات والقدرات والمؤهلات ومعلومات المشاريع في وحدات بيانات ومحتوى قابلة لإعادة الاستخدام بدلاً من توزيعها على مكونات صفحات منفصلة." },
        { title: "03 · التدويل", body: "يدعم الموقع الإنجليزية والصينية المبسطة واليابانية والعربية والإسبانية والفرنسية والبرتغالية والكورية والألمانية والهندية والإيطالية. تُترجم عناصر الواجهة المشتركة، بينما تظل بعض روايات المشاريع والخبرات التفصيلية بالإنجليزية." },
        { title: "04 · البحث وسهولة الاكتشاف", body: "يتضمن المشروع أدوات بيانات وصفية تراعي اللغة ودعماً لخريطة الموقع وملف robots. عناوين الصفحات وأوصافها ومساراتها جزء من الأساس التقني." },
        { title: "05 · الجودة والتسليم", body: "تشكل فحوص TypeScript والتحقق من الترجمات وبناء الإنتاج وفحوص المعاينة سير عمل التحقق. تُطوّر التغييرات في فرع redesign مخصص قبل أي إصدار إنتاجي." }
      ],
      decisions: [
        { title: "الاتساق مهم", body: "تسهّل المكونات المشتركة والمحتوى المنظم الحفاظ على تجربة متماسكة عبر المسارات واللغات." },
        { title: "يجب أن يكون العرض حتمياً", body: "تحتاج العناصر التفاعلية إلى مخرجات مستقرة على الخادم والمتصفح. دقة الأرقام وسلوك hydration جزء من جودة العمل." },
        { title: "الدليل قبل الادعاء", body: "توصف المشاريع وفق حالتها الفعلية: تطبيق منشور أو نموذج أولي أو عرض للمستودع أو مفهوم أولي." },
        { title: "المعاينة قبل الإنتاج", body: "نجاح البناء ليس نهاية التحقق؛ يجب أيضاً فحص المسارات والتخطيط والاستجابة وعرض المتصفح." }
      ],
      status: "حالة المشروع الحالية", statusBody: "هذا المعرض مشروع هندسي نشط. لا تزال مراحل التنفيذ والاختبار والنشر مستمرة؛ وتوثق هذه الصفحة البنية وسير الجودة المقصود دون الادعاء باكتمال خطوات نشر أو تسليم لم يتم التحقق منها."
    }
  },
  es: {
    services: {
      title: "Ingeniería de sistemas prácticos para necesidades operativas reales.", eyebrow: "Capacidades · Servicios",
      description: "Trabajo en ingeniería de software, automatización con IA y operaciones de TIC. Me centro en resultados útiles, decisiones técnicas claras y sistemas comprensibles y mantenibles.",
      items: [
        { title: "Ingeniería de software", description: "Diseño y desarrollo de aplicaciones web, API y productos digitales prácticos, con atención al mantenimiento, la usabilidad y una implementación fiable.", areas: ["Aplicaciones web full-stack", "Desarrollo backend y API", "Autenticación y control de acceso", "Integración técnica"] },
        { title: "IA y automatización de flujos", description: "Uso de IA y automatización para reducir tareas repetitivas, conectar información y apoyar decisiones humanas con acceso controlado a herramientas.", areas: ["Flujos asistidos por IA", "Prototipos de agentes y acceso a herramientas", "Automatización de procesos", "Flujos de investigación y datos"] },
        { title: "Infraestructura y soporte TIC", description: "Soporte práctico para entornos tecnológicos empresariales, incluida la resolución de problemas, la asistencia a usuarios y las operaciones de infraestructura.", areas: ["Soporte de sistemas y equipos", "Resolución de problemas de red", "Fundamentos de directorios e infraestructura", "Documentación y orientación al usuario"] },
        { title: "Seguridad y garantía técnica", description: "Implementación con enfoque de seguridad y evaluación técnica defensiva, con alcance, permisos e informes claros.", areas: ["Fundamentos de aplicaciones seguras", "Revisión de controles de acceso", "Desarrollo de laboratorios de seguridad defensiva", "Documentación técnica"] }
      ],
      collaboration: "Colaboración", question: "¿Tienes un proyecto o reto técnico que quieras comentar?", invitation: "Comparte el problema, el resultado esperado y las limitaciones existentes. Podemos definir un alcance realista antes de decidir la implementación.", discuss: "Hablar de un proyecto", projects: "Explorar proyectos"
    },
    story: {
      title: "Construir un portafolio como un producto de software en funcionamiento.", eyebrow: "Notas de ingeniería · Caso del portafolio",
      description: "Este proyecto es más que una colección de secciones de perfil. Es una aplicación en evolución, definida por la arquitectura, la estrategia de contenido, la internacionalización, los controles de calidad y las decisiones de despliegue.",
      framework: "Framework", application: "Aplicación", styling: "Estilos", structure: "Cómo se estructura el trabajo", lessons: "Decisiones y aprendizajes de ingeniería",
      stages: [
        { title: "01 · Fundamentos", body: "El portafolio está construido con Next.js, React, TypeScript y Tailwind CSS. Utiliza rutas por idioma y componentes compartidos para mantener una experiencia coherente." },
        { title: "02 · Contenido y arquitectura", body: "La experiencia profesional, las capacidades, las credenciales y la información de proyectos se organizan en módulos de datos y contenido reutilizables." },
        { title: "03 · Internacionalización", body: "El sitio admite inglés, chino simplificado, japonés, árabe, español, francés, portugués, coreano, alemán, hindi e italiano. La interfaz compartida está localizada; algunos relatos detallados de proyectos y experiencia siguen en inglés." },
        { title: "04 · Búsqueda y visibilidad", body: "El proyecto incluye herramientas de metadatos por idioma y soporte para sitemap y robots. Los títulos, descripciones y rutas forman parte de la base técnica." },
        { title: "05 · Calidad y entrega", body: "Las comprobaciones de TypeScript, la validación de traducciones, las compilaciones de producción y las revisiones de vista previa forman el flujo de verificación. Los cambios se desarrollan en una rama dedicada antes de producción." }
      ],
      decisions: [
        { title: "La coherencia importa", body: "Los componentes compartidos y el contenido estructurado facilitan una experiencia uniforme entre rutas e idiomas." },
        { title: "El renderizado debe ser determinista", body: "Los elementos interactivos necesitan resultados estables en servidor y navegador. La precisión numérica y la hidratación también forman parte de la calidad." },
        { title: "Evidencia antes que afirmaciones", body: "Los proyectos se describen según su estado real: aplicación desplegada, prototipo, demostración del repositorio o concepto inicial." },
        { title: "Vista previa antes de producción", body: "Una compilación correcta no termina la verificación. También hay que revisar rutas, diseño, adaptación a pantallas y renderizado en navegador." }
      ],
      status: "Estado actual del proyecto", statusBody: "Este portafolio es un proyecto de ingeniería activo. La implementación, las pruebas y el despliegue continúan; esta página documenta la arquitectura y el flujo de calidad previsto sin presentar como completados pasos que no se han verificado."
    }
  },
  fr: {
    services: {
      title: "Concevoir des systèmes pratiques pour répondre aux besoins opérationnels réels.", eyebrow: "Compétences · Services",
      description: "J'interviens en ingénierie logicielle, automatisation assistée par l'IA et opérations TIC. Je privilégie les résultats utiles, les décisions techniques claires et les systèmes compréhensibles et maintenables.",
      items: [
        { title: "Ingénierie logicielle", description: "Conception et développement d'applications web, d'API et de produits numériques pratiques, avec une attention portée à la maintenance, à l'ergonomie et à la fiabilité.", areas: ["Applications web full-stack", "Développement backend et API", "Authentification et contrôle d'accès", "Intégration technique"] },
        { title: "IA et automatisation des flux", description: "Utiliser l'IA et l'automatisation pour réduire les tâches répétitives, relier les informations et soutenir la décision humaine avec un accès contrôlé aux outils.", areas: ["Flux de travail assistés par IA", "Prototypes d'agents et d'accès aux outils", "Automatisation des processus", "Flux de recherche et de données"] },
        { title: "Infrastructure et support TIC", description: "Assistance pratique aux environnements technologiques d'entreprise : dépannage, support utilisateur et opérations d'infrastructure.", areas: ["Support systèmes et postes de travail", "Dépannage réseau", "Fondamentaux des annuaires et de l'infrastructure", "Documentation et accompagnement utilisateur"] },
        { title: "Sécurité et assurance technique", description: "Mise en œuvre attentive à la sécurité et évaluation technique défensive, avec un périmètre, des autorisations et des rapports clairement définis.", areas: ["Fondations d'applications sécurisées", "Revue des contrôles d'accès", "Développement de laboratoires de sécurité défensive", "Documentation technique"] }
      ],
      collaboration: "Travailler ensemble", question: "Un projet ou un défi technique à discuter ?", invitation: "Présentez le problème, le résultat attendu et les contraintes existantes. Nous pouvons définir un périmètre réaliste avant de choisir une mise en œuvre.", discuss: "Discuter d'un projet", projects: "Découvrir les projets"
    },
    story: {
      title: "Construire un portfolio comme un véritable produit logiciel.", eyebrow: "Notes d'ingénierie · Étude de cas du portfolio",
      description: "Ce projet dépasse une simple collection de sections de profil. C'est une application évolutive façonnée par l'architecture, la stratégie de contenu, l'internationalisation, les contrôles qualité et les décisions de déploiement.",
      framework: "Framework", application: "Application", styling: "Styles", structure: "Organisation du travail", lessons: "Décisions et enseignements techniques",
      stages: [
        { title: "01 · Fondations", body: "Le portfolio utilise Next.js, React, TypeScript et Tailwind CSS. Des routes par langue et des composants partagés assurent une expérience cohérente." },
        { title: "02 · Contenu et architecture", body: "L'expérience professionnelle, les compétences, les certifications et les projets sont organisés en modules de données et de contenu réutilisables." },
        { title: "03 · Internationalisation", body: "Le site prend en charge l'anglais, le chinois simplifié, le japonais, l'arabe, l'espagnol, le français, le portugais, le coréen, l'allemand, l'hindi et l'italien. L'interface commune est localisée ; certains récits détaillés de projets et d'expérience restent en anglais." },
        { title: "04 · Recherche et visibilité", body: "Le projet comprend des outils de métadonnées par langue ainsi que la prise en charge du sitemap et de robots. Les titres, descriptions et routes font partie du socle technique." },
        { title: "05 · Qualité et livraison", body: "Les vérifications TypeScript, la validation des traductions, les builds de production et les contrôles de prévisualisation composent le processus de vérification. Les changements sont développés sur une branche dédiée avant toute mise en production." }
      ],
      decisions: [
        { title: "La cohérence compte", body: "Les composants partagés et le contenu structuré facilitent une expérience homogène entre les routes et les langues." },
        { title: "Le rendu doit être déterministe", body: "Les éléments interactifs nécessitent une sortie stable côté serveur et navigateur. La précision numérique et l'hydratation font partie de la qualité." },
        { title: "Des preuves plutôt que des affirmations", body: "Les projets sont présentés selon leur état réel : application déployée, prototype, démonstration du dépôt ou concept initial." },
        { title: "Prévisualiser avant la production", body: "Un build réussi ne termine pas la vérification. Il faut aussi contrôler les routes, la mise en page, le responsive et le rendu navigateur." }
      ],
      status: "État actuel du projet", statusBody: "Ce portfolio est un projet d'ingénierie actif. L'implémentation, les tests et le déploiement se poursuivent ; cette page décrit l'architecture et le processus qualité prévu sans prétendre que des étapes non vérifiées sont terminées."
    }
  },
  pt: {
    services: {
      title: "Engenharia de sistemas práticos para necessidades operacionais reais.", eyebrow: "Competências · Serviços",
      description: "Atuo em engenharia de software, automação com IA e operações de TIC. O foco está em resultados úteis, decisões técnicas claras e sistemas compreensíveis e fáceis de manter.",
      items: [
        { title: "Engenharia de software", description: "Conceção e desenvolvimento de aplicações web, APIs e produtos digitais práticos, com atenção à manutenção, usabilidade e implementação fiável.", areas: ["Aplicações web full-stack", "Desenvolvimento backend e API", "Autenticação e controlo de acesso", "Integração técnica"] },
        { title: "IA e automação de fluxos", description: "Aplicação de IA e automação para reduzir tarefas repetitivas, ligar informação e apoiar decisões humanas com acesso controlado a ferramentas.", areas: ["Fluxos de trabalho com apoio de IA", "Protótipos de agentes e acesso a ferramentas", "Automação de processos", "Fluxos de pesquisa e dados"] },
        { title: "Infraestrutura e suporte TIC", description: "Apoio prático a ambientes tecnológicos empresariais, incluindo resolução de problemas, suporte ao utilizador e operações de infraestrutura.", areas: ["Suporte a sistemas e computadores", "Resolução de problemas de rede", "Fundamentos de diretórios e infraestrutura", "Documentação e orientação ao utilizador"] },
        { title: "Segurança e garantia técnica", description: "Implementação orientada à segurança e avaliação técnica defensiva, com âmbito, permissões e relatórios claros.", areas: ["Fundamentos de aplicações seguras", "Revisões de controlo de acesso", "Desenvolvimento de laboratórios de segurança defensiva", "Documentação técnica"] }
      ],
      collaboration: "Trabalhar em conjunto", question: "Tem um projeto ou desafio técnico para discutir?", invitation: "Partilhe o problema, o resultado pretendido e as restrições existentes. Podemos definir um âmbito realista antes de decidir a implementação.", discuss: "Discutir um projeto", projects: "Explorar projetos"
    },
    story: {
      title: "Construir um portefólio como um produto de software funcional.", eyebrow: "Notas de engenharia · Estudo de caso do portefólio",
      description: "Este projeto é mais do que um conjunto de secções de perfil. É uma aplicação em evolução, moldada pela arquitetura, estratégia de conteúdo, internacionalização, verificações de qualidade e decisões de implementação.",
      framework: "Framework", application: "Aplicação", styling: "Estilos", structure: "Como o trabalho está organizado", lessons: "Decisões e aprendizagens de engenharia",
      stages: [
        { title: "01 · Fundação", body: "O portefólio é construído com Next.js, React, TypeScript e Tailwind CSS. Utiliza rotas por idioma e componentes partilhados para manter uma experiência consistente." },
        { title: "02 · Conteúdo e arquitetura", body: "A experiência profissional, competências, credenciais e informação dos projetos estão organizadas em módulos reutilizáveis de dados e conteúdo." },
        { title: "03 · Internacionalização", body: "O site suporta inglês, chinês simplificado, japonês, árabe, espanhol, francês, português, coreano, alemão, hindi e italiano. A interface comum está localizada; algumas narrativas detalhadas de projetos e experiência permanecem em inglês." },
        { title: "04 · Pesquisa e descoberta", body: "O projeto inclui ferramentas de metadados por idioma e suporte para sitemap e robots. Títulos, descrições e rotas fazem parte da base técnica." },
        { title: "05 · Qualidade e entrega", body: "Verificações TypeScript, validação de traduções, builds de produção e verificações de pré-visualização compõem o processo de validação. As alterações são desenvolvidas num ramo dedicado antes de qualquer lançamento em produção." }
      ],
      decisions: [
        { title: "A consistência importa", body: "Componentes partilhados e conteúdo estruturado facilitam uma experiência coerente entre rotas e idiomas." },
        { title: "A renderização deve ser determinística", body: "Elementos interativos precisam de resultados estáveis no servidor e no navegador. A precisão numérica e a hidratação também fazem parte da qualidade." },
        { title: "Evidências acima de afirmações", body: "Os projetos são descritos de acordo com o seu estado real: aplicação publicada, protótipo, demonstração do repositório ou conceito inicial." },
        { title: "Pré-visualizar antes de produção", body: "Um build bem-sucedido não encerra a validação. Também é necessário verificar rotas, layout, comportamento responsivo e renderização no navegador." }
      ],
      status: "Estado atual do projeto", statusBody: "Este portefólio é um projeto de engenharia ativo. A implementação, os testes e a publicação continuam; esta página documenta a arquitetura e o fluxo de qualidade previsto sem afirmar que etapas não verificadas estão concluídas."
    }
  },
  ko: {
    services: {
      title: "실제 운영 요구를 위한 실용적인 시스템 엔지니어링.", eyebrow: "역량 · 서비스",
      description: "소프트웨어 엔지니어링, AI 기반 자동화, ICT 운영을 다룹니다. 실질적인 결과, 명확한 기술적 판단, 이해하고 유지보수할 수 있는 시스템에 집중합니다.",
      items: [
        { title: "소프트웨어 엔지니어링", description: "유지보수성, 사용성, 신뢰할 수 있는 구현을 고려해 실용적인 웹 애플리케이션, API, 디지털 제품을 설계하고 개발합니다.", areas: ["풀스택 웹 애플리케이션", "백엔드 및 API 개발", "인증 및 접근 제어", "기술 통합"] },
        { title: "AI 및 워크플로 자동화", description: "AI와 자동화를 적용해 반복 작업을 줄이고 정보를 연결하며, 통제된 도구 접근으로 사람의 의사결정을 지원합니다.", areas: ["AI 지원 워크플로", "에이전트 및 도구 접근 프로토타입", "프로세스 자동화", "조사 및 데이터 워크플로"] },
        { title: "ICT 인프라 및 지원", description: "문제 해결, 사용자 지원, 핵심 인프라 운영을 포함해 기업 기술 환경을 실무적으로 지원합니다.", areas: ["시스템 및 데스크톱 지원", "네트워크 문제 해결", "디렉터리 및 인프라 기초", "문서화 및 사용자 안내"] },
        { title: "보안 및 기술 보증", description: "범위, 권한, 보고를 명확히 하는 보안 중심 구현과 방어적 기술 평가를 수행합니다.", areas: ["보안 애플리케이션 기반", "접근 제어 검토", "방어 보안 랩 개발", "기술 문서화"] }
      ],
      collaboration: "협업 방식", question: "논의하고 싶은 프로젝트나 기술 과제가 있나요?", invitation: "문제, 기대하는 결과, 기존 제약 조건을 알려주세요. 구현 방식을 정하기 전에 현실적인 범위를 함께 정할 수 있습니다.", discuss: "프로젝트 논의", projects: "프로젝트 살펴보기"
    },
    story: {
      title: "포트폴리오를 실제 작동하는 소프트웨어 제품으로 구축하기.", eyebrow: "엔지니어링 노트 · 포트폴리오 사례",
      description: "이 프로젝트는 프로필 섹션의 모음이 아닙니다. 아키텍처, 콘텐츠 전략, 국제화, 품질 검사, 배포 결정으로 발전하는 애플리케이션입니다.",
      framework: "프레임워크", application: "애플리케이션", styling: "스타일링", structure: "작업 구성 방식", lessons: "엔지니어링 결정과 교훈",
      stages: [
        { title: "01 · 기반", body: "포트폴리오는 Next.js, React, TypeScript, Tailwind CSS로 구축되었습니다. 언어별 경로와 공유 컴포넌트를 사용해 일관된 경험을 유지합니다." },
        { title: "02 · 콘텐츠와 아키텍처", body: "경력, 역량, 자격, 프로젝트 정보는 서로 무관한 페이지 컴포넌트에 흩어지지 않고 재사용 가능한 데이터 및 콘텐츠 모듈로 구성됩니다." },
        { title: "03 · 국제화", body: "사이트는 영어, 중국어 간체, 일본어, 아랍어, 스페인어, 프랑스어, 포르투갈어, 한국어, 독일어, 힌디어, 이탈리아어를 지원합니다. 공통 인터페이스는 현지화되며 일부 상세 프로젝트와 경력 서술은 영어로 남아 있습니다." },
        { title: "04 · 검색 및 검색 가능성", body: "언어별 메타데이터 도구와 사이트맵 및 robots 지원을 포함합니다. 페이지 제목, 설명, 경로는 기술 기반의 일부입니다." },
        { title: "05 · 품질과 전달", body: "TypeScript 검사, 번역 검증, 프로덕션 빌드, 미리보기 검사가 검증 흐름을 구성합니다. 프로덕션 배포 전 변경 사항은 전용 브랜치에서 개발합니다." }
      ],
      decisions: [
        { title: "일관성이 중요합니다", body: "공유 컴포넌트와 구조화된 콘텐츠는 경로와 언어 전반에서 일관된 경험을 유지하도록 돕습니다." },
        { title: "렌더링은 결정적이어야 합니다", body: "인터랙티브 요소는 서버와 브라우저에서 안정적인 출력을 제공해야 합니다. 숫자 정밀도와 hydration 동작도 품질의 일부입니다." },
        { title: "주장보다 증거", body: "프로젝트는 실제 상태에 따라 배포된 애플리케이션, 프로토타입, 저장소 데모 또는 초기 콘셉트로 설명합니다." },
        { title: "프로덕션 전에 미리보기", body: "빌드 성공만으로 검증이 끝나지 않습니다. 경로, 레이아웃, 반응형 동작, 브라우저 렌더링도 확인해야 합니다." }
      ],
      status: "현재 프로젝트 상태", statusBody: "이 포트폴리오는 진행 중인 엔지니어링 프로젝트입니다. 구현, 테스트, 배포가 계속되고 있으며, 이 페이지는 검증되지 않은 배포나 전달 단계를 완료했다고 주장하지 않고 아키텍처와 품질 절차를 설명합니다."
    }
  },
  de: {
    services: {
      title: "Praktische Systeme für reale betriebliche Anforderungen entwickeln.", eyebrow: "Kompetenzen · Leistungen",
      description: "Ich arbeite an der Schnittstelle von Softwareentwicklung, KI-gestützter Automatisierung und ICT-Betrieb. Im Mittelpunkt stehen nützliche Ergebnisse, klare technische Entscheidungen und verständliche, wartbare Systeme.",
      items: [
        { title: "Softwareentwicklung", description: "Entwurf und Entwicklung praktischer Webanwendungen, APIs und digitaler Produkte mit Blick auf Wartbarkeit, Benutzerfreundlichkeit und zuverlässige Umsetzung.", areas: ["Full-Stack-Webanwendungen", "Backend- und API-Entwicklung", "Authentifizierung und Zugriffskontrolle", "Technische Integration"] },
        { title: "KI und Workflow-Automatisierung", description: "KI und Automatisierung reduzieren wiederkehrende Aufgaben, verbinden Informationen und unterstützen menschliche Entscheidungen mit kontrolliertem Werkzeugzugriff.", areas: ["KI-gestützte Workflows", "Prototypen für Agenten und Werkzeugzugriff", "Prozessautomatisierung", "Recherche- und Datenworkflows"] },
        { title: "ICT-Infrastruktur und Support", description: "Praktische Unterstützung für betriebliche Technologieumgebungen, einschließlich Fehlerbehebung, Anwendersupport und grundlegender Infrastrukturabläufe.", areas: ["System- und Desktop-Support", "Netzwerk-Fehlerbehebung", "Grundlagen von Verzeichnisdiensten und Infrastruktur", "Dokumentation und Anwenderanleitung"] },
        { title: "Sicherheit und technische Qualitätssicherung", description: "Sicherheitsbewusste Implementierung und defensive technische Bewertung mit klarem Umfang, klaren Berechtigungen und nachvollziehbarer Berichterstattung.", areas: ["Grundlagen sicherer Anwendungen", "Prüfung von Zugriffskontrollen", "Entwicklung defensiver Sicherheitslabore", "Technische Dokumentation"] }
      ],
      collaboration: "Zusammenarbeit", question: "Gibt es ein Projekt oder eine technische Herausforderung, die wir besprechen sollten?", invitation: "Beschreiben Sie das Problem, das gewünschte Ergebnis und bestehende Einschränkungen. Vor der Umsetzung können wir einen realistischen Umfang festlegen.", discuss: "Projekt besprechen", projects: "Projekte ansehen"
    },
    story: {
      title: "Ein Portfolio als funktionsfähiges Softwareprodukt entwickeln.", eyebrow: "Engineering-Notizen · Portfolio-Fallstudie",
      description: "Dieses Projekt ist mehr als eine Sammlung von Profilabschnitten. Es ist eine wachsende Anwendung, geprägt von Architektur, Content-Strategie, Internationalisierung, Qualitätsprüfungen und Deployment-Entscheidungen.",
      framework: "Framework", application: "Anwendung", styling: "Styling", structure: "Aufbau der Arbeit", lessons: "Technische Entscheidungen und Erkenntnisse",
      stages: [
        { title: "01 · Grundlage", body: "Das Portfolio basiert auf Next.js, React, TypeScript und Tailwind CSS. Sprachabhängige Routen und gemeinsame Komponenten sorgen für ein konsistentes Nutzungserlebnis." },
        { title: "02 · Inhalte und Architektur", body: "Berufserfahrung, Kompetenzen, Qualifikationen und Projektinformationen sind in wiederverwendbaren Daten- und Inhaltsmodulen organisiert." },
        { title: "03 · Internationalisierung", body: "Die Website unterstützt Englisch, vereinfachtes Chinesisch, Japanisch, Arabisch, Spanisch, Französisch, Portugiesisch, Koreanisch, Deutsch, Hindi und Italienisch. Gemeinsame Oberflächeninhalte sind lokalisiert; einige ausführliche Projekt- und Erfahrungsberichte bleiben auf Englisch." },
        { title: "04 · Suche und Auffindbarkeit", body: "Das Projekt enthält sprachabhängige Metadaten-Hilfen sowie Sitemap- und Robots-Unterstützung. Seitentitel, Beschreibungen und Routen gehören zur technischen Grundlage." },
        { title: "05 · Qualität und Bereitstellung", body: "TypeScript-Prüfungen, Übersetzungsvalidierung, Produktions-Builds und Preview-Prüfungen bilden den Verifizierungsprozess. Änderungen werden vor einer Produktionsfreigabe in einem eigenen Redesign-Branch entwickelt." }
      ],
      decisions: [
        { title: "Konsistenz ist wichtig", body: "Gemeinsame Komponenten und strukturierte Inhalte erleichtern ein einheitliches Erlebnis über Routen und Sprachen hinweg." },
        { title: "Rendering muss deterministisch sein", body: "Interaktive Elemente benötigen stabile Ausgaben auf Server und Browser. Numerische Präzision und Hydration-Verhalten gehören zur Qualitätssicherung." },
        { title: "Belege statt Behauptungen", body: "Projekte werden entsprechend ihrem tatsächlichen Stand beschrieben: bereitgestellte Anwendung, Prototyp, Repository-Demo oder frühes Konzept." },
        { title: "Vor Produktion prüfen", body: "Ein erfolgreicher Build beendet die Prüfung nicht. Routen, Layout, responsives Verhalten und Browserdarstellung müssen ebenfalls geprüft werden." }
      ],
      status: "Aktueller Projektstatus", statusBody: "Dieses Portfolio ist ein aktives Engineering-Projekt. Implementierung, Tests und Bereitstellung laufen weiter. Diese Seite dokumentiert Architektur und Qualitätsprozess, ohne ungeprüfte Deployment- oder Liefer-Schritte als abgeschlossen darzustellen."
    }
  },
  hi: {
    services: {
      title: "वास्तविक परिचालन आवश्यकताओं के लिए व्यावहारिक प्रणालियों का निर्माण।", eyebrow: "क्षमताएँ · सेवाएँ",
      description: "मैं सॉफ़्टवेयर इंजीनियरिंग, AI-सक्षम ऑटोमेशन और ICT संचालन पर काम करता हूँ। ध्यान उपयोगी परिणामों, स्पष्ट तकनीकी निर्णयों और समझने व बनाए रखने योग्य प्रणालियों पर है।",
      items: [
        { title: "सॉफ़्टवेयर इंजीनियरिंग", description: "रखरखाव, उपयोगिता और भरोसेमंद कार्यान्वयन को ध्यान में रखते हुए व्यावहारिक वेब ऐप्लिकेशन, API और डिजिटल उत्पादों का डिज़ाइन और विकास।", areas: ["फुल-स्टैक वेब ऐप्लिकेशन", "बैकएंड और API विकास", "प्रमाणीकरण और पहुँच नियंत्रण", "तकनीकी एकीकरण"] },
        { title: "AI और वर्कफ़्लो ऑटोमेशन", description: "दोहराए जाने वाले काम को कम करने, जानकारी जोड़ने और नियंत्रित टूल पहुँच के साथ मानवीय निर्णयों का समर्थन करने के लिए AI और ऑटोमेशन का उपयोग।", areas: ["AI-सहायता प्राप्त वर्कफ़्लो", "एजेंट और टूल-पहुँच प्रोटोटाइप", "प्रक्रिया ऑटोमेशन", "अनुसंधान और डेटा वर्कफ़्लो"] },
        { title: "ICT इन्फ्रास्ट्रक्चर और सहायता", description: "समस्या निवारण, उपयोगकर्ता सहायता और मुख्य इन्फ्रास्ट्रक्चर संचालन सहित व्यावसायिक तकनीकी वातावरण के लिए व्यावहारिक सहायता।", areas: ["सिस्टम और डेस्कटॉप सहायता", "नेटवर्क समस्या निवारण", "डायरेक्टरी और इन्फ्रास्ट्रक्चर की बुनियाद", "दस्तावेज़ीकरण और उपयोगकर्ता मार्गदर्शन"] },
        { title: "सुरक्षा और तकनीकी आश्वासन", description: "स्पष्ट दायरे, अनुमति और रिपोर्टिंग के साथ सुरक्षा-केंद्रित कार्यान्वयन और रक्षात्मक तकनीकी मूल्यांकन।", areas: ["सुरक्षित ऐप्लिकेशन की बुनियाद", "पहुँच नियंत्रण समीक्षा", "रक्षात्मक सुरक्षा लैब विकास", "तकनीकी दस्तावेज़ीकरण"] }
      ],
      collaboration: "साथ मिलकर काम करना", question: "क्या आपके पास चर्चा के लिए कोई प्रोजेक्ट या तकनीकी चुनौती है?", invitation: "समस्या, अपेक्षित परिणाम और मौजूदा सीमाएँ साझा करें। कार्यान्वयन तय करने से पहले हम एक व्यावहारिक दायरा निर्धारित कर सकते हैं।", discuss: "प्रोजेक्ट पर चर्चा करें", projects: "प्रोजेक्ट देखें"
    },
    story: {
      title: "पोर्टफोलियो को एक काम करने वाले सॉफ़्टवेयर उत्पाद के रूप में बनाना।", eyebrow: "इंजीनियरिंग नोट्स · पोर्टफोलियो केस स्टडी",
      description: "यह प्रोजेक्ट केवल प्रोफ़ाइल अनुभागों का संग्रह नहीं है। यह आर्किटेक्चर, सामग्री रणनीति, अंतरराष्ट्रीयकरण, गुणवत्ता जाँच और डिप्लॉयमेंट निर्णयों से विकसित होता हुआ ऐप्लिकेशन है।",
      framework: "फ़्रेमवर्क", application: "ऐप्लिकेशन", styling: "स्टाइलिंग", structure: "काम की संरचना", lessons: "इंजीनियरिंग निर्णय और सीख",
      stages: [
        { title: "01 · आधार", body: "पोर्टफोलियो Next.js, React, TypeScript और Tailwind CSS से बनाया गया है। एकसमान अनुभव बनाए रखने के लिए भाषा-आधारित रूट और साझा घटकों का उपयोग होता है।" },
        { title: "02 · सामग्री और आर्किटेक्चर", body: "पेशेवर अनुभव, क्षमताएँ, प्रमाण-पत्र और प्रोजेक्ट जानकारी पुन: उपयोग योग्य डेटा और सामग्री मॉड्यूल में व्यवस्थित हैं।" },
        { title: "03 · अंतरराष्ट्रीयकरण", body: "साइट अंग्रेज़ी, सरलीकृत चीनी, जापानी, अरबी, स्पेनिश, फ़्रेंच, पुर्तगाली, कोरियाई, जर्मन, हिंदी और इतालवी का समर्थन करती है। साझा इंटरफ़ेस स्थानीयकृत है; कुछ विस्तृत प्रोजेक्ट और अनुभव विवरण अंग्रेज़ी में हैं।" },
        { title: "04 · खोज और उपलब्धता", body: "प्रोजेक्ट में भाषा-अनुकूल मेटाडेटा टूल, sitemap और robots समर्थन शामिल हैं। पेज शीर्षक, विवरण और रूट तकनीकी आधार का हिस्सा हैं।" },
        { title: "05 · गुणवत्ता और डिलीवरी", body: "TypeScript जाँच, अनुवाद सत्यापन, प्रोडक्शन बिल्ड और प्रीव्यू जाँच सत्यापन प्रक्रिया बनाते हैं। प्रोडक्शन रिलीज़ से पहले बदलाव समर्पित redesign शाखा में विकसित होते हैं।" }
      ],
      decisions: [
        { title: "एकरूपता महत्वपूर्ण है", body: "साझा घटक और संरचित सामग्री अलग-अलग रूट और भाषाओं में सुसंगत अनुभव बनाए रखना आसान करते हैं।" },
        { title: "रेंडरिंग निश्चित होनी चाहिए", body: "इंटरैक्टिव दृश्य तत्वों को सर्वर और ब्राउज़र पर स्थिर आउटपुट देना चाहिए। संख्यात्मक सटीकता और hydration व्यवहार भी गुणवत्ता का हिस्सा हैं।" },
        { title: "दावों से अधिक प्रमाण", body: "प्रोजेक्ट को उनकी वास्तविक स्थिति के अनुसार बताया जाता है: डिप्लॉय किया गया ऐप्लिकेशन, प्रोटोटाइप, रिपॉज़िटरी डेमो या शुरुआती अवधारणा।" },
        { title: "प्रोडक्शन से पहले प्रीव्यू", body: "सफल बिल्ड सत्यापन का अंत नहीं है। रूट, लेआउट, रिस्पॉन्सिव व्यवहार और ब्राउज़र रेंडरिंग भी जाँचना आवश्यक है।" }
      ],
      status: "वर्तमान प्रोजेक्ट स्थिति", statusBody: "यह पोर्टफोलियो एक सक्रिय इंजीनियरिंग प्रोजेक्ट है। कार्यान्वयन, परीक्षण और डिप्लॉयमेंट जारी हैं; यह पृष्ठ आर्किटेक्चर और अपेक्षित गुणवत्ता प्रक्रिया बताता है, बिना अप्रमाणित डिप्लॉयमेंट या डिलीवरी को पूर्ण बताए।"
    }
  },
  it: {
    services: {
      title: "Progettare sistemi pratici per esigenze operative reali.", eyebrow: "Competenze · Servizi",
      description: "Lavoro nell'ingegneria del software, nell'automazione basata sull'IA e nelle operazioni ICT. Mi concentro su risultati utili, decisioni tecniche chiare e sistemi comprensibili e manutenibili.",
      items: [
        { title: "Ingegneria del software", description: "Progettazione e sviluppo di applicazioni web, API e prodotti digitali pratici, con attenzione a manutenzione, usabilità e affidabilità dell'implementazione.", areas: ["Applicazioni web full-stack", "Sviluppo backend e API", "Autenticazione e controllo degli accessi", "Integrazione tecnica"] },
        { title: "IA e automazione dei flussi", description: "Uso di IA e automazione per ridurre le attività ripetitive, collegare informazioni e supportare le decisioni umane con accesso controllato agli strumenti.", areas: ["Flussi di lavoro assistiti dall'IA", "Prototipi di agenti e accesso agli strumenti", "Automazione dei processi", "Flussi di ricerca e dati"] },
        { title: "Infrastruttura e supporto ICT", description: "Supporto pratico agli ambienti tecnologici aziendali, inclusi risoluzione dei problemi, assistenza agli utenti e operazioni infrastrutturali.", areas: ["Supporto a sistemi e desktop", "Risoluzione dei problemi di rete", "Fondamenti di directory e infrastruttura", "Documentazione e guida agli utenti"] },
        { title: "Sicurezza e garanzia tecnica", description: "Implementazione attenta alla sicurezza e valutazione tecnica difensiva, con ambito, autorizzazioni e report chiari.", areas: ["Fondamenti di applicazioni sicure", "Verifica dei controlli di accesso", "Sviluppo di laboratori di sicurezza difensiva", "Documentazione tecnica"] }
      ],
      collaboration: "Collaborare", question: "Hai un progetto o una sfida tecnica di cui parlare?", invitation: "Condividi il problema, il risultato desiderato e i vincoli esistenti. Possiamo definire un ambito realistico prima di decidere l'implementazione.", discuss: "Parliamo di un progetto", projects: "Esplora i progetti"
    },
    story: {
      title: "Costruire un portfolio come prodotto software funzionante.", eyebrow: "Note di ingegneria · Caso di studio del portfolio",
      description: "Questo progetto è più di una raccolta di sezioni di profilo. È un'applicazione in evoluzione, plasmata da architettura, strategia dei contenuti, internazionalizzazione, controlli di qualità e decisioni di distribuzione.",
      framework: "Framework", application: "Applicazione", styling: "Stile", structure: "Come è organizzato il lavoro", lessons: "Decisioni e lezioni di ingegneria",
      stages: [
        { title: "01 · Fondamenta", body: "Il portfolio è realizzato con Next.js, React, TypeScript e Tailwind CSS. Usa percorsi basati sulla lingua e componenti condivisi per mantenere un'esperienza coerente." },
        { title: "02 · Contenuti e architettura", body: "Esperienza professionale, competenze, credenziali e informazioni sui progetti sono organizzate in moduli di dati e contenuti riutilizzabili." },
        { title: "03 · Internazionalizzazione", body: "Il sito supporta inglese, cinese semplificato, giapponese, arabo, spagnolo, francese, portoghese, coreano, tedesco, hindi e italiano. L'interfaccia condivisa è localizzata; alcune descrizioni dettagliate di progetti ed esperienze restano in inglese." },
        { title: "04 · Ricerca e reperibilità", body: "Il progetto include strumenti di metadati per lingua e supporto per sitemap e robots. Titoli, descrizioni e percorsi fanno parte delle fondamenta tecniche." },
        { title: "05 · Qualità e rilascio", body: "Controlli TypeScript, convalida delle traduzioni, build di produzione e verifiche di anteprima costituiscono il processo di verifica. Le modifiche vengono sviluppate su un ramo dedicato prima di ogni rilascio in produzione." }
      ],
      decisions: [
        { title: "La coerenza conta", body: "Componenti condivisi e contenuti strutturati facilitano un'esperienza uniforme tra percorsi e lingue." },
        { title: "Il rendering deve essere deterministico", body: "Gli elementi interattivi richiedono output stabili su server e browser. Precisione numerica e comportamento di hydration fanno parte della qualità." },
        { title: "Prove, non affermazioni", body: "I progetti sono descritti in base al loro stato reale: applicazione distribuita, prototipo, dimostrazione del repository o concetto iniziale." },
        { title: "Anteprima prima della produzione", body: "Una build riuscita non conclude la verifica. Occorre controllare anche percorsi, layout, comportamento responsive e rendering del browser." }
      ],
      status: "Stato attuale del progetto", statusBody: "Questo portfolio è un progetto di ingegneria attivo. Implementazione, test e distribuzione sono in corso; questa pagina documenta l'architettura e il processo di qualità previsto senza dichiarare completati passaggi di distribuzione o consegna non verificati."
    }
  }
};

export function getInteriorPageCopy(locale: Locale): InteriorCopy {
  return translations[locale] ?? en;
}

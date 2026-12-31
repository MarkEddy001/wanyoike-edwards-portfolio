import type { Locale } from "./LanguageProvider";

type Pair = readonly [string, string];
type HomeDataCopy = {
  projects: Record<string, Pair>;
  capabilities: Pair[];
  impact: Pair[];
  timeline: Record<string, Pair>;
  experience: Record<string, Pair>;
  education: Pair[];
  certifications: Pair[];
  interests: string[];
};

const en: HomeDataCopy = {
  projects: {
    "stacy-nails": ["Client website · Booking, accounts and receipts", "A booking website for a Nairobi nail technician, with customer accounts, booking receipts, live availability and mobile login fixes. Payments, customer notifications and a public live URL are not confirmed from the repository."],
    sentinellab: ["Independent build · In development", "An offline-first defensive security operations prototype for asset inventory, policy-controlled agent access, event ingestion, findings and replayable Wazuh alert data."],
    afya: ["Apr 2025 – May 2025", "An end-to-end platform for healthcare providers to register clients, manage program enrollment and track records, with an API layer that exposes client profiles to external systems."],
    auth: ["Full-stack · Security · LLM", "Production-style registration, login and password reset on industry-standard security practices, plus an LLM-powered assistant that explains the API endpoints to developers."],
    dex: ["Web3 · System design", "A full-stack ERC-20 token swap application, delivered independently from system design and API integration through to a deployed working prototype."],
    "agent-security": ["Independent security research · Scenario-based prototype", "A scenario-based exploration of risks that emerge when language-model agents can use tools, with examples covering prompt injection, excessive permissions and defensive controls."],
    kenyadata: ["Independent build · Prototype", "A Kenyan cultural-data platform concept exploring dataset discovery, community contribution, AI experimentation and responsible data governance through an interactive multi-section application."],
    loopdrive: ["Independent concept · Early exploration", "An early concept exploring how electric mobility systems might improve energy efficiency through smarter use, recovery and management of available energy. The engineering model and feasibility remain to be researched and validated."]
  },
  capabilities: [
    ["AI & automation engineering", "Prompt engineering, LLM API integration, RAG pipelines and AI agents. Workflow automation with Zapier and Make, built on process and systems thinking that turns operational pain points into working software."],
    ["Full-stack software", "Python and JavaScript/TypeScript across FastAPI, Flask, Node.js, React, MERN, Streamlit and Gradio. SQL databases, Git and CI/CD, Docker, and cloud deployment on AWS and Vercel."],
    ["Infrastructure & disaster recovery", "Switch and router configuration, DHCP/DNS, Active Directory and domain controllers, Hyper-V and Kubernetes, with hands-on exposure from NSSF's Mombasa regional backup data centre project."],
    ["Enterprise systems", "SAP implementation and module integration, ERP/CRM rollouts, REST APIs and Postman, enterprise application support, data validation and reconciliation across high-volume records."],
    ["Security & compliance", "Cybersecurity fundamentals (Cisco), threat assessment and network configuration updates (Mastercard programme), and compliance reviews against governance, data-protection and regulatory frameworks."],
    ["End-user support & training", "Hardware, operating system and software installation for 100+ users. Troubleshooting login and connectivity issues, training staff on new systems, and writing the documentation that keeps them self-sufficient."]
  ],
  impact: [
    ["Client registrations", "Managed & reconciled"], ["Users kept operational", "End-user computing"], ["Team productivity", "SAP module integration"],
    ["Backup data centre", "Disaster recovery"], ["Shipped projects", "Full-stack & Web3"], ["Certifications", "Security & engineering"], ["Diplomas", "Software & ICT"]
  ],
  timeline: {
    iat: ["Diploma in ICT Management", "Diploma · IAT"], cmc: ["IT Support Technician", "CMC Motors"], pjd: ["ICT / SAP Assistant", "P.J Dave Flowers"],
    alx: ["Diploma in Full-Stack Software Engineering", "Diploma · ALX"], afya: ["Afya — Health Information System", "Afya project"],
    nssf: ["IT Support Technician & Compliance Officer", "NSSF"], freelance: ["Freelance & Independent Technology Projects", "Independent projects"]
  },
  experience: {
    freelance: ["Freelance & Independent Technology Projects", "Developing SentinelLab AI, an offline-first defensive security operations prototype focused on asset visibility, controlled access, event ingestion and security findings."],
    nssf: ["IT Support Technician & Compliance Officer", "Supported compliance reviews and operational record checks against internal procedures, governance requirements and applicable data-protection practices."],
    pjd: ["ICT / SAP Assistant", "Assisted with SAP implementation and module-related workflows, helping teams coordinate business information across enterprise processes; the supplied role record attributes a 20% productivity improvement to this work."],
    cmc: ["IT Support Technician", "Installed and configured operating systems and business software, supporting a user environment of more than 100 people."]
  },
  education: [
    ["Diploma in Full-Stack Software Engineering", "Backend & databases, security & quality, testing & debugging"],
    ["Diploma in ICT Management (DICTM)", "Networking, IT support, systems analysis, database management, system administration"]
  ],
  certifications: [
    ["Cybersecurity Virtual Experience Program", "Completed a job simulation involving threat assessment and network-security tasks."],
    ["Developer & Technology Job Simulation", "Completed a job simulation covering software development lifecycle and delivery practices."]
  ],
  interests: ["AI-for-Good", "Digital Public Infrastructure", "Agriculture Technology", "Data Systems", "Human-Centered Technology", "Social Impact Tools"]
};

const translations: Partial<Record<Locale, HomeDataCopy>> = {
  "zh-CN": {
    projects: {
      "stacy-nails": ["客户网站 · 预约、账户与回执", "为内罗毕美甲师打造的预约网站，包含客户账户、预约回执、实时可用时段和移动端登录修复。仓库尚未确认支付、客户通知和公开上线地址。"],
      sentinellab: ["独立开发 · 开发中", "一款离线优先的防御性安全运营原型，涵盖资产清单、受策略控制的代理访问、事件接收、安全发现以及可重放的 Wazuh 告警数据。"],
      afya: ["2025年4月 – 2025年5月", "面向医疗服务提供者的端到端平台，可登记客户、管理项目注册并跟踪记录，并通过 API 向外部系统提供客户资料。"],
      auth: ["全栈 · 安全 · LLM", "采用行业标准安全实践实现注册、登录和密码重置，并提供由 LLM 驱动的助手，向开发者解释 API 端点。"],
      dex: ["Web3 · 系统设计", "独立完成的全栈 ERC-20 代币兑换应用，涵盖系统设计、API 集成和部署后的可运行原型。"],
      "agent-security": ["独立安全研究 · 场景原型", "通过场景案例探索语言模型代理使用工具时产生的风险，包括提示注入、权限过度授予和防御性控制。"],
      kenyadata: ["独立开发 · 原型", "肯尼亚文化数据平台概念，通过多模块交互式应用探索数据集发现、社区贡献、AI 实验和负责任的数据治理。"],
      loopdrive: ["独立概念 · 初步探索", "探索电动出行系统如何通过更智能地使用、回收和管理可用能源来提高能效。工程模型和可行性仍需研究与验证。"]
    },
    capabilities: [
      ["AI 与自动化工程", "提示工程、LLM API 集成、RAG 流程和 AI 代理。使用 Zapier 和 Make 实现工作流自动化，并通过流程与系统思维将运营难题转化为可用软件。"],
      ["全栈软件开发", "使用 Python、JavaScript/TypeScript 以及 FastAPI、Flask、Node.js、React、MERN、Streamlit 和 Gradio。涵盖 SQL 数据库、Git、CI/CD、Docker，以及 AWS 和 Vercel 云部署。"],
      ["基础设施与灾难恢复", "交换机和路由器配置、DHCP/DNS、Active Directory、域控制器、Hyper-V 和 Kubernetes，并参与了解 NSSF 蒙巴萨区域备份数据中心项目。"],
      ["企业系统", "SAP 实施与模块集成、ERP/CRM 部署、REST API 和 Postman、企业应用支持，以及大批量记录的数据验证与核对。"],
      ["安全与合规", "网络安全基础（Cisco）、威胁评估和网络配置更新（Mastercard 项目），以及针对治理、数据保护和监管框架的合规审查。"],
      ["终端用户支持与培训", "为 100 多名用户安装硬件、操作系统和软件。排查登录与连接问题，培训员工使用新系统，并编写帮助用户独立操作的文档。"]
    ],
    impact: [["客户登记", "管理与核对"], ["保持正常工作的用户", "终端用户计算支持"], ["团队生产力", "SAP 模块集成"], ["备份数据中心", "灾难恢复"], ["已交付项目", "全栈与 Web3"], ["认证", "安全与工程"], ["文凭", "软件与 ICT"]],
    timeline: {iat:["ICT 管理文凭","文凭 · IAT"],cmc:["IT 支持技术员","CMC Motors"],pjd:["ICT / SAP 助理","P.J Dave Flowers"],alx:["全栈软件工程文凭","文凭 · ALX"],afya:["Afya — 健康信息系统","Afya 项目"],nssf:["IT 支持技术员与合规专员","NSSF"],freelance:["自由职业与独立技术项目","独立项目"]},
    experience: {freelance:["自由职业与独立技术项目","正在开发 SentinelLab AI，这是一款离线优先的防御性安全运营原型，重点关注资产可见性、受控访问、事件接收和安全发现。"],nssf:["IT 支持技术员与合规专员","根据内部流程、治理要求和适用的数据保护实践，协助开展合规审查和运营记录核查。"],pjd:["ICT / SAP 助理","协助 SAP 实施及模块工作流，帮助团队协调企业流程中的业务信息；提供的岗位记录将 20% 的生产力提升归因于这项工作。"],cmc:["IT 支持技术员","安装并配置操作系统和业务软件，为 100 多名用户提供 IT 环境支持。"]},
    education:[["全栈软件工程文凭","后端与数据库、安全与质量、测试与调试"],["ICT 管理文凭（DICTM）","网络、IT 支持、系统分析、数据库管理和系统管理"]],
    certifications:[["网络安全虚拟体验项目","完成了涉及威胁评估和网络安全任务的岗位模拟项目。"],["开发人员与技术岗位模拟","完成了涵盖软件开发生命周期和交付实践的岗位模拟项目。"]],
    interests:["公益 AI","数字公共基础设施","农业科技","数据系统","以人为本的技术","社会影响工具"]
  },
  ja: {
    projects: {
      "stacy-nails":["クライアント向けサイト · 予約、アカウント、領収","ナイロビのネイル技術者向け予約サイト。顧客アカウント、予約領収、空き状況のリアルタイム表示、モバイルログイン修正を含みます。決済、顧客通知、公開URLはリポジトリから確認できていません。"],
      sentinellab:["独立開発 · 開発中","資産インベントリ、ポリシーで制御されたエージェントアクセス、イベント取り込み、検出事項、再生可能な Wazuh アラートデータを扱う、オフライン優先の防御的セキュリティ運用プロトタイプ。"],
      afya:["2025年4月 – 2025年5月","医療提供者が利用者を登録し、プログラムへの参加や記録を管理できるエンドツーエンドのプラットフォーム。API を通じて外部システムに利用者プロフィールを公開します。"],
      auth:["フルスタック · セキュリティ · LLM","業界標準のセキュリティ手法に基づく登録、ログイン、パスワード再設定と、開発者に API エンドポイントを説明する LLM アシスタントを実装。"],
      dex:["Web3 · システム設計","システム設計と API 統合から、デプロイ済みの動作するプロトタイプまで独立して開発したフルスタック ERC-20 トークンスワップアプリ。"],
      "agent-security":["独立したセキュリティ研究 · シナリオ型プロトタイプ","言語モデルエージェントがツールを使う際のリスクを、プロンプトインジェクション、過剰な権限、防御制御の事例を通じて検討。"],
      kenyadata:["独立開発 · プロトタイプ","データセットの発見、コミュニティ参加、AI 実験、責任あるデータガバナンスを対話型の複数セクションアプリで探る、ケニア文化データ基盤の構想。"],
      loopdrive:["独立構想 · 初期検討","エネルギーの利用、回収、管理を改善することで、電動モビリティの効率を高める方法を探る初期構想。工学モデルと実現可能性は今後の調査・検証が必要です。"]
    },
    capabilities:[
      ["AI・自動化エンジニアリング","プロンプトエンジニアリング、LLM API 統合、RAG パイプライン、AI エージェント。Zapier と Make によるワークフロー自動化と、業務課題を実用的なソフトウェアに変えるプロセス思考。"],
      ["フルスタックソフトウェア","Python、JavaScript/TypeScript、FastAPI、Flask、Node.js、React、MERN、Streamlit、Gradio。SQL データベース、Git、CI/CD、Docker、AWS と Vercel へのクラウドデプロイ。"],
      ["インフラストラクチャと災害復旧","スイッチ・ルーター設定、DHCP/DNS、Active Directory、ドメインコントローラー、Hyper-V、Kubernetes。NSSF のモンバサ地域バックアップデータセンタープロジェクトでの実務経験。"],
      ["エンタープライズシステム","SAP 導入とモジュール統合、ERP/CRM 展開、REST API、Postman、業務アプリケーション支援、大量レコードのデータ検証と照合。"],
      ["セキュリティとコンプライアンス","Cisco のサイバーセキュリティ基礎、脅威評価、Mastercard プログラムでのネットワーク設定更新、ガバナンス・データ保護・規制枠組みのコンプライアンス確認。"],
      ["エンドユーザー支援とトレーニング","100 名以上のユーザー向けにハードウェア、OS、ソフトウェアを導入。ログインや接続の問題を調査し、新システムの研修と自立運用を支える文書を作成。"]
    ],
    impact:[["クライアント登録","管理・照合"],["稼働を維持したユーザー","エンドユーザーコンピューティング"],["チームの生産性","SAP モジュール統合"],["バックアップデータセンター","災害復旧"],["公開済みプロジェクト","フルスタックと Web3"],["認定資格","セキュリティとエンジニアリング"],["ディプロマ","ソフトウェアと ICT"]],
    timeline:{iat:["ICT 管理ディプロマ","ディプロマ · IAT"],cmc:["IT サポート技術者","CMC Motors"],pjd:["ICT / SAP アシスタント","P.J Dave Flowers"],alx:["フルスタックソフトウェアエンジニアリング・ディプロマ","ディプロマ · ALX"],afya:["Afya — 医療情報システム","Afya プロジェクト"],nssf:["IT サポート技術者・コンプライアンス担当","NSSF"],freelance:["フリーランス・独立技術プロジェクト","独立プロジェクト"]},
    experience:{freelance:["フリーランス・独立技術プロジェクト","資産の可視化、アクセス制御、イベント取り込み、セキュリティ検出に焦点を当てたオフライン優先の防御的セキュリティ運用プロトタイプ SentinelLab AI を開発中。"],nssf:["IT サポート技術者・コンプライアンス担当","社内手順、ガバナンス要件、適用されるデータ保護慣行に基づくコンプライアンス確認と業務記録の点検を支援。"],pjd:["ICT / SAP アシスタント","SAP 導入とモジュール関連の業務フローを支援し、企業プロセス間の業務情報の調整に貢献。提供された職務記録では、この取り組みによる生産性向上は 20% とされています。"],cmc:["IT サポート技術者","100 名を超えるユーザー環境で、OS と業務ソフトウェアのインストールおよび設定を担当。"]},
    education:[["フルスタックソフトウェアエンジニアリング・ディプロマ","バックエンドとデータベース、セキュリティと品質、テストとデバッグ"],["ICT 管理ディプロマ（DICTM）","ネットワーク、IT サポート、システム分析、データベース管理、システム管理"]],
    certifications:[["サイバーセキュリティ・バーチャル体験プログラム","脅威評価とネットワークセキュリティ業務を含む職務シミュレーションを修了。"],["開発者・テクノロジー職務シミュレーション","ソフトウェア開発ライフサイクルとデリバリー実務を扱う職務シミュレーションを修了。"]],
    interests:["社会課題解決のための AI","デジタル公共インフラ","農業テクノロジー","データシステム","人間中心のテクノロジー","社会的インパクトを生むツール"]
  },
  ar: {
    projects:{
      "stacy-nails":["موقع عميل · حجوزات وحسابات وإيصالات","موقع حجوزات لفنية أظافر في نيروبي، مع حسابات العملاء وإيصالات الحجز والتوفر المباشر وإصلاحات تسجيل الدخول على الجوال. لم يؤكد المستودع المدفوعات أو إشعارات العملاء أو رابطاً عاماً مباشراً."],
      sentinellab:["تطوير مستقل · قيد التطوير","نموذج أولي لعمليات الأمن الدفاعي يعمل دون اتصال أولاً، ويشمل جرد الأصول، والتحكم في وصول الوكلاء وفق السياسات، واستقبال الأحداث، والنتائج الأمنية، وبيانات تنبيهات Wazuh القابلة لإعادة التشغيل."],
      afya:["أبريل 2025 – مايو 2025","منصة متكاملة لمقدمي الرعاية الصحية لتسجيل العملاء وإدارة الالتحاق بالبرامج وتتبع السجلات، مع طبقة API تتيح ملفات العملاء للأنظمة الخارجية."],
      auth:["تطوير متكامل · أمن · LLM","تسجيل ودخول وإعادة تعيين كلمات المرور وفق ممارسات أمنية معيارية، إلى جانب مساعد مدعوم بـ LLM يشرح نقاط نهاية API للمطورين."],
      dex:["Web3 · تصميم الأنظمة","تطبيق متكامل لمبادلة رموز ERC-20، نُفذ بشكل مستقل من تصميم النظام وتكامل API إلى نموذج أولي عامل منشور."],
      "agent-security":["بحث أمني مستقل · نموذج قائم على سيناريوهات","استكشاف قائم على السيناريوهات للمخاطر التي تظهر عندما تستخدم وكلاء النماذج اللغوية الأدوات، مع أمثلة على حقن التعليمات والصلاحيات المفرطة والضوابط الدفاعية."],
      kenyadata:["تطوير مستقل · نموذج أولي","مفهوم لمنصة بيانات ثقافية كينية يستكشف اكتشاف مجموعات البيانات ومساهمة المجتمع وتجارب AI وحوكمة البيانات المسؤولة عبر تطبيق تفاعلي متعدد الأقسام."],
      loopdrive:["مفهوم مستقل · استكشاف أولي","مفهوم أولي لدراسة كيف يمكن لأنظمة التنقل الكهربائي تحسين كفاءة الطاقة عبر استخدام الطاقة المتاحة واستعادتها وإدارتها بذكاء أكبر. لا يزال النموذج الهندسي والجدوى بحاجة إلى البحث والتحقق."]
    },
    capabilities:[
      ["هندسة الذكاء الاصطناعي والأتمتة","هندسة التعليمات، وتكامل LLM API، ومسارات RAG، ووكلاء AI. أتمتة سير العمل باستخدام Zapier وMake، مع التفكير في العمليات والأنظمة لتحويل تحديات التشغيل إلى برمجيات عملية."],
      ["تطوير البرمجيات المتكاملة","Python وJavaScript/TypeScript مع FastAPI وFlask وNode.js وReact وMERN وStreamlit وGradio. قواعد بيانات SQL وGit وCI/CD وDocker والنشر السحابي على AWS وVercel."],
      ["البنية التحتية والتعافي من الكوارث","تهيئة المحولات والموجهات وDHCP/DNS وActive Directory ووحدات التحكم بالمجال وHyper-V وKubernetes، مع خبرة عملية من مشروع مركز النسخ الاحتياطي الإقليمي لـ NSSF في مومباسا."],
      ["أنظمة المؤسسات","تنفيذ SAP وتكامل الوحدات، ونشر ERP/CRM، وREST API وPostman، ودعم تطبيقات المؤسسات، والتحقق من البيانات ومطابقتها عبر سجلات كبيرة الحجم."],
      ["الأمن والامتثال","أساسيات الأمن السيبراني (Cisco)، وتقييم التهديدات وتحديث إعدادات الشبكة (برنامج Mastercard)، ومراجعات الامتثال لأطر الحوكمة وحماية البيانات واللوائح."],
      ["دعم المستخدمين والتدريب","تثبيت الأجهزة وأنظمة التشغيل والبرامج لأكثر من 100 مستخدم. معالجة مشكلات تسجيل الدخول والاتصال، وتدريب الموظفين على الأنظمة الجديدة، وكتابة الوثائق التي تدعم العمل المستقل."]
    ],
    impact:[["تسجيلات العملاء","إدارة ومطابقة"],["مستخدمون استمروا في العمل","الحوسبة للمستخدم النهائي"],["إنتاجية الفريق","تكامل وحدات SAP"],["مركز بيانات احتياطي","التعافي من الكوارث"],["مشاريع منشورة","التطوير المتكامل وWeb3"],["شهادات","الأمن والهندسة"],["دبلومات","البرمجيات وتقنية المعلومات"]],
    timeline:{iat:["دبلوم إدارة تقنية المعلومات","دبلوم · IAT"],cmc:["فني دعم تقنية المعلومات","CMC Motors"],pjd:["مساعد ICT / SAP","P.J Dave Flowers"],alx:["دبلوم هندسة البرمجيات المتكاملة","دبلوم · ALX"],afya:["Afya — نظام المعلومات الصحية","مشروع Afya"],nssf:["فني دعم تقنية المعلومات ومسؤول امتثال","NSSF"],freelance:["مشاريع تقنية مستقلة وعمل حر","مشاريع مستقلة"]},
    experience:{freelance:["مشاريع تقنية مستقلة وعمل حر","تطوير SentinelLab AI، وهو نموذج أولي لعمليات أمن دفاعي يعمل دون اتصال أولاً ويركز على رؤية الأصول والتحكم في الوصول واستقبال الأحداث والنتائج الأمنية."],nssf:["فني دعم تقنية المعلومات ومسؤول امتثال","دعم مراجعات الامتثال وفحوص السجلات التشغيلية وفق الإجراءات الداخلية ومتطلبات الحوكمة وممارسات حماية البيانات المعمول بها."],pjd:["مساعد ICT / SAP","المساعدة في تنفيذ SAP وسير العمل المرتبط بوحداته، ومساندة الفرق في تنسيق معلومات الأعمال عبر عمليات المؤسسة؛ وينسب سجل الدور المقدم تحسناً في الإنتاجية بنسبة 20% إلى هذا العمل."],cmc:["فني دعم تقنية المعلومات","تثبيت أنظمة التشغيل وبرامج الأعمال وتهيئتها، مع دعم بيئة مستخدمين تضم أكثر من 100 شخص."]},
    education:[["دبلوم هندسة البرمجيات المتكاملة","الأنظمة الخلفية وقواعد البيانات، الأمن والجودة، الاختبار وتصحيح الأخطاء"],["دبلوم إدارة تقنية المعلومات (DICTM)","الشبكات، دعم تقنية المعلومات، تحليل الأنظمة، إدارة قواعد البيانات وإدارة الأنظمة"]],
    certifications:[["برنامج تجربة افتراضية في الأمن السيبراني","إكمال محاكاة وظيفية تضمنت تقييم التهديدات ومهام أمن الشبكات."],["محاكاة وظيفة المطور والتقنية","إكمال محاكاة وظيفية تناولت دورة حياة تطوير البرمجيات وممارسات التسليم."]],
    interests:["الذكاء الاصطناعي من أجل الخير","البنية التحتية الرقمية العامة","تقنيات الزراعة","أنظمة البيانات","تقنية تتمحور حول الإنسان","أدوات الأثر الاجتماعي"]
  },
  es: {
    projects:{
      "stacy-nails":["Sitio de cliente · Reservas, cuentas y recibos","Sitio de reservas para una técnica de uñas en Nairobi, con cuentas de clientes, recibos, disponibilidad en vivo y correcciones de inicio de sesión móvil. El repositorio no confirma pagos, notificaciones ni una URL pública en vivo."],
      sentinellab:["Desarrollo independiente · En desarrollo","Prototipo de operaciones de seguridad defensiva con prioridad sin conexión, inventario de activos, acceso de agentes controlado por políticas, ingesta de eventos, hallazgos y datos de alertas Wazuh reproducibles."],
      afya:["Abr 2025 – May 2025","Plataforma integral para que los proveedores sanitarios registren clientes, gestionen inscripciones a programas y consulten historiales, con una API que expone perfiles a sistemas externos."],
      auth:["Full-stack · Seguridad · LLM","Registro, inicio de sesión y restablecimiento de contraseñas con prácticas de seguridad estándar, además de un asistente LLM que explica los endpoints de API a los desarrolladores."],
      dex:["Web3 · Diseño de sistemas","Aplicación full-stack de intercambio de tokens ERC-20 desarrollada de forma independiente, desde el diseño del sistema y la integración de API hasta un prototipo funcional desplegado."],
      "agent-security":["Investigación de seguridad independiente · Prototipo por escenarios","Exploración basada en escenarios de los riesgos que aparecen cuando los agentes de modelos de lenguaje usan herramientas, incluidos la inyección de instrucciones, los permisos excesivos y los controles defensivos."],
      kenyadata:["Desarrollo independiente · Prototipo","Concepto de plataforma de datos culturales de Kenia que explora el descubrimiento de conjuntos de datos, la participación comunitaria, la experimentación con IA y la gobernanza responsable mediante una aplicación interactiva."],
      loopdrive:["Concepto independiente · Exploración inicial","Concepto inicial sobre cómo los sistemas de movilidad eléctrica podrían mejorar la eficiencia energética mediante un uso, recuperación y gestión más inteligentes de la energía disponible. El modelo de ingeniería y su viabilidad aún requieren investigación y validación."]
    },
    capabilities:[
      ["Ingeniería de IA y automatización","Ingeniería de prompts, integración de API LLM, flujos RAG y agentes de IA. Automatización con Zapier y Make, aplicando pensamiento de procesos y sistemas para convertir problemas operativos en software funcional."],
      ["Software full-stack","Python y JavaScript/TypeScript con FastAPI, Flask, Node.js, React, MERN, Streamlit y Gradio. Bases de datos SQL, Git, CI/CD, Docker y despliegue en la nube con AWS y Vercel."],
      ["Infraestructura y recuperación ante desastres","Configuración de switches y routers, DHCP/DNS, Active Directory, controladores de dominio, Hyper-V y Kubernetes, con exposición práctica al proyecto del centro regional de respaldo de NSSF en Mombasa."],
      ["Sistemas empresariales","Implementación e integración de módulos SAP, despliegues ERP/CRM, REST API y Postman, soporte de aplicaciones empresariales, validación y conciliación de grandes volúmenes de registros."],
      ["Seguridad y cumplimiento","Fundamentos de ciberseguridad (Cisco), evaluación de amenazas y actualizaciones de configuración de red (programa Mastercard), y revisiones de cumplimiento de marcos de gobernanza, protección de datos y regulación."],
      ["Soporte y formación de usuarios","Instalación de hardware, sistemas operativos y software para más de 100 usuarios. Resolución de problemas de acceso y conectividad, formación en sistemas nuevos y documentación para fomentar la autonomía."]
    ],
    impact:[["Registros de clientes","Gestionados y conciliados"],["Usuarios que mantuvieron la operativa","Informática de usuario final"],["Productividad del equipo","Integración de módulos SAP"],["Centro de respaldo","Recuperación ante desastres"],["Proyectos entregados","Full-stack y Web3"],["Certificaciones","Seguridad e ingeniería"],["Diplomas","Software e ICT"]],
    timeline:{iat:["Diploma en Gestión de ICT","Diploma · IAT"],cmc:["Técnico de soporte IT","CMC Motors"],pjd:["Asistente ICT / SAP","P.J Dave Flowers"],alx:["Diploma en Ingeniería de Software Full-stack","Diploma · ALX"],afya:["Afya — Sistema de información sanitaria","Proyecto Afya"],nssf:["Técnico de soporte IT y responsable de cumplimiento","NSSF"],freelance:["Proyectos tecnológicos independientes y freelance","Proyectos independientes"]},
    experience:{freelance:["Proyectos tecnológicos independientes y freelance","Desarrollo de SentinelLab AI, un prototipo de operaciones de seguridad defensiva con prioridad sin conexión centrado en la visibilidad de activos, el acceso controlado, la ingesta de eventos y los hallazgos de seguridad."],nssf:["Técnico de soporte IT y responsable de cumplimiento","Apoyo a revisiones de cumplimiento y comprobaciones de registros operativos conforme a procedimientos internos, requisitos de gobernanza y prácticas aplicables de protección de datos."],pjd:["Asistente ICT / SAP","Colaboración en la implementación de SAP y sus flujos de módulos, ayudando a coordinar información empresarial; el registro del puesto atribuye a este trabajo una mejora de productividad del 20%."],cmc:["Técnico de soporte IT","Instalación y configuración de sistemas operativos y software empresarial para un entorno de más de 100 usuarios."]},
    education:[["Diploma en Ingeniería de Software Full-stack","Backend y bases de datos, seguridad y calidad, pruebas y depuración"],["Diploma en Gestión de ICT (DICTM)","Redes, soporte IT, análisis de sistemas, gestión de bases de datos y administración de sistemas"]],
    certifications:[["Programa de experiencia virtual en ciberseguridad","Simulación laboral completada con tareas de evaluación de amenazas y seguridad de redes."],["Simulación laboral de desarrollador y tecnología","Simulación laboral completada sobre el ciclo de vida del desarrollo de software y prácticas de entrega."]],
    interests:["IA para el bien común","Infraestructura pública digital","Tecnología agrícola","Sistemas de datos","Tecnología centrada en las personas","Herramientas de impacto social"]
  },
  fr: {
    projects:{
      "stacy-nails":["Site client · Réservations, comptes et reçus","Site de réservation pour une technicienne ongulaire à Nairobi, avec comptes clients, reçus, disponibilités en direct et corrections de connexion mobile. Le dépôt ne confirme ni les paiements, ni les notifications, ni une URL publique."],
      sentinellab:["Développement indépendant · En cours","Prototype d’opérations de sécurité défensive conçu pour fonctionner hors ligne, avec inventaire des actifs, accès des agents contrôlé par politiques, ingestion d’événements, constats et données d’alertes Wazuh rejouables."],
      afya:["Avr. 2025 – Mai 2025","Plateforme complète permettant aux prestataires de santé d’inscrire des clients, de gérer les programmes et de suivre les dossiers, avec une API exposant les profils aux systèmes externes."],
      auth:["Full-stack · Sécurité · LLM","Inscription, connexion et réinitialisation de mot de passe fondées sur des pratiques de sécurité reconnues, avec un assistant LLM qui explique les points de terminaison API aux développeurs."],
      dex:["Web3 · Conception de systèmes","Application full-stack d’échange de jetons ERC-20 réalisée de manière indépendante, de la conception du système et de l’intégration API jusqu’au prototype déployé."],
      "agent-security":["Recherche indépendante en sécurité · Prototype par scénarios","Étude par scénarios des risques liés à l’utilisation d’outils par des agents de modèles linguistiques : injection de prompt, permissions excessives et contrôles défensifs."],
      kenyadata:["Développement indépendant · Prototype","Concept de plateforme de données culturelles kényanes explorant la découverte de jeux de données, la contribution communautaire, l’expérimentation IA et une gouvernance responsable dans une application interactive."],
      loopdrive:["Concept indépendant · Exploration initiale","Concept préliminaire sur l’amélioration de l’efficacité énergétique de la mobilité électrique grâce à une meilleure utilisation, récupération et gestion de l’énergie disponible. Le modèle technique et sa faisabilité restent à étudier et valider."]
    },
    capabilities:[
      ["Ingénierie IA et automatisation","Ingénierie des prompts, intégration d’API LLM, pipelines RAG et agents IA. Automatisation des processus avec Zapier et Make, en transformant les difficultés opérationnelles en logiciels utiles grâce à une approche systémique."],
      ["Développement logiciel full-stack","Python et JavaScript/TypeScript avec FastAPI, Flask, Node.js, React, MERN, Streamlit et Gradio. Bases SQL, Git, CI/CD, Docker et déploiement cloud sur AWS et Vercel."],
      ["Infrastructure et reprise après sinistre","Configuration de commutateurs et routeurs, DHCP/DNS, Active Directory, contrôleurs de domaine, Hyper-V et Kubernetes, avec une expérience du projet de centre de sauvegarde régional de NSSF à Mombasa."],
      ["Systèmes d’entreprise","Mise en œuvre de SAP et intégration de modules, déploiements ERP/CRM, REST API et Postman, support applicatif, validation et rapprochement de grands volumes de données."],
      ["Sécurité et conformité","Fondamentaux de cybersécurité (Cisco), évaluation des menaces et mises à jour de configuration réseau (programme Mastercard), et contrôles de conformité des cadres de gouvernance et de protection des données."],
      ["Assistance et formation des utilisateurs","Installation de matériel, systèmes d’exploitation et logiciels pour plus de 100 utilisateurs. Résolution des problèmes de connexion, formation aux nouveaux systèmes et documentation favorisant l’autonomie."]
    ],
    impact:[["Inscriptions de clients","Gérées et rapprochées"],["Utilisateurs maintenus en activité","Informatique utilisateur"],["Productivité de l’équipe","Intégration de modules SAP"],["Centre de données de secours","Reprise après sinistre"],["Projets livrés","Full-stack et Web3"],["Certifications","Sécurité et ingénierie"],["Diplômes","Logiciel et ICT"]],
    timeline:{iat:["Diplôme en gestion des TIC","Diplôme · IAT"],cmc:["Technicien support informatique","CMC Motors"],pjd:["Assistant ICT / SAP","P.J Dave Flowers"],alx:["Diplôme en ingénierie logicielle full-stack","Diplôme · ALX"],afya:["Afya — Système d’information de santé","Projet Afya"],nssf:["Technicien support informatique et conformité","NSSF"],freelance:["Projets technologiques indépendants et freelance","Projets indépendants"]},
    experience:{freelance:["Projets technologiques indépendants et freelance","Développement de SentinelLab AI, un prototype d’opérations de sécurité défensive conçu pour fonctionner hors ligne et axé sur la visibilité des actifs, l’accès contrôlé, l’ingestion d’événements et les constats de sécurité."],nssf:["Technicien support informatique et conformité","Participation aux revues de conformité et aux contrôles des dossiers opérationnels selon les procédures internes, les exigences de gouvernance et les pratiques applicables de protection des données."],pjd:["Assistant ICT / SAP","Aide à la mise en œuvre de SAP et aux flux de ses modules, en coordonnant les informations métier entre les processus ; le dossier fourni attribue à ce travail une hausse de productivité de 20 %."],cmc:["Technicien support informatique","Installation et configuration des systèmes d’exploitation et logiciels métier pour un environnement de plus de 100 utilisateurs."]},
    education:[["Diplôme en ingénierie logicielle full-stack","Backend et bases de données, sécurité et qualité, tests et débogage"],["Diplôme en gestion des TIC (DICTM)","Réseaux, assistance informatique, analyse des systèmes, gestion des bases de données et administration système"]],
    certifications:[["Programme d’expérience virtuelle en cybersécurité","Simulation professionnelle terminée, portant sur l’évaluation des menaces et la sécurité réseau."],["Simulation professionnelle développeur et technologie","Simulation professionnelle terminée sur le cycle de vie du développement logiciel et les pratiques de livraison."]],
    interests:["IA au service du bien commun","Infrastructure publique numérique","Technologies agricoles","Systèmes de données","Technologie centrée sur l’humain","Outils à impact social"]
  },
  pt: {
    projects:{
      "stacy-nails":["Site de cliente · Marcações, contas e recibos","Site de marcações para uma técnica de unhas em Nairobi, com contas de clientes, recibos, disponibilidade em tempo real e correções de login móvel. O repositório não confirma pagamentos, notificações nem um URL público."],
      sentinellab:["Desenvolvimento independente · Em desenvolvimento","Protótipo de operações de segurança defensiva com prioridade offline, inventário de ativos, acesso de agentes controlado por políticas, ingestão de eventos, descobertas e dados de alertas Wazuh reproduzíveis."],
      afya:["Abr. 2025 – Mai. 2025","Plataforma completa para prestadores de saúde registarem clientes, gerirem inscrições em programas e acompanharem registos, com uma API que disponibiliza perfis a sistemas externos."],
      auth:["Full-stack · Segurança · LLM","Registo, início de sessão e reposição de palavra-passe com práticas de segurança padrão, além de um assistente LLM que explica os endpoints da API aos programadores."],
      dex:["Web3 · Design de sistemas","Aplicação full-stack de troca de tokens ERC-20 desenvolvida de forma independente, desde o desenho do sistema e integração da API até um protótipo funcional publicado."],
      "agent-security":["Investigação de segurança independente · Protótipo por cenários","Exploração baseada em cenários dos riscos que surgem quando agentes de modelos de linguagem usam ferramentas, incluindo injeção de prompts, permissões excessivas e controlos defensivos."],
      kenyadata:["Desenvolvimento independente · Protótipo","Conceito de plataforma de dados culturais do Quénia que explora descoberta de conjuntos de dados, contribuição comunitária, experiências de IA e governação responsável através de uma aplicação interativa."],
      loopdrive:["Conceito independente · Exploração inicial","Conceito inicial sobre como sistemas de mobilidade elétrica podem melhorar a eficiência energética através de uma utilização, recuperação e gestão mais inteligentes da energia disponível. O modelo de engenharia e a viabilidade ainda precisam de investigação e validação."]
    },
    capabilities:[
      ["Engenharia de IA e automação","Engenharia de prompts, integração de APIs LLM, pipelines RAG e agentes de IA. Automação de fluxos de trabalho com Zapier e Make, transformando desafios operacionais em software útil através do pensamento de processos e sistemas."],
      ["Software full-stack","Python e JavaScript/TypeScript com FastAPI, Flask, Node.js, React, MERN, Streamlit e Gradio. Bases de dados SQL, Git, CI/CD, Docker e implementação na cloud com AWS e Vercel."],
      ["Infraestrutura e recuperação de desastres","Configuração de switches e routers, DHCP/DNS, Active Directory, controladores de domínio, Hyper-V e Kubernetes, com experiência no projeto do centro regional de cópias de segurança da NSSF em Mombasa."],
      ["Sistemas empresariais","Implementação SAP e integração de módulos, implementações ERP/CRM, REST APIs e Postman, suporte a aplicações empresariais, validação e reconciliação de grandes volumes de registos."],
      ["Segurança e conformidade","Fundamentos de cibersegurança (Cisco), avaliação de ameaças e atualizações de configuração de rede (programa Mastercard), e revisões de conformidade de governação e proteção de dados."],
      ["Suporte e formação de utilizadores","Instalação de hardware, sistemas operativos e software para mais de 100 utilizadores. Resolução de problemas de acesso e conectividade, formação em novos sistemas e documentação para promover autonomia."]
    ],
    impact:[["Registos de clientes","Geridos e reconciliados"],["Utilizadores mantidos operacionais","Computação do utilizador final"],["Produtividade da equipa","Integração de módulos SAP"],["Centro de dados de reserva","Recuperação de desastres"],["Projetos entregues","Full-stack e Web3"],["Certificações","Segurança e engenharia"],["Diplomas","Software e ICT"]],
    timeline:{iat:["Diploma em Gestão de ICT","Diploma · IAT"],cmc:["Técnico de suporte IT","CMC Motors"],pjd:["Assistente ICT / SAP","P.J Dave Flowers"],alx:["Diploma em Engenharia de Software Full-stack","Diploma · ALX"],afya:["Afya — Sistema de Informação de Saúde","Projeto Afya"],nssf:["Técnico de suporte IT e conformidade","NSSF"],freelance:["Projetos tecnológicos independentes e freelance","Projetos independentes"]},
    experience:{freelance:["Projetos tecnológicos independentes e freelance","Desenvolvimento do SentinelLab AI, um protótipo de operações de segurança defensiva com prioridade offline, focado na visibilidade de ativos, acesso controlado, ingestão de eventos e descobertas de segurança."],nssf:["Técnico de suporte IT e conformidade","Apoio a revisões de conformidade e verificações de registos operacionais segundo procedimentos internos, requisitos de governação e práticas aplicáveis de proteção de dados."],pjd:["Assistente ICT / SAP","Apoio à implementação SAP e aos fluxos dos módulos, ajudando equipas a coordenar informação empresarial; o registo fornecido atribui a este trabalho uma melhoria de produtividade de 20%."],cmc:["Técnico de suporte IT","Instalação e configuração de sistemas operativos e software empresarial num ambiente com mais de 100 utilizadores."]},
    education:[["Diploma em Engenharia de Software Full-stack","Backend e bases de dados, segurança e qualidade, testes e depuração"],["Diploma em Gestão de ICT (DICTM)","Redes, suporte IT, análise de sistemas, gestão de bases de dados e administração de sistemas"]],
    certifications:[["Programa de experiência virtual em cibersegurança","Simulação profissional concluída, com tarefas de avaliação de ameaças e segurança de redes."],["Simulação profissional de programador e tecnologia","Simulação profissional concluída sobre o ciclo de vida do desenvolvimento de software e práticas de entrega."]],
    interests:["IA para o bem comum","Infraestrutura pública digital","Tecnologia agrícola","Sistemas de dados","Tecnologia centrada nas pessoas","Ferramentas de impacto social"]
  },
  ko: {
    projects:{
      "stacy-nails":["고객 웹사이트 · 예약, 계정, 영수증","나이로비 네일 기술자를 위한 예약 사이트입니다. 고객 계정, 예약 영수증, 실시간 가능 시간과 모바일 로그인 수정이 포함됩니다. 저장소에서는 결제, 고객 알림, 공개 URL이 확인되지 않았습니다."],
      sentinellab:["독립 개발 · 개발 중","자산 목록, 정책 기반 에이전트 접근 제어, 이벤트 수집, 보안 발견 사항, 재생 가능한 Wazuh 경고 데이터를 다루는 오프라인 우선 방어형 보안 운영 프로토타입입니다."],
      afya:["2025년 4월 – 2025년 5월","의료 제공자가 고객을 등록하고 프로그램 참여와 기록을 관리하며, API를 통해 외부 시스템에 고객 프로필을 제공하는 통합 플랫폼입니다."],
      auth:["풀스택 · 보안 · LLM","업계 표준 보안 관행을 적용한 가입, 로그인, 비밀번호 재설정 기능과 개발자에게 API 엔드포인트를 설명하는 LLM 기반 도우미입니다."],
      dex:["Web3 · 시스템 설계","시스템 설계와 API 통합부터 배포된 작동 프로토타입까지 독립적으로 구현한 풀스택 ERC-20 토큰 교환 애플리케이션입니다."],
      "agent-security":["독립 보안 연구 · 시나리오 기반 프로토타입","언어 모델 에이전트가 도구를 사용할 때 발생하는 위험을 프롬프트 인젝션, 과도한 권한, 방어 통제 사례로 살펴봅니다."],
      kenyadata:["독립 개발 · 프로토타입","데이터셋 탐색, 커뮤니티 참여, AI 실험, 책임 있는 데이터 거버넌스를 대화형 다중 섹션 앱으로 탐구하는 케냐 문화 데이터 플랫폼 개념입니다."],
      loopdrive:["독립 개념 · 초기 탐색","가용 에너지의 사용, 회수, 관리를 개선해 전기 모빌리티 시스템의 에너지 효율을 높이는 방법을 탐구하는 초기 개념입니다. 엔지니어링 모델과 실현 가능성은 추가 연구와 검증이 필요합니다."]
    },
    capabilities:[
      ["AI 및 자동화 엔지니어링","프롬프트 엔지니어링, LLM API 통합, RAG 파이프라인, AI 에이전트. Zapier와 Make를 활용한 워크플로 자동화와 운영 문제를 실제 소프트웨어로 전환하는 프로세스·시스템 사고."],
      ["풀스택 소프트웨어","Python, JavaScript/TypeScript, FastAPI, Flask, Node.js, React, MERN, Streamlit, Gradio. SQL 데이터베이스, Git, CI/CD, Docker, AWS 및 Vercel 클라우드 배포."],
      ["인프라 및 재해 복구","스위치와 라우터 구성, DHCP/DNS, Active Directory, 도메인 컨트롤러, Hyper-V, Kubernetes 및 NSSF 몸바사 지역 백업 데이터센터 프로젝트 실무 경험."],
      ["엔터프라이즈 시스템","SAP 구현과 모듈 통합, ERP/CRM 도입, REST API와 Postman, 엔터프라이즈 앱 지원, 대량 기록의 데이터 검증 및 조정."],
      ["보안 및 규정 준수","Cisco 사이버 보안 기초, 위협 평가와 네트워크 구성 업데이트(Mastercard 프로그램), 거버넌스·데이터 보호·규제 프레임워크에 대한 준수 검토."],
      ["최종 사용자 지원 및 교육","100명 이상의 사용자를 위한 하드웨어, 운영체제, 소프트웨어 설치. 로그인과 연결 문제 해결, 신규 시스템 교육, 사용자의 독립적 운영을 돕는 문서 작성."]
    ],
    impact:[["고객 등록","관리 및 대조"],["업무를 지속한 사용자","최종 사용자 컴퓨팅"],["팀 생산성","SAP 모듈 통합"],["백업 데이터센터","재해 복구"],["완료 프로젝트","풀스택 및 Web3"],["인증","보안 및 엔지니어링"],["디플로마","소프트웨어 및 ICT"]],
    timeline:{iat:["ICT 관리 디플로마","디플로마 · IAT"],cmc:["IT 지원 기술자","CMC Motors"],pjd:["ICT / SAP 보조","P.J Dave Flowers"],alx:["풀스택 소프트웨어 엔지니어링 디플로마","디플로마 · ALX"],afya:["Afya — 보건 정보 시스템","Afya 프로젝트"],nssf:["IT 지원 기술자 및 컴플라이언스 담당","NSSF"],freelance:["프리랜서 및 독립 기술 프로젝트","독립 프로젝트"]},
    experience:{freelance:["프리랜서 및 독립 기술 프로젝트","자산 가시성, 접근 제어, 이벤트 수집, 보안 발견 사항에 중점을 둔 오프라인 우선 방어형 보안 운영 프로토타입 SentinelLab AI를 개발하고 있습니다."],nssf:["IT 지원 기술자 및 컴플라이언스 담당","내부 절차, 거버넌스 요구사항, 적용 가능한 데이터 보호 관행에 따라 규정 준수 검토와 운영 기록 확인을 지원했습니다."],pjd:["ICT / SAP 보조","SAP 구현 및 모듈 관련 워크플로를 지원하고 기업 프로세스 전반의 비즈니스 정보 조정을 도왔습니다. 제공된 직무 기록은 이 업무에 따른 생산성 향상을 20%로 제시합니다."],cmc:["IT 지원 기술자","100명 이상의 사용자 환경에서 운영체제와 업무용 소프트웨어를 설치하고 구성했습니다."]},
    education:[["풀스택 소프트웨어 엔지니어링 디플로마","백엔드 및 데이터베이스, 보안 및 품질, 테스트 및 디버깅"],["ICT 관리 디플로마(DICTM)","네트워킹, IT 지원, 시스템 분석, 데이터베이스 관리, 시스템 관리"]],
    certifications:[["사이버 보안 가상 체험 프로그램","위협 평가와 네트워크 보안 작업을 포함한 직무 시뮬레이션을 완료했습니다."],["개발자 및 기술 직무 시뮬레이션","소프트웨어 개발 수명 주기와 제공 실무를 다루는 직무 시뮬레이션을 완료했습니다."]],
    interests:["공익을 위한 AI","디지털 공공 인프라","농업 기술","데이터 시스템","사람 중심 기술","사회적 영향 도구"]
  },
  de: {
    projects:{
      "stacy-nails":["Kundenwebsite · Buchung, Konten und Belege","Buchungswebsite für eine Nageltechnikerin in Nairobi mit Kundenkonten, Buchungsbelegen, Live-Verfügbarkeit und Korrekturen für den mobilen Login. Zahlungen, Kundenbenachrichtigungen und eine öffentliche Live-URL sind im Repository nicht bestätigt."],
      sentinellab:["Eigenständige Entwicklung · In Arbeit","Offline-orientierter Prototyp für defensive Sicherheitsabläufe mit Anlageninventar, richtliniengesteuertem Agentenzugriff, Ereigniserfassung, Sicherheitsbefunden und wiederholbaren Wazuh-Warnungsdaten."],
      afya:["Apr. 2025 – Mai 2025","Eine durchgängige Plattform für Gesundheitsdienstleister zur Registrierung von Klienten, Verwaltung von Programmteilnahmen und Nachverfolgung von Datensätzen. Eine API stellt Profile externen Systemen bereit."],
      auth:["Full-Stack · Sicherheit · LLM","Registrierung, Anmeldung und Passwortzurücksetzung nach etablierten Sicherheitspraktiken sowie ein LLM-Assistent, der Entwicklern die API-Endpunkte erklärt."],
      dex:["Web3 · Systemdesign","Eine eigenständig entwickelte Full-Stack-Anwendung zum Tausch von ERC-20-Token – vom Systemdesign und der API-Integration bis zum bereitgestellten funktionsfähigen Prototyp."],
      "agent-security":["Unabhängige Sicherheitsforschung · Szenariobasierter Prototyp","Szenariobasierte Untersuchung der Risiken, die entstehen, wenn Sprachmodell-Agenten Werkzeuge nutzen, darunter Prompt Injection, übermäßige Berechtigungen und defensive Kontrollen."],
      kenyadata:["Eigenständige Entwicklung · Prototyp","Konzept einer kenianischen Kulturdatenplattform zur Erkundung von Datensatzsuche, Community-Beiträgen, KI-Experimenten und verantwortungsvoller Datenverwaltung in einer interaktiven Anwendung."],
      loopdrive:["Eigenständiges Konzept · Erste Erkundung","Frühes Konzept zur Verbesserung der Energieeffizienz elektrischer Mobilität durch intelligentere Nutzung, Rückgewinnung und Verwaltung verfügbarer Energie. Das technische Modell und die Machbarkeit müssen noch erforscht und validiert werden."]
    },
    capabilities:[
      ["KI- und Automatisierungsengineering","Prompt Engineering, LLM-API-Integration, RAG-Pipelines und KI-Agenten. Workflow-Automatisierung mit Zapier und Make sowie Prozess- und Systemdenken, um betriebliche Herausforderungen in nutzbare Software zu verwandeln."],
      ["Full-Stack-Software","Python und JavaScript/TypeScript mit FastAPI, Flask, Node.js, React, MERN, Streamlit und Gradio. SQL-Datenbanken, Git, CI/CD, Docker sowie Cloud-Deployment auf AWS und Vercel."],
      ["Infrastruktur und Notfallwiederherstellung","Konfiguration von Switches und Routern, DHCP/DNS, Active Directory, Domänencontrollern, Hyper-V und Kubernetes sowie praktische Einblicke in das regionale NSSF-Backup-Rechenzentrumsprojekt in Mombasa."],
      ["Unternehmenssysteme","SAP-Implementierung und Modul-Integration, ERP/CRM-Rollouts, REST-APIs und Postman, Support für Unternehmensanwendungen sowie Datenvalidierung und Abgleich großer Datensätze."],
      ["Sicherheit und Compliance","Cybersecurity-Grundlagen (Cisco), Bedrohungsbewertung und Aktualisierung von Netzwerkkonfigurationen (Mastercard-Programm) sowie Compliance-Prüfungen zu Governance, Datenschutz und Regulierung."],
      ["Endanwender-Support und Schulung","Installation von Hardware, Betriebssystemen und Software für mehr als 100 Nutzer. Behebung von Anmelde- und Verbindungsproblemen, Schulung zu neuen Systemen und Dokumentation für selbstständige Nutzung."]
    ],
    impact:[["Kundenregistrierungen","Verwaltet und abgeglichen"],["Betriebsfähige Nutzer","Endanwender-Computing"],["Teamproduktivität","SAP-Modulintegration"],["Backup-Rechenzentrum","Notfallwiederherstellung"],["Abgeschlossene Projekte","Full-Stack und Web3"],["Zertifizierungen","Sicherheit und Engineering"],["Diplome","Software und ICT"]],
    timeline:{iat:["Diplom in ICT-Management","Diplom · IAT"],cmc:["IT-Support-Techniker","CMC Motors"],pjd:["ICT- / SAP-Assistent","P.J Dave Flowers"],alx:["Diplom in Full-Stack-Softwareentwicklung","Diplom · ALX"],afya:["Afya — Gesundheitsinformationssystem","Afya-Projekt"],nssf:["IT-Support-Techniker und Compliance-Beauftragter","NSSF"],freelance:["Freiberufliche und unabhängige Technologieprojekte","Unabhängige Projekte"]},
    experience:{freelance:["Freiberufliche und unabhängige Technologieprojekte","Entwicklung von SentinelLab AI, einem offline-orientierten Prototyp für defensive Sicherheitsabläufe mit Fokus auf Anlagenübersicht, kontrollierten Zugriff, Ereigniserfassung und Sicherheitsbefunde."],nssf:["IT-Support-Techniker und Compliance-Beauftragter","Unterstützung von Compliance-Prüfungen und Kontrollen betrieblicher Datensätze gemäß internen Verfahren, Governance-Anforderungen und geltenden Datenschutzpraktiken."],pjd:["ICT- / SAP-Assistent","Unterstützung der SAP-Implementierung und modulbezogener Abläufe sowie Koordination von Geschäftsinformationen über Unternehmensprozesse hinweg; der bereitgestellte Tätigkeitsnachweis schreibt dieser Arbeit eine Produktivitätssteigerung von 20 % zu."],cmc:["IT-Support-Techniker","Installation und Konfiguration von Betriebssystemen und Unternehmenssoftware für eine Nutzerumgebung mit mehr als 100 Personen."]},
    education:[["Diplom in Full-Stack-Softwareentwicklung","Backend und Datenbanken, Sicherheit und Qualität, Tests und Debugging"],["Diplom in ICT-Management (DICTM)","Netzwerke, IT-Support, Systemanalyse, Datenbankverwaltung und Systemadministration"]],
    certifications:[["Virtuelles Cybersecurity-Erfahrungsprogramm","Eine Arbeitssimulation mit Aufgaben zur Bedrohungsbewertung und Netzwerksicherheit wurde abgeschlossen."],["Arbeitssimulation für Entwickler und Technologie","Eine Arbeitssimulation zu Softwareentwicklungslebenszyklus und Bereitstellungspraktiken wurde abgeschlossen."]],
    interests:["KI für das Gemeinwohl","Digitale öffentliche Infrastruktur","Agrartechnologie","Datensysteme","Menschenzentrierte Technologie","Werkzeuge für gesellschaftliche Wirkung"]
  },
  hi: {
    projects:{
      "stacy-nails":["क्लाइंट वेबसाइट · बुकिंग, खाते और रसीदें","नैरोबी की नेल तकनीशियन के लिए बुकिंग वेबसाइट, जिसमें ग्राहक खाते, बुकिंग रसीदें, लाइव उपलब्धता और मोबाइल लॉगिन सुधार शामिल हैं। रिपॉज़िटरी से भुगतान, ग्राहक सूचनाएँ और सार्वजनिक लाइव URL की पुष्टि नहीं हुई है।"],
      sentinellab:["स्वतंत्र निर्माण · विकासाधीन","ऑफलाइन-प्रथम रक्षात्मक सुरक्षा संचालन प्रोटोटाइप, जिसमें एसेट इन्वेंटरी, नीति-नियंत्रित एजेंट एक्सेस, इवेंट इनजेशन, सुरक्षा निष्कर्ष और दोबारा चलाए जा सकने वाले Wazuh अलर्ट डेटा शामिल हैं।"],
      afya:["अप्रैल 2025 – मई 2025","स्वास्थ्य सेवा प्रदाताओं के लिए क्लाइंट पंजीकरण, कार्यक्रम नामांकन प्रबंधन और रिकॉर्ड ट्रैक करने वाला संपूर्ण प्लेटफ़ॉर्म, जिसकी API बाहरी प्रणालियों को क्लाइंट प्रोफ़ाइल उपलब्ध कराती है।"],
      auth:["फुल-स्टैक · सुरक्षा · LLM","उद्योग-मानक सुरक्षा प्रथाओं पर आधारित पंजीकरण, लॉगिन और पासवर्ड रीसेट, साथ में LLM-संचालित सहायक जो डेवलपर्स को API एंडपॉइंट समझाता है।"],
      dex:["Web3 · सिस्टम डिज़ाइन","ERC-20 टोकन स्वैप करने वाला फुल-स्टैक एप्लिकेशन, जिसे सिस्टम डिज़ाइन और API एकीकरण से लेकर तैनात कार्यशील प्रोटोटाइप तक स्वतंत्र रूप से बनाया गया।"],
      "agent-security":["स्वतंत्र सुरक्षा शोध · परिदृश्य-आधारित प्रोटोटाइप","टूल का उपयोग करने वाले भाषा-मॉडल एजेंटों से उत्पन्न जोखिमों का परिदृश्य-आधारित अध्ययन, जिसमें प्रॉम्प्ट इंजेक्शन, अत्यधिक अनुमतियाँ और रक्षात्मक नियंत्रण शामिल हैं।"],
      kenyadata:["स्वतंत्र निर्माण · प्रोटोटाइप","केन्याई सांस्कृतिक डेटा प्लेटफ़ॉर्म की अवधारणा, जो इंटरैक्टिव बहु-खंड एप्लिकेशन के माध्यम से डेटासेट खोज, समुदाय योगदान, AI प्रयोग और जिम्मेदार डेटा प्रशासन का अध्ययन करती है।"],
      loopdrive:["स्वतंत्र अवधारणा · प्रारंभिक खोज","प्रारंभिक अवधारणा जो उपलब्ध ऊर्जा के बेहतर उपयोग, पुनर्प्राप्ति और प्रबंधन के माध्यम से इलेक्ट्रिक मोबिलिटी की ऊर्जा दक्षता बढ़ाने के तरीकों का अध्ययन करती है। इंजीनियरिंग मॉडल और व्यवहार्यता पर अभी शोध और सत्यापन आवश्यक है।"]
    },
    capabilities:[
      ["AI और ऑटोमेशन इंजीनियरिंग","प्रॉम्प्ट इंजीनियरिंग, LLM API एकीकरण, RAG पाइपलाइन और AI एजेंट। Zapier और Make के साथ वर्कफ़्लो ऑटोमेशन तथा प्रक्रिया और सिस्टम सोच के ज़रिए परिचालन समस्याओं को उपयोगी सॉफ़्टवेयर में बदलना।"],
      ["फुल-स्टैक सॉफ़्टवेयर","Python और JavaScript/TypeScript के साथ FastAPI, Flask, Node.js, React, MERN, Streamlit और Gradio। SQL डेटाबेस, Git, CI/CD, Docker और AWS तथा Vercel पर क्लाउड डिप्लॉयमेंट।"],
      ["इन्फ्रास्ट्रक्चर और आपदा पुनर्प्राप्ति","स्विच और राउटर कॉन्फ़िगरेशन, DHCP/DNS, Active Directory, डोमेन कंट्रोलर, Hyper-V और Kubernetes; साथ ही Mombasa में NSSF के क्षेत्रीय बैकअप डेटा सेंटर प्रोजेक्ट का व्यावहारिक अनुभव।"],
      ["एंटरप्राइज़ सिस्टम","SAP कार्यान्वयन और मॉड्यूल एकीकरण, ERP/CRM रोलआउट, REST API और Postman, एंटरप्राइज़ एप्लिकेशन सहायता तथा बड़े रिकॉर्ड सेट में डेटा सत्यापन और मिलान।"],
      ["सुरक्षा और अनुपालन","साइबर सुरक्षा की बुनियाद (Cisco), खतरे का आकलन और नेटवर्क कॉन्फ़िगरेशन अपडेट (Mastercard कार्यक्रम), तथा शासन, डेटा सुरक्षा और नियामक ढाँचों के अनुपालन की समीक्षा।"],
      ["अंतिम उपयोगकर्ता सहायता और प्रशिक्षण","100 से अधिक उपयोगकर्ताओं के लिए हार्डवेयर, ऑपरेटिंग सिस्टम और सॉफ़्टवेयर इंस्टॉल करना। लॉगिन और कनेक्टिविटी समस्याओं का समाधान, नए सिस्टम पर प्रशिक्षण और स्वतंत्र उपयोग में मदद करने वाले दस्तावेज़ तैयार करना।"]
    ],
    impact:[["क्लाइंट पंजीकरण","प्रबंधित और मिलान किए गए"],["सक्रिय रखे गए उपयोगकर्ता","अंतिम उपयोगकर्ता कंप्यूटिंग"],["टीम उत्पादकता","SAP मॉड्यूल एकीकरण"],["बैकअप डेटा सेंटर","आपदा पुनर्प्राप्ति"],["डिलीवर किए गए प्रोजेक्ट","फुल-स्टैक और Web3"],["प्रमाणपत्र","सुरक्षा और इंजीनियरिंग"],["डिप्लोमा","सॉफ़्टवेयर और ICT"]],
    timeline:{iat:["ICT प्रबंधन में डिप्लोमा","डिप्लोमा · IAT"],cmc:["IT सपोर्ट तकनीशियन","CMC Motors"],pjd:["ICT / SAP सहायक","P.J Dave Flowers"],alx:["फुल-स्टैक सॉफ़्टवेयर इंजीनियरिंग में डिप्लोमा","डिप्लोमा · ALX"],afya:["Afya — स्वास्थ्य सूचना प्रणाली","Afya प्रोजेक्ट"],nssf:["IT सपोर्ट तकनीशियन और अनुपालन अधिकारी","NSSF"],freelance:["फ्रीलांस और स्वतंत्र तकनीकी परियोजनाएँ","स्वतंत्र परियोजनाएँ"]},
    experience:{freelance:["फ्रीलांस और स्वतंत्र तकनीकी परियोजनाएँ","SentinelLab AI विकसित कर रहे हैं, जो ऑफलाइन-प्रथम रक्षात्मक सुरक्षा संचालन प्रोटोटाइप है और एसेट दृश्यता, नियंत्रित पहुँच, इवेंट इनजेशन तथा सुरक्षा निष्कर्षों पर केंद्रित है।"],nssf:["IT सपोर्ट तकनीशियन और अनुपालन अधिकारी","आंतरिक प्रक्रियाओं, शासन आवश्यकताओं और लागू डेटा-सुरक्षा प्रथाओं के अनुसार अनुपालन समीक्षा तथा परिचालन रिकॉर्ड जाँच में सहायता की।"],pjd:["ICT / SAP सहायक","SAP कार्यान्वयन और मॉड्यूल वर्कफ़्लो में सहायता की तथा एंटरप्राइज़ प्रक्रियाओं में व्यावसायिक जानकारी के समन्वय में मदद की; उपलब्ध भूमिका रिकॉर्ड इस कार्य से 20% उत्पादकता सुधार जोड़ता है।"],cmc:["IT सपोर्ट तकनीशियन","100 से अधिक लोगों के उपयोगकर्ता वातावरण के लिए ऑपरेटिंग सिस्टम और व्यावसायिक सॉफ़्टवेयर इंस्टॉल और कॉन्फ़िगर किए।"]},
    education:[["फुल-स्टैक सॉफ़्टवेयर इंजीनियरिंग में डिप्लोमा","बैकएंड और डेटाबेस, सुरक्षा और गुणवत्ता, परीक्षण और डीबगिंग"],["ICT प्रबंधन में डिप्लोमा (DICTM)","नेटवर्किंग, IT सहायता, सिस्टम विश्लेषण, डेटाबेस प्रबंधन और सिस्टम प्रशासन"]],
    certifications:[["साइबर सुरक्षा वर्चुअल एक्सपीरियंस प्रोग्राम","खतरे के आकलन और नेटवर्क सुरक्षा कार्यों वाली जॉब सिमुलेशन पूरी की।"],["डेवलपर और टेक्नोलॉजी जॉब सिमुलेशन","सॉफ़्टवेयर विकास जीवनचक्र और डिलीवरी प्रथाओं पर जॉब सिमुलेशन पूरी की।"]],
    interests:["जनहित के लिए AI","डिजिटल सार्वजनिक अवसंरचना","कृषि प्रौद्योगिकी","डेटा सिस्टम","मानव-केंद्रित प्रौद्योगिकी","सामाजिक प्रभाव के उपकरण"]
  },
  it: {
    projects:{
      "stacy-nails":["Sito cliente · Prenotazioni, account e ricevute","Sito di prenotazione per una tecnica di unghie a Nairobi, con account clienti, ricevute, disponibilità in tempo reale e correzioni di accesso mobile. Il repository non conferma pagamenti, notifiche o un URL pubblico."],
      sentinellab:["Sviluppo indipendente · In corso","Prototipo di operazioni di sicurezza difensiva offline-first con inventario delle risorse, accesso degli agenti controllato da policy, acquisizione di eventi, risultati di sicurezza e dati di avvisi Wazuh riproducibili."],
      afya:["Apr 2025 – Mag 2025","Piattaforma completa per consentire agli operatori sanitari di registrare i clienti, gestire le iscrizioni ai programmi e seguire i record, con un'API che rende i profili accessibili ai sistemi esterni."],
      auth:["Full-stack · Sicurezza · LLM","Registrazione, accesso e reimpostazione della password basati su pratiche di sicurezza standard, oltre a un assistente LLM che spiega agli sviluppatori gli endpoint API."],
      dex:["Web3 · Progettazione dei sistemi","Applicazione full-stack per lo scambio di token ERC-20, realizzata in autonomia dalla progettazione del sistema e integrazione API fino a un prototipo funzionante distribuito."],
      "agent-security":["Ricerca indipendente sulla sicurezza · Prototipo basato su scenari","Esplorazione basata su scenari dei rischi che emergono quando gli agenti dei modelli linguistici usano strumenti, tra cui prompt injection, permessi eccessivi e controlli difensivi."],
      kenyadata:["Sviluppo indipendente · Prototipo","Concept di piattaforma di dati culturali kenioti che esplora la scoperta di dataset, il contributo della comunità, la sperimentazione AI e la governance responsabile dei dati tramite un'applicazione interattiva."],
      loopdrive:["Concept indipendente · Esplorazione iniziale","Concept iniziale su come i sistemi di mobilità elettrica possano migliorare l'efficienza energetica attraverso un uso, recupero e gestione più intelligenti dell'energia disponibile. Il modello ingegneristico e la fattibilità richiedono ancora ricerca e convalida."]
    },
    capabilities:[
      ["Ingegneria AI e automazione","Prompt engineering, integrazione API LLM, pipeline RAG e agenti AI. Automazione dei flussi con Zapier e Make e pensiero orientato a processi e sistemi per trasformare le difficoltà operative in software utile."],
      ["Software full-stack","Python e JavaScript/TypeScript con FastAPI, Flask, Node.js, React, MERN, Streamlit e Gradio. Database SQL, Git, CI/CD, Docker e distribuzione cloud su AWS e Vercel."],
      ["Infrastruttura e disaster recovery","Configurazione di switch e router, DHCP/DNS, Active Directory, controller di dominio, Hyper-V e Kubernetes, con esperienza pratica nel progetto del centro dati di backup regionale NSSF a Mombasa."],
      ["Sistemi aziendali","Implementazione SAP e integrazione dei moduli, rollout ERP/CRM, REST API e Postman, supporto alle applicazioni aziendali, convalida e riconciliazione di grandi volumi di record."],
      ["Sicurezza e conformità","Fondamenti di cybersecurity (Cisco), valutazione delle minacce e aggiornamenti della configurazione di rete (programma Mastercard), oltre a verifiche di conformità su governance, protezione dei dati e normative."],
      ["Supporto e formazione degli utenti","Installazione di hardware, sistemi operativi e software per oltre 100 utenti. Risoluzione di problemi di accesso e connettività, formazione sui nuovi sistemi e documentazione per favorire l'autonomia."]
    ],
    impact:[["Registrazioni dei clienti","Gestite e riconciliate"],["Utenti mantenuti operativi","Informatica per utenti finali"],["Produttività del team","Integrazione moduli SAP"],["Centro dati di backup","Disaster recovery"],["Progetti consegnati","Full-stack e Web3"],["Certificazioni","Sicurezza e ingegneria"],["Diplomi","Software e ICT"]],
    timeline:{iat:["Diploma in gestione ICT","Diploma · IAT"],cmc:["Tecnico di supporto IT","CMC Motors"],pjd:["Assistente ICT / SAP","P.J Dave Flowers"],alx:["Diploma in ingegneria software full-stack","Diploma · ALX"],afya:["Afya — Sistema informativo sanitario","Progetto Afya"],nssf:["Tecnico di supporto IT e responsabile conformità","NSSF"],freelance:["Progetti tecnologici indipendenti e freelance","Progetti indipendenti"]},
    experience:{freelance:["Progetti tecnologici indipendenti e freelance","Sviluppo di SentinelLab AI, un prototipo offline-first di operazioni di sicurezza difensiva incentrato sulla visibilità delle risorse, l'accesso controllato, l'acquisizione di eventi e i risultati di sicurezza."],nssf:["Tecnico di supporto IT e responsabile conformità","Supporto alle verifiche di conformità e ai controlli dei registri operativi secondo procedure interne, requisiti di governance e pratiche applicabili di protezione dei dati."],pjd:["Assistente ICT / SAP","Supporto all'implementazione SAP e ai flussi dei moduli, aiutando i team a coordinare le informazioni aziendali; il record del ruolo fornito attribuisce a questo lavoro un miglioramento della produttività del 20%."],cmc:["Tecnico di supporto IT","Installazione e configurazione di sistemi operativi e software aziendale per un ambiente con oltre 100 utenti."]},
    education:[["Diploma in ingegneria software full-stack","Backend e database, sicurezza e qualità, test e debugging"],["Diploma in gestione ICT (DICTM)","Reti, supporto IT, analisi dei sistemi, gestione dei database e amministrazione dei sistemi"]],
    certifications:[["Programma di esperienza virtuale in cybersecurity","Completata una simulazione lavorativa con attività di valutazione delle minacce e sicurezza di rete."],["Simulazione lavorativa per sviluppatori e tecnologia","Completata una simulazione lavorativa sul ciclo di vita dello sviluppo software e sulle pratiche di rilascio."]],
    interests:["AI per il bene comune","Infrastruttura pubblica digitale","Tecnologia agricola","Sistemi di dati","Tecnologia incentrata sulle persone","Strumenti per l'impatto sociale"]
  }
};

export function getHomeDataCopy(locale: Locale): HomeDataCopy {
  return translations[locale] ?? en;
}

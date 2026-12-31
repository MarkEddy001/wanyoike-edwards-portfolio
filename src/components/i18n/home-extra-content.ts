import type { Locale } from "./LanguageProvider";

type SkillCopy = readonly [string, string, string];
type Pair = readonly [string, string];
type ExtraCopy = {
  skills: SkillCopy[];
  techGroups: Record<string,string>;
  network: [string,string,string][];
  networkFlow: [string,string,string,string,string];
  beyondCode: Pair[];
  research: Pair[];
  researchTags: string[];
};

const en: ExtraCopy = {
  skills:[
    ["Languages & data","Programming and query languages used across application and data work.","Explore software projects"],
    ["AI & intelligent systems","Building blocks for LLM-powered products and assistant workflows.","Explore AI-related projects"],
    ["Frontend engineering","Interfaces and responsive web applications.","Explore the Afya project"],
    ["Backend & APIs","Application services, integrations and data-backed endpoints.","Explore SentinelLab AI"],
    ["Automation & delivery","Connecting tools and improving repeatable workflows.","Explore independent project work"],
    ["Infrastructure & systems","Core IT operations, network services and virtualized environments.","Explore professional experience"],
    ["Security & cryptography","Security fundamentals, secure application practices and foundational cryptography concepts.","Explore SentinelLab AI and security credentials"],
    ["Web3 & digital assets","A project-based introduction to decentralized application patterns.","Explore selected projects"]
  ],
  techGroups:{"Backend & AI":"Backend & AI","Application development":"Application development","Frontend":"Frontend","Backend & APIs":"Backend & APIs","Data":"Data","Web3 exploration":"Web3 exploration","Development workflow":"Development workflow","Infrastructure":"Infrastructure"},
  network:[
    ["DNS","Name resolution","DNS translates a service name into the network address a client needs to reach it."],
    ["DHCP","Address assignment","DHCP provides clients with network configuration such as an IP address, gateway and DNS server."],
    ["Active Directory","Identity & access","Directory services centralise identity, authentication and access to managed resources."]
  ],
  networkFlow:["CLIENT","DNS SERVER","DHCP SERVER","DIRECTORY SERVICE","NETWORK RESOURCE"],
  beyondCode:[
    ["AI, AGI & intelligent agents","Reasoning systems, agent workflows, model evaluation, human oversight and the open research questions around general intelligence."],
    ["Blockchain & Web3","Decentralized applications, Solidity, smart-contract patterns, token standards and exchange mechanisms."],
    ["Cryptography & security","The foundations of digital trust: hashing, public-key concepts, signatures, secure APIs and post-quantum migration."],
    ["Software engineering","Reliable application architecture, maintainable APIs, testing, developer experience and full-stack product delivery."],
    ["DevOps & automation","Connecting development and operations through repeatable workflows, CI/CD, observability and supervised automation."],
    ["Data & digital infrastructure","Information systems, data quality, interoperability and technology that helps essential services operate more reliably."]
  ],
  research:[
    ["NIST responds to new research on cryptographic security","NIST says its current post-quantum standards remain sound while urging organizations to accelerate careful migration away from quantum-vulnerable cryptography."],
    ["How AI alignment is measured","A practical overview of static evaluations, monitoring during training and deployment, and adversarial auditing—along with the limits of each method."],
    ["The demand for frontier intelligence","OpenAI reports increased business use of large reasoning models and examines how usage varies across technical roles and task categories."],
    ["Transitioning to post-quantum cryptography standards","NIST's finalized migration report describes the move from quantum-vulnerable public-key standards toward post-quantum signature and key-establishment schemes."]
  ],
  researchTags:["CRYPTOGRAPHY","AI EVALUATION","AI IN THE WORKPLACE","POST-QUANTUM MIGRATION"]
};

const translations: Partial<Record<Locale, ExtraCopy>> = {
"zh-CN":{
skills:[
["编程语言与数据","应用程序和数据工作中使用的编程与查询语言。","探索软件项目"],
["AI 与智能系统","构建 LLM 产品和智能助手工作流的基础组件。","探索 AI 相关项目"],
["前端工程","用户界面与响应式 Web 应用。","探索 Afya 项目"],
["后端与 API","应用服务、集成和数据驱动的端点。","探索 SentinelLab AI"],
["自动化与交付","连接工具并改进可重复的工作流。","探索独立项目"],
["基础设施与系统","核心 IT 运维、网络服务和虚拟化环境。","探索专业经历"],
["安全与密码学","安全基础、安全应用实践和密码学基础概念。","探索 SentinelLab AI 与安全凭证"],
["Web3 与数字资产","通过项目了解去中心化应用模式。","探索精选项目"]
],
techGroups:{"Backend & AI":"后端与 AI","Application development":"应用开发","Frontend":"前端","Backend & APIs":"后端与 API","Data":"数据","Web3 exploration":"Web3 探索","Development workflow":"开发流程","Infrastructure":"基础设施"},
network:[["DNS","名称解析","DNS 将服务名称转换为客户端访问服务所需的网络地址。"],["DHCP","地址分配","DHCP 为客户端提供 IP 地址、网关和 DNS 服务器等网络配置。"],["Active Directory","身份与访问","目录服务集中管理身份、身份验证以及对受管资源的访问。"]],
networkFlow:["客户端","DNS 服务器","DHCP 服务器","目录服务","网络资源"],
beyondCode:[["AI、AGI 与智能代理","推理系统、代理工作流、模型评估、人类监督，以及通用智能相关的开放研究问题。"],["区块链与 Web3","去中心化应用、Solidity、智能合约模式、代币标准和交易机制。"],["密码学与安全","数字信任的基础：哈希、公钥概念、数字签名、安全 API 和后量子迁移。"],["软件工程","可靠的应用架构、易维护的 API、测试、开发者体验和全栈产品交付。"],["DevOps 与自动化","通过可重复的工作流、CI/CD、可观测性和受监督的自动化连接开发与运维。"],["数据与数字基础设施","信息系统、数据质量、互操作性，以及帮助关键服务更可靠运行的技术。"]],
research:[["NIST 对密码安全领域的新研究作出回应","NIST 表示当前后量子标准仍然可靠，同时敦促组织加快谨慎迁移，远离易受量子计算影响的密码技术。"],["如何衡量 AI 对齐","介绍静态评估、训练与部署期间的监测以及对抗性审计，并说明各方法的局限。"],["前沿智能的需求","OpenAI 报告称企业对大型推理模型的使用有所增加，并研究其在技术岗位和任务类别中的使用差异。"],["向后量子密码标准过渡","NIST 最终版迁移报告介绍了从易受量子攻击的公钥标准转向后量子签名和密钥建立方案的过程。"]],
researchTags:["密码学","AI 评估","职场中的 AI","后量子迁移"]
},
ja:{
skills:[
["言語とデータ","アプリケーション開発やデータ業務で使うプログラミング言語とクエリ言語。","ソフトウェアプロジェクトを見る"],
["AI・インテリジェントシステム","LLM 製品やアシスタントのワークフローを構築する基礎技術。","AI 関連プロジェクトを見る"],
["フロントエンド開発","ユーザーインターフェースとレスポンシブ Web アプリケーション。","Afya プロジェクトを見る"],
["バックエンドと API","アプリケーションサービス、統合、データ駆動型エンドポイント。","SentinelLab AI を見る"],
["自動化とデリバリー","ツールを連携し、再現可能なワークフローを改善。","独立プロジェクトを見る"],
["インフラとシステム","IT 運用、ネットワークサービス、仮想化環境。","職務経験を見る"],
["セキュリティと暗号技術","セキュリティの基礎、安全なアプリケーション実践、暗号技術の基本概念。","SentinelLab AI とセキュリティ資格を見る"],
["Web3 とデジタル資産","プロジェクトを通じて分散型アプリケーションのパターンを学ぶ。","主なプロジェクトを見る"]
],
techGroups:{"Backend & AI":"バックエンドと AI","Application development":"アプリケーション開発","Frontend":"フロントエンド","Backend & APIs":"バックエンドと API","Data":"データ","Web3 exploration":"Web3 の探求","Development workflow":"開発ワークフロー","Infrastructure":"インフラ"},
network:[["DNS","名前解決","DNS はサービス名を、クライアントが接続に必要とするネットワークアドレスへ変換します。"],["DHCP","アドレス割り当て","DHCP は IP アドレス、ゲートウェイ、DNS サーバーなどのネットワーク設定をクライアントに提供します。"],["Active Directory","ID とアクセス","ディレクトリサービスは ID、認証、管理対象リソースへのアクセスを一元管理します。"]],
networkFlow:["クライアント","DNS サーバー","DHCP サーバー","ディレクトリサービス","ネットワークリソース"],
beyondCode:[["AI、AGI とインテリジェントエージェント","推論システム、エージェントのワークフロー、モデル評価、人間による監督、汎用人工知能をめぐる研究課題。"],["ブロックチェーンと Web3","分散型アプリケーション、Solidity、スマートコントラクトのパターン、トークン規格、交換メカニズム。"],["暗号技術とセキュリティ","デジタル信頼の基礎となるハッシュ、公公開鍵の概念、署名、安全な API、耐量子暗号への移行。"],["ソフトウェアエンジニアリング","信頼性の高いアプリケーション設計、保守しやすい API、テスト、開発者体験、フルスタック製品開発。"],["DevOps と自動化","再現可能なワークフロー、CI/CD、可観測性、監督付き自動化による開発と運用の連携。"],["データとデジタルインフラ","情報システム、データ品質、相互運用性、重要なサービスをより安定して運用する技術。"]],
research:[["NIST、暗号セキュリティに関する新たな研究に対応","NIST は現在の耐量子標準は引き続き有効としつつ、量子計算に脆弱な暗号から慎重に移行するよう組織に促しています。"],["AI アラインメントの測定方法","静的評価、学習・展開中のモニタリング、敵対的監査の実践的な概要と、それぞれの限界を紹介します。"],["最先端の知能に対する需要","OpenAI は大規模推論モデルの企業利用増加を報告し、技術職やタスクごとの利用傾向を検討しています。"],["耐量子暗号標準への移行","NIST の最終移行報告書は、量子に脆弱な公開鍵標準から耐量子署名および鍵確立方式への移行を説明しています。"]],
researchTags:["暗号技術","AI 評価","職場での AI","耐量子移行"]
},
ar:{
skills:[
["اللغات والبيانات","لغات البرمجة والاستعلام المستخدمة في تطوير التطبيقات وأعمال البيانات.","استكشف مشاريع البرمجيات"],
["الذكاء الاصطناعي والأنظمة الذكية","المكونات الأساسية لبناء منتجات LLM وسير عمل المساعدات الذكية.","استكشف مشاريع الذكاء الاصطناعي"],
["هندسة الواجهات الأمامية","واجهات المستخدم وتطبيقات الويب المتجاوبة.","استكشف مشروع Afya"],
["الأنظمة الخلفية وواجهات API","خدمات التطبيقات والتكامل ونقاط النهاية المعتمدة على البيانات.","استكشف SentinelLab AI"],
["الأتمتة والتسليم","ربط الأدوات وتحسين سير العمل القابل للتكرار.","استكشف المشاريع المستقلة"],
["البنية التحتية والأنظمة","عمليات تقنية المعلومات الأساسية وخدمات الشبكة والبيئات الافتراضية.","استكشف الخبرة المهنية"],
["الأمن والتشفير","أساسيات الأمن وممارسات التطبيقات الآمنة ومفاهيم التشفير الأساسية.","استكشف SentinelLab AI والمؤهلات الأمنية"],
["Web3 والأصول الرقمية","مدخل قائم على المشاريع إلى أنماط التطبيقات اللامركزية.","استكشف المشاريع المختارة"]
],
techGroups:{"Backend & AI":"الأنظمة الخلفية والذكاء الاصطناعي","Application development":"تطوير التطبيقات","Frontend":"الواجهات الأمامية","Backend & APIs":"الأنظمة الخلفية وواجهات API","Data":"البيانات","Web3 exploration":"استكشاف Web3","Development workflow":"سير عمل التطوير","Infrastructure":"البنية التحتية"},
network:[["DNS","حل أسماء النطاقات","يحوّل DNS اسم الخدمة إلى عنوان الشبكة الذي يحتاجه العميل للوصول إليها."],["DHCP","تخصيص العناوين","يوفر DHCP للعملاء إعدادات الشبكة مثل عنوان IP والبوابة وخادم DNS."],["Active Directory","الهوية والوصول","تجمع خدمات الدليل إدارة الهوية والمصادقة والوصول إلى الموارد المُدارة في مكان واحد."]],
networkFlow:["العميل","خادم DNS","خادم DHCP","خدمة الدليل","مورد الشبكة"],
beyondCode:[["الذكاء الاصطناعي وAGI والوكلاء الأذكياء","أنظمة الاستدلال وسير عمل الوكلاء وتقييم النماذج والإشراف البشري والأسئلة البحثية المفتوحة حول الذكاء العام."],["Blockchain وWeb3","التطبيقات اللامركزية وSolidity وأنماط العقود الذكية ومعايير الرموز وآليات التبادل."],["التشفير والأمن","أسس الثقة الرقمية: التجزئة ومفاهيم المفتاح العام والتوقيعات وواجهات API الآمنة والانتقال إلى التشفير ما بعد الكمي."],["هندسة البرمجيات","هندسة تطبيقات موثوقة وواجهات API قابلة للصيانة والاختبار وتجربة المطور وتسليم المنتجات المتكاملة."],["DevOps والأتمتة","ربط التطوير والعمليات عبر سير عمل قابل للتكرار وCI/CD وقابلية المراقبة والأتمتة الخاضعة للإشراف."],["البيانات والبنية التحتية الرقمية","أنظمة المعلومات وجودة البيانات وقابلية التشغيل البيني والتقنيات التي تساعد الخدمات الأساسية على العمل بموثوقية أكبر."]],
research:[["NIST ترد على أبحاث جديدة حول أمن التشفير","تؤكد NIST أن معاييرها الحالية لما بعد الكم ما زالت سليمة، مع حث المؤسسات على تسريع الانتقال المدروس بعيداً عن التشفير المعرض لمخاطر الحوسبة الكمية."],["كيف يُقاس توافق الذكاء الاصطناعي","نظرة عملية على التقييمات الثابتة والمراقبة أثناء التدريب والنشر والتدقيق الخصومي، إلى جانب حدود كل أسلوب."],["الطلب على الذكاء المتقدم","تفيد OpenAI بزيادة استخدام الشركات لنماذج الاستدلال الكبيرة وتبحث اختلاف الاستخدام حسب الأدوار التقنية وفئات المهام."],["الانتقال إلى معايير التشفير ما بعد الكمي","يشرح تقرير الانتقال النهائي من NIST التحول من معايير المفتاح العام المعرضة للحوسبة الكمية إلى التوقيعات وآليات إنشاء المفاتيح ما بعد الكمية."]],
researchTags:["التشفير","تقييم الذكاء الاصطناعي","الذكاء الاصطناعي في العمل","الانتقال لما بعد الكم"]
},
es:{
skills:[
["Lenguajes y datos","Lenguajes de programación y consulta utilizados en aplicaciones y trabajo con datos.","Explorar proyectos de software"],
["IA y sistemas inteligentes","Componentes básicos para productos basados en LLM y flujos de asistentes.","Explorar proyectos de IA"],
["Ingeniería frontend","Interfaces y aplicaciones web adaptables.","Explorar el proyecto Afya"],
["Backend y API","Servicios de aplicación, integraciones y endpoints basados en datos.","Explorar SentinelLab AI"],
["Automatización y entrega","Conectar herramientas y mejorar flujos de trabajo repetibles.","Explorar proyectos independientes"],
["Infraestructura y sistemas","Operaciones IT, servicios de red y entornos virtualizados.","Explorar experiencia profesional"],
["Seguridad y criptografía","Fundamentos de seguridad, prácticas de aplicaciones seguras y conceptos básicos de criptografía.","Explorar SentinelLab AI y credenciales de seguridad"],
["Web3 y activos digitales","Introducción práctica a patrones de aplicaciones descentralizadas.","Explorar proyectos seleccionados"]
],
techGroups:{"Backend & AI":"Backend e IA","Application development":"Desarrollo de aplicaciones","Frontend":"Frontend","Backend & APIs":"Backend y API","Data":"Datos","Web3 exploration":"Exploración Web3","Development workflow":"Flujo de desarrollo","Infrastructure":"Infraestructura"},
network:[["DNS","Resolución de nombres","DNS traduce el nombre de un servicio a la dirección de red que necesita un cliente para acceder a él."],["DHCP","Asignación de direcciones","DHCP proporciona a los clientes configuración de red como dirección IP, puerta de enlace y servidor DNS."],["Active Directory","Identidad y acceso","Los servicios de directorio centralizan la identidad, la autenticación y el acceso a recursos administrados."]],
networkFlow:["CLIENTE","SERVIDOR DNS","SERVIDOR DHCP","SERVICIO DE DIRECTORIO","RECURSO DE RED"],
beyondCode:[["IA, AGI y agentes inteligentes","Sistemas de razonamiento, flujos de agentes, evaluación de modelos, supervisión humana y preguntas abiertas sobre la inteligencia general."],["Blockchain y Web3","Aplicaciones descentralizadas, Solidity, patrones de contratos inteligentes, estándares de tokens y mecanismos de intercambio."],["Criptografía y seguridad","Fundamentos de la confianza digital: hashing, conceptos de clave pública, firmas, API seguras y migración poscuántica."],["Ingeniería de software","Arquitectura de aplicaciones fiable, API mantenibles, pruebas, experiencia del desarrollador y entrega de productos full-stack."],["DevOps y automatización","Conectar desarrollo y operaciones mediante flujos repetibles, CI/CD, observabilidad y automatización supervisada."],["Datos e infraestructura digital","Sistemas de información, calidad de datos, interoperabilidad y tecnología que ayuda a los servicios esenciales a funcionar con mayor fiabilidad."]],
research:[["NIST responde a nuevas investigaciones sobre seguridad criptográfica","NIST afirma que sus estándares poscuánticos actuales siguen siendo sólidos y anima a las organizaciones a acelerar una migración cuidadosa desde la criptografía vulnerable a la computación cuántica."],["Cómo se mide la alineación de la IA","Resumen práctico de evaluaciones estáticas, supervisión durante el entrenamiento y despliegue, y auditoría adversarial, junto con los límites de cada método."],["La demanda de inteligencia de frontera","OpenAI informa de un mayor uso empresarial de grandes modelos de razonamiento y analiza las diferencias por roles técnicos y categorías de tareas."],["Transición a los estándares de criptografía poscuántica","El informe final de migración de NIST describe el paso de estándares de clave pública vulnerables a la computación cuántica hacia firmas y esquemas de establecimiento de claves poscuánticos."]],
researchTags:["CRIPTOGRAFÍA","EVALUACIÓN DE IA","IA EN EL TRABAJO","MIGRACIÓN POSCUÁNTICA"]
},
fr:{
skills:[
["Langages et données","Langages de programmation et de requête utilisés dans les applications et le travail sur les données.","Explorer les projets logiciels"],
["IA et systèmes intelligents","Éléments de base des produits fondés sur les LLM et des flux d’assistants.","Explorer les projets liés à l’IA"],
["Ingénierie frontend","Interfaces et applications Web adaptatives.","Explorer le projet Afya"],
["Backend et API","Services applicatifs, intégrations et points de terminaison pilotés par les données.","Explorer SentinelLab AI"],
["Automatisation et livraison","Connecter les outils et améliorer les processus reproductibles.","Explorer les projets indépendants"],
["Infrastructure et systèmes","Opérations informatiques, services réseau et environnements virtualisés.","Explorer l’expérience professionnelle"],
["Sécurité et cryptographie","Fondamentaux de la sécurité, pratiques applicatives sûres et concepts de base de cryptographie.","Explorer SentinelLab AI et les qualifications de sécurité"],
["Web3 et actifs numériques","Introduction pratique aux modèles d’applications décentralisées.","Explorer les projets sélectionnés"]
],
techGroups:{"Backend & AI":"Backend et IA","Application development":"Développement d’applications","Frontend":"Frontend","Backend & APIs":"Backend et API","Data":"Données","Web3 exploration":"Exploration Web3","Development workflow":"Flux de développement","Infrastructure":"Infrastructure"},
network:[["DNS","Résolution de noms","Le DNS traduit le nom d’un service en adresse réseau nécessaire à un client pour y accéder."],["DHCP","Attribution d’adresses","Le DHCP fournit aux clients une configuration réseau, notamment une adresse IP, une passerelle et un serveur DNS."],["Active Directory","Identité et accès","Les services d’annuaire centralisent l’identité, l’authentification et l’accès aux ressources gérées."]],
networkFlow:["CLIENT","SERVEUR DNS","SERVEUR DHCP","SERVICE D’ANNUAIRE","RESSOURCE RÉSEAU"],
beyondCode:[["IA, AGI et agents intelligents","Systèmes de raisonnement, flux d’agents, évaluation des modèles, supervision humaine et questions de recherche ouvertes sur l’intelligence générale."],["Blockchain et Web3","Applications décentralisées, Solidity, modèles de contrats intelligents, normes de jetons et mécanismes d’échange."],["Cryptographie et sécurité","Fondements de la confiance numérique : hachage, concepts de clé publique, signatures, API sécurisées et migration post-quantique."],["Ingénierie logicielle","Architecture applicative fiable, API maintenables, tests, expérience développeur et livraison de produits full-stack."],["DevOps et automatisation","Relier développement et opérations grâce à des flux reproductibles, CI/CD, observabilité et automatisation supervisée."],["Données et infrastructure numérique","Systèmes d’information, qualité des données, interopérabilité et technologies améliorant la fiabilité des services essentiels."]],
research:[["NIST répond à de nouvelles recherches sur la sécurité cryptographique","NIST indique que ses normes post-quantiques actuelles restent solides et encourage les organisations à accélérer une migration prudente loin des cryptographies vulnérables au quantique."],["Comment mesurer l’alignement de l’IA","Présentation pratique des évaluations statiques, du suivi pendant l’entraînement et le déploiement, et de l’audit contradictoire, avec les limites de chaque méthode."],["La demande d’intelligence de pointe","OpenAI rapporte une hausse de l’utilisation professionnelle des grands modèles de raisonnement et examine les différences selon les rôles techniques et les tâches."],["Transition vers les normes de cryptographie post-quantique","Le rapport final de migration de NIST décrit le passage des normes à clé publique vulnérables au quantique vers des signatures et mécanismes d’établissement de clés post-quantiques."]],
researchTags:["CRYPTOGRAPHIE","ÉVALUATION DE L’IA","IA AU TRAVAIL","MIGRATION POST-QUANTIQUE"]
},
pt:{
skills:[
["Linguagens e dados","Linguagens de programação e consulta usadas em aplicações e trabalho com dados.","Explorar projetos de software"],
["IA e sistemas inteligentes","Componentes básicos para produtos com LLM e fluxos de assistentes.","Explorar projetos relacionados com IA"],
["Engenharia frontend","Interfaces e aplicações web responsivas.","Explorar o projeto Afya"],
["Backend e APIs","Serviços de aplicação, integrações e endpoints orientados por dados.","Explorar SentinelLab AI"],
["Automação e entrega","Ligar ferramentas e melhorar fluxos de trabalho repetíveis.","Explorar projetos independentes"],
["Infraestrutura e sistemas","Operações IT, serviços de rede e ambientes virtualizados.","Explorar experiência profissional"],
["Segurança e criptografia","Fundamentos de segurança, práticas de aplicações seguras e conceitos básicos de criptografia.","Explorar SentinelLab AI e credenciais de segurança"],
["Web3 e ativos digitais","Introdução prática a padrões de aplicações descentralizadas.","Explorar projetos selecionados"]
],
techGroups:{"Backend & AI":"Backend e IA","Application development":"Desenvolvimento de aplicações","Frontend":"Frontend","Backend & APIs":"Backend e APIs","Data":"Dados","Web3 exploration":"Exploração Web3","Development workflow":"Fluxo de desenvolvimento","Infrastructure":"Infraestrutura"},
network:[["DNS","Resolução de nomes","O DNS traduz o nome de um serviço no endereço de rede de que um cliente precisa para lhe aceder."],["DHCP","Atribuição de endereços","O DHCP fornece aos clientes configurações de rede como endereço IP, gateway e servidor DNS."],["Active Directory","Identidade e acesso","Os serviços de diretório centralizam a identidade, a autenticação e o acesso a recursos geridos."]],
networkFlow:["CLIENTE","SERVIDOR DNS","SERVIDOR DHCP","SERVIÇO DE DIRETÓRIO","RECURSO DE REDE"],
beyondCode:[["IA, AGI e agentes inteligentes","Sistemas de raciocínio, fluxos de agentes, avaliação de modelos, supervisão humana e questões de investigação em aberto sobre inteligência geral."],["Blockchain e Web3","Aplicações descentralizadas, Solidity, padrões de contratos inteligentes, normas de tokens e mecanismos de troca."],["Criptografia e segurança","Fundamentos da confiança digital: hashing, conceitos de chave pública, assinaturas, APIs seguras e migração pós-quântica."],["Engenharia de software","Arquitetura de aplicações fiável, APIs fáceis de manter, testes, experiência do programador e entrega de produtos full-stack."],["DevOps e automação","Ligar desenvolvimento e operações através de fluxos repetíveis, CI/CD, observabilidade e automação supervisionada."],["Dados e infraestrutura digital","Sistemas de informação, qualidade dos dados, interoperabilidade e tecnologia que ajuda serviços essenciais a funcionar com maior fiabilidade."]],
research:[["NIST responde a novas pesquisas sobre segurança criptográfica","A NIST afirma que os atuais padrões pós-quânticos continuam sólidos e incentiva as organizações a acelerar uma migração cuidadosa para longe da criptografia vulnerável à computação quântica."],["Como é medida a alinhamento da IA","Visão prática de avaliações estáticas, monitorização durante treino e implementação e auditoria adversarial, incluindo os limites de cada método."],["A procura por inteligência de fronteira","A OpenAI relata maior utilização empresarial de grandes modelos de raciocínio e analisa diferenças entre funções técnicas e categorias de tarefas."],["Transição para padrões de criptografia pós-quântica","O relatório final de migração da NIST descreve a passagem de padrões de chave pública vulneráveis ao quântico para assinaturas e mecanismos de estabelecimento de chaves pós-quânticos."]],
researchTags:["CRIPTOGRAFIA","AVALIAÇÃO DE IA","IA NO TRABALHO","MIGRAÇÃO PÓS-QUÂNTICA"]
},
ko:{
skills:[
["언어 및 데이터","애플리케이션과 데이터 업무에서 사용하는 프로그래밍 및 쿼리 언어입니다.","소프트웨어 프로젝트 살펴보기"],
["AI 및 지능형 시스템","LLM 기반 제품과 어시스턴트 워크플로를 구성하는 핵심 요소입니다.","AI 관련 프로젝트 살펴보기"],
["프론트엔드 엔지니어링","사용자 인터페이스와 반응형 웹 애플리케이션입니다.","Afya 프로젝트 살펴보기"],
["백엔드 및 API","애플리케이션 서비스, 통합, 데이터 기반 엔드포인트입니다.","SentinelLab AI 살펴보기"],
["자동화 및 제공","도구를 연결하고 반복 가능한 워크플로를 개선합니다.","독립 프로젝트 살펴보기"],
["인프라 및 시스템","핵심 IT 운영, 네트워크 서비스, 가상화 환경입니다.","실무 경험 살펴보기"],
["보안 및 암호학","보안 기초, 안전한 애플리케이션 실무, 암호학의 기본 개념입니다.","SentinelLab AI 및 보안 자격 살펴보기"],
["Web3 및 디지털 자산","프로젝트를 통해 분산형 애플리케이션 패턴을 소개합니다.","주요 프로젝트 살펴보기"]
],
techGroups:{"Backend & AI":"백엔드 및 AI","Application development":"애플리케이션 개발","Frontend":"프론트엔드","Backend & APIs":"백엔드 및 API","Data":"데이터","Web3 exploration":"Web3 탐색","Development workflow":"개발 워크플로","Infrastructure":"인프라"},
network:[["DNS","이름 확인","DNS는 서비스 이름을 클라이언트가 접속하는 데 필요한 네트워크 주소로 변환합니다."],["DHCP","주소 할당","DHCP는 IP 주소, 게이트웨이, DNS 서버와 같은 네트워크 구성을 클라이언트에 제공합니다."],["Active Directory","ID 및 접근","디렉터리 서비스는 ID, 인증, 관리 리소스 접근을 중앙에서 관리합니다."]],
networkFlow:["클라이언트","DNS 서버","DHCP 서버","디렉터리 서비스","네트워크 리소스"],
beyondCode:[["AI, AGI 및 지능형 에이전트","추론 시스템, 에이전트 워크플로, 모델 평가, 사람의 감독, 범용 지능에 관한 열린 연구 질문입니다."],["블록체인 및 Web3","분산형 애플리케이션, Solidity, 스마트 계약 패턴, 토큰 표준 및 교환 메커니즘입니다."],["암호학 및 보안","디지털 신뢰의 기반인 해싱, 공개 키 개념, 서명, 보안 API, 양자 내성 암호 전환입니다."],["소프트웨어 엔지니어링","신뢰할 수 있는 애플리케이션 아키텍처, 유지 관리 가능한 API, 테스트, 개발자 경험, 풀스택 제품 제공입니다."],["DevOps 및 자동화","반복 가능한 워크플로, CI/CD, 관측 가능성, 감독형 자동화를 통해 개발과 운영을 연결합니다."],["데이터 및 디지털 인프라","정보 시스템, 데이터 품질, 상호 운용성, 필수 서비스의 안정성을 높이는 기술입니다."]],
research:[["암호 보안에 관한 새로운 연구에 대한 NIST의 대응","NIST는 현재 양자 내성 표준이 여전히 유효하다고 밝히며 양자 컴퓨팅에 취약한 암호에서 신중하게 전환할 것을 권고합니다."],["AI 정렬은 어떻게 측정되는가","정적 평가, 학습 및 배포 중 모니터링, 적대적 감사의 실용적 개요와 각 방법의 한계를 소개합니다."],["프런티어 지능에 대한 수요","OpenAI는 대규모 추론 모델의 기업 사용 증가를 보고하고 기술 직무와 작업 유형별 사용 차이를 살펴봅니다."],["양자 내성 암호 표준으로의 전환","NIST의 최종 마이그레이션 보고서는 양자 컴퓨팅에 취약한 공개 키 표준에서 양자 내성 서명 및 키 설정 방식으로의 전환을 설명합니다."]],
researchTags:["암호학","AI 평가","업무 속 AI","양자 내성 전환"]
},
de:{
skills:[
["Sprachen und Daten","Programmier- und Abfragesprachen für Anwendungen und Datenarbeit.","Softwareprojekte erkunden"],
["KI und intelligente Systeme","Grundbausteine für LLM-Produkte und Assistenten-Workflows.","KI-Projekte erkunden"],
["Frontend-Engineering","Benutzeroberflächen und responsive Webanwendungen.","Afya-Projekt erkunden"],
["Backend und APIs","Anwendungsdienste, Integrationen und datengestützte Endpunkte.","SentinelLab AI erkunden"],
["Automatisierung und Bereitstellung","Werkzeuge verbinden und wiederholbare Workflows verbessern.","Unabhängige Projekte erkunden"],
["Infrastruktur und Systeme","IT-Kernbetrieb, Netzwerkdienste und virtualisierte Umgebungen.","Berufserfahrung erkunden"],
["Sicherheit und Kryptografie","Sicherheitsgrundlagen, sichere Anwendungspraktiken und grundlegende Kryptografiekonzepte.","SentinelLab AI und Sicherheitsnachweise erkunden"],
["Web3 und digitale Vermögenswerte","Projektbasierte Einführung in Muster dezentraler Anwendungen.","Ausgewählte Projekte erkunden"]
],
techGroups:{"Backend & AI":"Backend und KI","Application development":"Anwendungsentwicklung","Frontend":"Frontend","Backend & APIs":"Backend und APIs","Data":"Daten","Web3 exploration":"Web3-Erkundung","Development workflow":"Entwicklungsworkflow","Infrastructure":"Infrastruktur"},
network:[["DNS","Namensauflösung","DNS übersetzt einen Dienstnamen in die Netzwerkadresse, die ein Client für den Zugriff benötigt."],["DHCP","Adresszuweisung","DHCP stellt Clients Netzwerkeinstellungen wie IP-Adresse, Gateway und DNS-Server bereit."],["Active Directory","Identität und Zugriff","Verzeichnisdienste zentralisieren Identität, Authentifizierung und den Zugriff auf verwaltete Ressourcen."]],
networkFlow:["CLIENT","DNS-SERVER","DHCP-SERVER","VERZEICHNISDIENST","NETZWERKRESSOURCE"],
beyondCode:[["KI, AGI und intelligente Agenten","Reasoning-Systeme, Agenten-Workflows, Modellbewertung, menschliche Aufsicht und offene Forschungsfragen zur allgemeinen Intelligenz."],["Blockchain und Web3","Dezentrale Anwendungen, Solidity, Smart-Contract-Muster, Token-Standards und Austauschmechanismen."],["Kryptografie und Sicherheit","Grundlagen digitalen Vertrauens: Hashing, Public-Key-Konzepte, Signaturen, sichere APIs und Post-Quanten-Migration."],["Softwareentwicklung","Zuverlässige Anwendungsarchitektur, wartbare APIs, Tests, Developer Experience und Full-Stack-Produktbereitstellung."],["DevOps und Automatisierung","Entwicklung und Betrieb durch wiederholbare Workflows, CI/CD, Observability und überwachte Automatisierung verbinden."],["Daten und digitale Infrastruktur","Informationssysteme, Datenqualität, Interoperabilität und Technologien für einen zuverlässigeren Betrieb wichtiger Dienste."]],
research:[["NIST reagiert auf neue Forschung zur kryptografischen Sicherheit","NIST erklärt, dass die aktuellen Post-Quanten-Standards weiterhin tragfähig sind, und fordert Organisationen zu einer sorgfältigen Migration weg von quantenverwundbarer Kryptografie auf."],["Wie wird die Ausrichtung von KI gemessen?","Ein praktischer Überblick über statische Evaluierungen, Überwachung während Training und Bereitstellung sowie adversariale Audits und ihre jeweiligen Grenzen."],["Die Nachfrage nach fortgeschrittener Intelligenz","OpenAI berichtet über die zunehmende geschäftliche Nutzung großer Reasoning-Modelle und untersucht Unterschiede nach technischen Rollen und Aufgabenarten."],["Übergang zu Post-Quanten-Kryptografiestandards","Der endgültige Migrationsbericht von NIST beschreibt den Wechsel von quantenverwundbaren Public-Key-Standards zu Post-Quanten-Signatur- und Schlüsselaustauschverfahren."]],
researchTags:["KRYPTOGRAFIE","KI-BEWERTUNG","KI AM ARBEITSPLATZ","POST-QUANTEN-MIGRATION"]
},
hi:{
skills:[
["भाषाएँ और डेटा","एप्लिकेशन तथा डेटा कार्य में उपयोग की जाने वाली प्रोग्रामिंग और क्वेरी भाषाएँ।","सॉफ़्टवेयर प्रोजेक्ट देखें"],
["AI और बुद्धिमान सिस्टम","LLM-आधारित उत्पादों और सहायक वर्कफ़्लो के निर्माण के मूल घटक।","AI-संबंधित प्रोजेक्ट देखें"],
["फ्रंटएंड इंजीनियरिंग","इंटरफ़ेस और रिस्पॉन्सिव वेब एप्लिकेशन।","Afya प्रोजेक्ट देखें"],
["बैकएंड और API","एप्लिकेशन सेवाएँ, एकीकरण और डेटा-आधारित एंडपॉइंट।","SentinelLab AI देखें"],
["ऑटोमेशन और डिलीवरी","टूल जोड़ना और दोहराए जा सकने वाले वर्कफ़्लो बेहतर करना।","स्वतंत्र प्रोजेक्ट देखें"],
["इन्फ्रास्ट्रक्चर और सिस्टम","मुख्य IT संचालन, नेटवर्क सेवाएँ और वर्चुअलाइज़्ड वातावरण।","पेशेवर अनुभव देखें"],
["सुरक्षा और क्रिप्टोग्राफी","सुरक्षा की बुनियाद, सुरक्षित एप्लिकेशन प्रथाएँ और क्रिप्टोग्राफी की मूल अवधारणाएँ।","SentinelLab AI और सुरक्षा प्रमाण देखें"],
["Web3 और डिजिटल संपत्तियाँ","परियोजनाओं के माध्यम से विकेंद्रीकृत एप्लिकेशन पैटर्न का परिचय।","चुने हुए प्रोजेक्ट देखें"]
],
techGroups:{"Backend & AI":"बैकएंड और AI","Application development":"एप्लिकेशन विकास","Frontend":"फ्रंटएंड","Backend & APIs":"बैकएंड और API","Data":"डेटा","Web3 exploration":"Web3 अन्वेषण","Development workflow":"विकास वर्कफ़्लो","Infrastructure":"इन्फ्रास्ट्रक्चर"},
network:[["DNS","नाम समाधान","DNS किसी सेवा के नाम को उस नेटवर्क पते में बदलता है जिसकी क्लाइंट को पहुँचने के लिए आवश्यकता होती है।"],["DHCP","पता आवंटन","DHCP क्लाइंट को IP पता, गेटवे और DNS सर्वर जैसी नेटवर्क सेटिंग देता है।"],["Active Directory","पहचान और पहुँच","डायरेक्टरी सेवाएँ पहचान, प्रमाणीकरण और प्रबंधित संसाधनों तक पहुँच को केंद्रीकृत करती हैं।"]],
networkFlow:["क्लाइंट","DNS सर्वर","DHCP सर्वर","डायरेक्टरी सेवा","नेटवर्क संसाधन"],
beyondCode:[["AI, AGI और बुद्धिमान एजेंट","रीज़निंग सिस्टम, एजेंट वर्कफ़्लो, मॉडल मूल्यांकन, मानवीय निगरानी और सामान्य बुद्धिमत्ता से जुड़े खुले शोध प्रश्न।"],["ब्लॉकचेन और Web3","विकेंद्रीकृत एप्लिकेशन, Solidity, स्मार्ट-कॉन्ट्रैक्ट पैटर्न, टोकन मानक और विनिमय तंत्र।"],["क्रिप्टोग्राफी और सुरक्षा","डिजिटल विश्वास की नींव: हैशिंग, सार्वजनिक-कुंजी अवधारणाएँ, हस्ताक्षर, सुरक्षित API और पोस्ट-क्वांटम माइग्रेशन।"],["सॉफ़्टवेयर इंजीनियरिंग","विश्वसनीय एप्लिकेशन आर्किटेक्चर, रखरखाव योग्य API, परीक्षण, डेवलपर अनुभव और फुल-स्टैक उत्पाद डिलीवरी।"],["DevOps और ऑटोमेशन","दोहराए जा सकने वाले वर्कफ़्लो, CI/CD, ऑब्ज़र्वेबिलिटी और निगरानी वाले ऑटोमेशन से विकास और संचालन को जोड़ना।"],["डेटा और डिजिटल इन्फ्रास्ट्रक्चर","सूचना प्रणालियाँ, डेटा गुणवत्ता, इंटरऑपरेबिलिटी और आवश्यक सेवाओं को अधिक विश्वसनीय बनाने वाली तकनीक।"]],
research:[["क्रिप्टोग्राफ़िक सुरक्षा पर नए शोध के प्रति NIST की प्रतिक्रिया","NIST कहता है कि उसके मौजूदा पोस्ट-क्वांटम मानक अभी भी मजबूत हैं और संगठनों को क्वांटम-कमज़ोर क्रिप्टोग्राफी से सावधानीपूर्वक माइग्रेशन तेज़ करने के लिए प्रोत्साहित करता है।"],["AI अलाइनमेंट कैसे मापा जाता है","स्थिर मूल्यांकन, प्रशिक्षण और तैनाती के दौरान निगरानी तथा प्रतिकूल ऑडिट का व्यावहारिक परिचय और प्रत्येक विधि की सीमाएँ।"],["फ्रंटियर इंटेलिजेंस की माँग","OpenAI बड़े रीजनिंग मॉडल के व्यावसायिक उपयोग में वृद्धि की रिपोर्ट करता है और तकनीकी भूमिकाओं तथा कार्य श्रेणियों के अनुसार उपयोग के अंतर का अध्ययन करता है।"],["पोस्ट-क्वांटम क्रिप्टोग्राफी मानकों की ओर संक्रमण","NIST की अंतिम माइग्रेशन रिपोर्ट क्वांटम-कमज़ोर सार्वजनिक-कुंजी मानकों से पोस्ट-क्वांटम हस्ताक्षर और कुंजी-स्थापना योजनाओं की ओर बदलाव बताती है।"]],
researchTags:["क्रिप्टोग्राफी","AI मूल्यांकन","कार्यस्थल में AI","पोस्ट-क्वांटम माइग्रेशन"]
},
it:{
skills:[
["Linguaggi e dati","Linguaggi di programmazione e query usati nelle applicazioni e nel lavoro sui dati.","Esplora i progetti software"],
["IA e sistemi intelligenti","Elementi fondamentali per prodotti basati su LLM e flussi di assistenti.","Esplora i progetti legati all’IA"],
["Ingegneria frontend","Interfacce e applicazioni web responsive.","Esplora il progetto Afya"],
["Backend e API","Servizi applicativi, integrazioni ed endpoint basati sui dati.","Esplora SentinelLab AI"],
["Automazione e rilascio","Collegare strumenti e migliorare flussi di lavoro ripetibili.","Esplora i progetti indipendenti"],
["Infrastruttura e sistemi","Operazioni IT fondamentali, servizi di rete e ambienti virtualizzati.","Esplora l’esperienza professionale"],
["Sicurezza e crittografia","Fondamenti di sicurezza, pratiche per applicazioni sicure e concetti base di crittografia.","Esplora SentinelLab AI e le credenziali di sicurezza"],
["Web3 e risorse digitali","Introduzione basata su progetti ai modelli di applicazioni decentralizzate.","Esplora i progetti selezionati"]
],
techGroups:{"Backend & AI":"Backend e IA","Application development":"Sviluppo applicazioni","Frontend":"Frontend","Backend & APIs":"Backend e API","Data":"Dati","Web3 exploration":"Esplorazione Web3","Development workflow":"Flusso di sviluppo","Infrastructure":"Infrastruttura"},
network:[["DNS","Risoluzione dei nomi","Il DNS traduce il nome di un servizio nell’indirizzo di rete necessario a un client per raggiungerlo."],["DHCP","Assegnazione degli indirizzi","Il DHCP fornisce ai client configurazioni di rete come indirizzo IP, gateway e server DNS."],["Active Directory","Identità e accesso","I servizi di directory centralizzano identità, autenticazione e accesso alle risorse gestite."]],
networkFlow:["CLIENT","SERVER DNS","SERVER DHCP","SERVIZIO DIRECTORY","RISORSA DI RETE"],
beyondCode:[["IA, AGI e agenti intelligenti","Sistemi di ragionamento, flussi degli agenti, valutazione dei modelli, supervisione umana e questioni di ricerca aperte sull’intelligenza generale."],["Blockchain e Web3","Applicazioni decentralizzate, Solidity, modelli di smart contract, standard dei token e meccanismi di scambio."],["Crittografia e sicurezza","Fondamenti della fiducia digitale: hashing, concetti di chiave pubblica, firme, API sicure e migrazione post-quantistica."],["Ingegneria del software","Architettura applicativa affidabile, API manutenibili, test, esperienza degli sviluppatori e rilascio di prodotti full-stack."],["DevOps e automazione","Collegare sviluppo e operations con flussi ripetibili, CI/CD, osservabilità e automazione supervisionata."],["Dati e infrastruttura digitale","Sistemi informativi, qualità dei dati, interoperabilità e tecnologie che rendono più affidabile il funzionamento dei servizi essenziali."]],
research:[["NIST risponde a nuove ricerche sulla sicurezza crittografica","NIST afferma che gli attuali standard post-quantistici restano solidi e invita le organizzazioni ad accelerare una migrazione prudente dalla crittografia vulnerabile al calcolo quantistico."],["Come si misura l’allineamento dell’IA","Panoramica pratica delle valutazioni statiche, del monitoraggio durante addestramento e distribuzione e degli audit avversari, con i limiti di ciascun metodo."],["La domanda di intelligenza di frontiera","OpenAI segnala un maggiore uso aziendale di grandi modelli di ragionamento e analizza le differenze tra ruoli tecnici e categorie di attività."],["Transizione agli standard di crittografia post-quantistica","Il rapporto finale di migrazione di NIST descrive il passaggio dagli standard a chiave pubblica vulnerabili al quantistico verso firme e schemi di definizione delle chiavi post-quantistici."]],
researchTags:["CRITTOGRAFIA","VALUTAZIONE IA","IA NEL LAVORO","MIGRAZIONE POST-QUANTISTICA"]
}
};

const researchSources: Partial<Record<Locale,string[]>> = {
  "zh-CN": ["NIST · 后量子安全","OPENAI · 安全与对齐","OPENAI · 经济研究","NIST · NISTIR 8547"],
  ja: ["NIST · 耐量子セキュリティ","OPENAI · 安全性とアラインメント","OPENAI · 経済研究","NIST · NISTIR 8547"],
  ar: ["NIST · أمن ما بعد الكم","OPENAI · السلامة والتوافق","OPENAI · أبحاث اقتصادية","NIST · NISTIR 8547"],
  es: ["NIST · SEGURIDAD POSCUÁNTICA","OPENAI · SEGURIDAD Y ALINEACIÓN","OPENAI · INVESTIGACIÓN ECONÓMICA","NIST · NISTIR 8547"],
  fr: ["NIST · SÉCURITÉ POST-QUANTIQUE","OPENAI · SÉCURITÉ ET ALIGNEMENT","OPENAI · RECHERCHE ÉCONOMIQUE","NIST · NISTIR 8547"],
  pt: ["NIST · SEGURANÇA PÓS-QUÂNTICA","OPENAI · SEGURANÇA E ALINHAMENTO","OPENAI · INVESTIGAÇÃO ECONÓMICA","NIST · NISTIR 8547"],
  ko: ["NIST · 양자 내성 보안","OPENAI · 안전성 및 정렬","OPENAI · 경제 연구","NIST · NISTIR 8547"],
  de: ["NIST · POST-QUANTEN-SICHERHEIT","OPENAI · SICHERHEIT UND ALIGNMENT","OPENAI · WIRTSCHAFTSFORSCHUNG","NIST · NISTIR 8547"],
  hi: ["NIST · पोस्ट-क्वांटम सुरक्षा","OPENAI · सुरक्षा और अलाइनमेंट","OPENAI · आर्थिक शोध","NIST · NISTIR 8547"],
  it: ["NIST · SICUREZZA POST-QUANTISTICA","OPENAI · SICUREZZA E ALLINEAMENTO","OPENAI · RICERCA ECONOMICA","NIST · NISTIR 8547"]
};

export function getHomeResearchSource(locale: Locale, index: number): string {
  const english = ["NIST · POST-QUANTUM SECURITY","OPENAI · SAFETY & ALIGNMENT","OPENAI · ECONOMIC RESEARCH","NIST · NISTIR 8547"];
  return researchSources[locale]?.[index] ?? english[index] ?? "";
}

export function getHomeExtraCopy(locale: Locale): ExtraCopy {
  return translations[locale] ?? en;
}

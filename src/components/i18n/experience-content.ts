import type { Locale } from "@/lib/i18n/locales";

type RoleCopy = { responsibilities: string[]; systems: string[]; note: string };
type StageCopy = readonly [string, string, string];
type ServiceCopy = readonly [string, string];
type ExperienceCopy = {
  roles: Record<"nssf" | "pjd" | "cmc" | "independent", RoleCopy>;
  supportStages: readonly StageCopy[];
  services: Record<"dns" | "dhcp" | "directory" | "virtualization", ServiceCopy>;
  labels: {
    professionalHistory: string; walkthrough: string; infrastructure: string;
    simulatedCase: string; sampleStep: string; of: string; footer: string; independent: string; remote: string; present: string;
    sentinelDescription: string; infrastructureIntro: string;
  };
};

const en: ExperienceCopy = {
  labels: {
    professionalHistory: "PROFESSIONAL HISTORY", walkthrough: "INTERACTIVE TECHNICAL WALKTHROUGH",
    infrastructure: "INFRASTRUCTURE EXPLAINER", simulatedCase: "Service desk / simulated case",
    sampleStep: "Sample process step", of: "of", footer: "EXPERIENCE", independent: "Independent development", remote: "Remote", present: "Present",
    sentinelDescription: "An independent defensive-security project in development, bringing together API engineering, policy-controlled access, event ingestion and offline alert replay. Additional note: it is a lab prototype, not a live security operations centre.",
    infrastructureIntro: "Choose a component to understand its role in a managed Windows and network environment.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "Processed, maintained and reconciled more than 3,000 client registration records, prioritising completeness, accuracy and traceability.",
        "Supported compliance reviews and operational record checks against internal procedures, governance requirements and data-protection practices.",
        "Contributed to work connected with the Mombasa regional backup data centre, gaining exposure to DNS, DHCP, Active Directory, Hyper-V and disaster-recovery planning.",
        "Supported network-reliability checks between the regional environment and head-office services, including basic connectivity troubleshooting.",
        "Reviewed departmental workflows and contributed to more consistent handling of registration information.",
      ],
      systems: ["Registration records", "DNS", "DHCP", "Active Directory", "Hyper-V", "Backup & recovery", "Compliance workflows"],
      note: "This describes participation and exposure; it does not claim sole ownership of the infrastructure or production administration of every listed platform.",
    },
    pjd: {
      responsibilities: [
        "Assisted with SAP implementation activities and module-related workflows, helping teams coordinate information across business processes.",
        "Supported users with SAP guidance, basic troubleshooting and documentation.",
        "Helped investigate application and user issues, escalating technical faults and supporting day-to-day continuity.",
        "Worked with business-process information and the importance of consistent data across departments.",
      ],
      systems: ["SAP workflows", "Enterprise applications", "User support", "Documentation", "Data consistency"],
      note: "This reflects the work performed in 2022; later SAP Activate practices are not presented as tools used during this role.",
    },
    cmc: {
      responsibilities: [
        "Installed and configured operating systems and company software for a user environment of more than 100 people.",
        "Assisted with network-device configuration and resolved user login and connectivity issues, escalating specialist faults when needed.",
        "Supported ERP and CRM application setup and user adoption, alongside hardware and software guidance.",
        "Helped users troubleshoot workstation, application and access issues and restore normal work.",
      ],
      systems: ["Windows / operating systems", "Workstations", "Switches & routers", "ERP", "CRM", "User support"],
      note: "The scope describes support and assistance, not unrestricted network or server administration.",
    },
    independent: {
      responsibilities: [
        "Developing SentinelLab AI, a defensive security-operations prototype for asset visibility, controlled access, event ingestion and security findings.",
        "Building and testing Python / FastAPI services, authentication controls, policy checks, SQLite records and replayable Wazuh alert fixtures.",
        "Documenting architecture, scope boundaries, test evidence and the difference between simulated lab activity and production integrations.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "API authentication", "Policy controls", "Wazuh alert replay"],
      note: "SentinelLab AI is an independent project in development, not a completed commercial security platform.",
    },
  },
  supportStages: [
    ["01", "Capture the issue", "Record the user, device, symptoms, affected service and business impact before making changes."],
    ["02", "Check the endpoint", "Review power, connectivity, operating-system state, user session and recent changes."],
    ["03", "Trace the service path", "Check the relevant network and application layer, including address assignment, name resolution and service availability."],
    ["04", "Resolve or escalate", "Apply an authorised fix within scope, or escalate with the evidence collected."],
    ["05", "Verify and document", "Confirm the user can work again, record the resolution and note follow-up actions."],
  ],
  services: {
    dns: ["DNS · Name resolution", "DNS maps a human-readable service name to the network address used to reach it. A name-resolution failure can make a service appear unavailable even when the network connection works."],
    dhcp: ["DHCP · Address configuration", "DHCP supplies network settings such as an IP address, subnet, gateway and DNS server. Incorrect settings can prevent a device communicating correctly."],
    directory: ["Active Directory · Identity", "Directory services centralise user and computer identities, authentication and access to managed resources in a Windows domain."],
    virtualization: ["Hyper-V · Virtualisation", "Hyper-V runs supported workloads in virtual machines, helping organisations separate systems and plan capacity, recovery and maintenance."],
  },
};

const zhCN: ExperienceCopy = {
  labels: {
    professionalHistory: "职业经历", walkthrough: "交互式技术流程演示", infrastructure: "基础设施说明",
    simulatedCase: "服务台 / 模拟案例", sampleStep: "示例流程步骤", of: "/", footer: "工作经历", independent: "独立开发", remote: "远程", present: "至今",
    sentinelDescription: "正在开发的独立防御性安全项目，涵盖 API 工程、策略控制访问、事件接收和离线告警回放。",
    infrastructureIntro: "选择一个组件，了解它在受管理的 Windows 和网络环境中的作用。",
  },
  roles: {
    nssf: {
      responsibilities: [
        "处理、维护并核对 3,000 多条客户注册记录，注重完整性、准确性和可追溯性。",
        "依据内部流程、治理要求和数据保护实践，协助合规审查及运营记录核查。",
        "参与与蒙巴萨区域备份数据中心相关的工作，接触 DNS、DHCP、Active Directory、Hyper-V 和灾难恢复规划。",
        "协助区域环境与总部服务之间的网络可靠性检查，包括基础连接故障排查。",
        "审查部门工作流程，协助改进注册信息处理的一致性。",
      ],
      systems: ["注册记录", "DNS", "DHCP", "Active Directory", "Hyper-V", "备份与恢复", "合规流程"],
      note: "此处描述的是参与和接触相关工作的经历，并不表示独立负责整个基础设施或所有平台的生产管理。",
    },
    pjd: {
      responsibilities: [
        "协助 SAP 实施活动及模块相关流程，帮助团队协调不同业务流程中的信息。",
        "为用户提供 SAP 使用指导、基础故障排查和文档支持。",
        "协助调查应用程序和用户问题，升级技术故障并支持日常运营连续性。",
        "参与业务流程信息处理，并关注跨部门数据一致性。",
      ],
      systems: ["SAP 工作流", "企业应用", "用户支持", "文档", "数据一致性"],
      note: "内容反映 2022 年实际工作，不将之后的 SAP Activate 实践描述为当时使用的工具。",
    },
    cmc: {
      responsibilities: [
        "为 100 多名用户安装和配置操作系统及公司软件。",
        "协助配置网络设备并处理用户登录和连接问题，必要时将专业故障升级处理。",
        "支持 ERP 和 CRM 应用程序设置及用户使用，并提供软硬件指导。",
        "帮助用户排查工作站、应用程序和访问问题，恢复日常工作。",
      ],
      systems: ["Windows / 操作系统", "工作站", "交换机与路由器", "ERP", "CRM", "用户支持"],
      note: "此处描述的是支持和协助工作，并非不受限制的网络或服务器管理权限。",
    },
    independent: {
      responsibilities: [
        "开发 SentinelLab AI 防御性安全运营原型，重点包括资产可见性、受控访问、事件接收和安全发现。",
        "构建并测试 Python / FastAPI 服务、身份验证控制、策略检查、SQLite 记录和可回放的 Wazuh 告警样例。",
        "记录系统架构、范围边界、测试证据，以及模拟实验室活动与生产集成之间的区别。",
      ],
      systems: ["Python", "FastAPI", "SQLite", "API 身份验证", "策略控制", "Wazuh 告警回放"],
      note: "SentinelLab AI 是正在开发的独立项目，并非已完成的商业安全平台。",
    },
  },
  supportStages: [
    ["01", "记录问题", "在进行更改前，记录用户、设备、症状、受影响服务和业务影响。"],
    ["02", "检查终端设备", "检查电源、连接、操作系统状态、用户会话和近期更改。"],
    ["03", "追踪服务路径", "检查相关网络和应用层，包括地址分配、名称解析及服务可用性。"],
    ["04", "解决或升级", "在授权范围内应用修复，或携带已收集的证据进行升级处理。"],
    ["05", "验证并记录", "确认用户能够恢复工作，记录解决方案和后续事项。"],
  ],
  services: {
    dns: ["DNS · 名称解析", "DNS 将易读的服务名称映射到访问该服务所需的网络地址。即使网络连接正常，名称解析失败也可能导致服务看似不可用。"],
    dhcp: ["DHCP · 地址配置", "DHCP 为设备提供 IP 地址、子网、网关和 DNS 服务器等网络设置。设置错误可能导致设备无法正常通信。"],
    directory: ["Active Directory · 身份", "目录服务集中管理 Windows 域中的用户和计算机身份、身份验证及受管资源访问。"],
    virtualization: ["Hyper-V · 虚拟化", "Hyper-V 让受支持的工作负载运行在虚拟机中，帮助组织隔离系统并规划容量、恢复和维护。"],
  },
};

const ja: ExperienceCopy = {
  labels: {
    professionalHistory: "職務経歴", walkthrough: "インタラクティブな技術解説", infrastructure: "インフラストラクチャの解説",
    simulatedCase: "サービスデスク / 模擬ケース", sampleStep: "サンプル手順", of: "/", footer: "職務経験", independent: "独立開発", remote: "リモート", present: "現在",
    sentinelDescription: "APIエンジニアリング、ポリシー制御アクセス、イベント取り込み、オフラインのアラート再生を扱う開発中の独立した防御セキュリティプロジェクトです。",
    infrastructureIntro: "コンポーネントを選択すると、管理されたWindowsおよびネットワーク環境での役割を確認できます。",
  },
  roles: {
    nssf: {
      responsibilities: [
        "完全性、正確性、追跡可能性に注意しながら、3,000件を超える顧客登録記録を処理・維持・照合しました。",
        "社内手順、ガバナンス要件、データ保護の実務に沿ったコンプライアンス確認と業務記録の点検を支援しました。",
        "モンバサ地域バックアップデータセンターに関連する業務に参加し、DNS、DHCP、Active Directory、Hyper-V、災害復旧計画に触れました。",
        "地域環境と本部サービス間のネットワーク信頼性確認や基本的な接続トラブル対応を支援しました。",
        "部門の業務フローを見直し、登録情報の取り扱いの一貫性向上に貢献しました。",
      ],
      systems: ["登録記録", "DNS", "DHCP", "Active Directory", "Hyper-V", "バックアップと復旧", "コンプライアンス業務"],
      note: "ここでは参加と経験した範囲を説明しており、インフラ全体の単独所有や全プラットフォームの本番管理を主張するものではありません。",
    },
    pjd: {
      responsibilities: [
        "SAP導入活動やモジュール関連の業務フローを支援し、業務プロセス間の情報調整を手伝いました。",
        "SAPの利用案内、基本的なトラブルシューティング、文書作成でユーザーを支援しました。",
        "アプリケーションやユーザーの問題調査を補助し、技術的な障害をエスカレーションして日常業務の継続を支えました。",
        "部門間で一貫したデータを維持する重要性を踏まえ、業務情報を扱いました。",
      ],
      systems: ["SAPワークフロー", "企業アプリケーション", "ユーザーサポート", "文書作成", "データ整合性"],
      note: "2022年に行った業務を記載しており、後年のSAP Activateの実践を当時使用したツールとして示していません。",
    },
    cmc: {
      responsibilities: [
        "100人を超えるユーザー環境で、OSと社内ソフトウェアのインストールおよび設定を行いました。",
        "ネットワーク機器の設定を補助し、ログインや接続の問題に対応し、専門的な障害は必要に応じて引き継ぎました。",
        "ERP・CRMアプリケーションの設定とユーザー利用を支援し、ハードウェアとソフトウェアの案内も行いました。",
        "ワークステーション、アプリケーション、アクセスに関する一般的な問題の解決を支援しました。",
      ],
      systems: ["Windows / OS", "ワークステーション", "スイッチとルーター", "ERP", "CRM", "ユーザーサポート"],
      note: "記載内容はサポートと支援の範囲であり、ネットワークやサーバーを無制限に管理したことを示すものではありません。",
    },
    independent: {
      responsibilities: [
        "資産の可視化、アクセス制御、イベント取り込み、セキュリティ検出に重点を置く防御セキュリティ運用プロトタイプSentinelLab AIを開発しています。",
        "Python / FastAPIサービス、認証制御、ポリシーチェック、SQLite記録、再生可能なWazuhアラート用フィクスチャを構築・テストしています。",
        "アーキテクチャ、適用範囲、テスト証拠、模擬ラボ活動と本番統合の違いを文書化しています。",
      ],
      systems: ["Python", "FastAPI", "SQLite", "API認証", "ポリシー制御", "Wazuhアラート再生"],
      note: "SentinelLab AIは開発中の独立プロジェクトであり、完成した商用セキュリティプラットフォームではありません。",
    },
  },
  supportStages: [
    ["01", "問題を記録する", "変更を加える前に、ユーザー、端末、症状、影響を受けるサービス、業務への影響を記録します。"],
    ["02", "端末を確認する", "電源、接続、OSの状態、ユーザーセッション、最近の変更を確認します。"],
    ["03", "サービス経路を追跡する", "アドレス割り当て、名前解決、サービスの可用性など、関連するネットワーク層とアプリケーション層を確認します。"],
    ["04", "解決またはエスカレーション", "権限と範囲内で修正するか、収集した証拠を添えてエスカレーションします。"],
    ["05", "検証して記録する", "ユーザーが再び作業できることを確認し、解決内容とフォローアップを記録します。"],
  ],
  services: {
    dns: ["DNS · 名前解決", "DNSは人が読めるサービス名を接続先のネットワークアドレスに対応付けます。名前解決に失敗すると、ネットワーク接続が正常でもサービスが利用できないように見えることがあります。"],
    dhcp: ["DHCP · アドレス設定", "DHCPはIPアドレス、サブネット、ゲートウェイ、DNSサーバーなどのネットワーク設定を端末に提供します。設定の誤りは通信を妨げます。"],
    directory: ["Active Directory · ID管理", "ディレクトリサービスは、Windowsドメイン環境のユーザーとコンピューターのID、認証、管理対象リソースへのアクセスを一元管理します。"],
    virtualization: ["Hyper-V · 仮想化", "Hyper-Vは対応するワークロードを仮想マシンで実行し、システムの分離、容量、復旧、保守の計画を支援します。"],
  },
};

const es: ExperienceCopy = {
  labels: {
    professionalHistory: "EXPERIENCIA PROFESIONAL", walkthrough: "RECORRIDO TÉCNICO INTERACTIVO", infrastructure: "EXPLICACIÓN DE INFRAESTRUCTURA",
    simulatedCase: "Mesa de ayuda / caso simulado", sampleStep: "Paso de proceso de ejemplo", of: "de", footer: "EXPERIENCIA", independent: "Desarrollo independiente", remote: "Remoto", present: "Actualidad",
    sentinelDescription: "Proyecto independiente de seguridad defensiva en desarrollo que reúne ingeniería de API, acceso controlado por políticas, ingestión de eventos y reproducción de alertas sin conexión.",
    infrastructureIntro: "Selecciona un componente para conocer su función en un entorno administrado de Windows y redes.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "Procesé, mantuve y concilié más de 3.000 registros de inscripción de clientes, priorizando integridad, precisión y trazabilidad.",
        "Apoyé revisiones de cumplimiento y controles de registros operativos conforme a procedimientos internos, requisitos de gobernanza y prácticas de protección de datos.",
        "Participé en actividades relacionadas con el centro regional de respaldo de datos de Mombasa, con exposición a DNS, DHCP, Active Directory, Hyper-V y planificación de recuperación ante desastres.",
        "Apoyé comprobaciones de fiabilidad de red entre el entorno regional y los servicios de la sede, incluida la resolución básica de conectividad.",
        "Revisé flujos de trabajo departamentales y contribuí a un tratamiento más uniforme de la información de registro.",
      ],
      systems: ["Registros de inscripción", "DNS", "DHCP", "Active Directory", "Hyper-V", "Copias y recuperación", "Flujos de cumplimiento"],
      note: "La descripción refleja participación y exposición; no afirma responsabilidad exclusiva sobre la infraestructura ni administración de producción de todas las plataformas.",
    },
    pjd: {
      responsibilities: [
        "Apoyé actividades de implementación de SAP y flujos relacionados con módulos, ayudando a coordinar información entre procesos empresariales.",
        "Asistí a usuarios con orientación sobre SAP, resolución básica de problemas y documentación.",
        "Ayudé a investigar problemas de aplicaciones y usuarios, escalando fallos técnicos y apoyando la continuidad diaria.",
        "Trabajé con información de procesos empresariales y la importancia de mantener datos coherentes entre departamentos.",
      ],
      systems: ["Flujos SAP", "Aplicaciones empresariales", "Soporte a usuarios", "Documentación", "Coherencia de datos"],
      note: "La descripción corresponde al trabajo realizado en 2022; no presenta prácticas posteriores de SAP Activate como herramientas utilizadas entonces.",
    },
    cmc: {
      responsibilities: [
        "Instalé y configuré sistemas operativos y software corporativo para un entorno de más de 100 usuarios.",
        "Ayudé a configurar dispositivos de red y resolví problemas de inicio de sesión y conectividad, escalando fallos especializados cuando fue necesario.",
        "Apoyé la configuración y adopción de aplicaciones ERP y CRM, además de orientar sobre hardware y software.",
        "Ayudé a resolver problemas habituales de estaciones de trabajo, aplicaciones y acceso para restablecer las operaciones.",
      ],
      systems: ["Windows / sistemas operativos", "Estaciones de trabajo", "Conmutadores y routers", "ERP", "CRM", "Soporte a usuarios"],
      note: "El alcance describe soporte y asistencia, no administración irrestricta de redes o servidores.",
    },
    independent: {
      responsibilities: [
        "Desarrollo SentinelLab AI, un prototipo defensivo de operaciones de seguridad centrado en visibilidad de activos, acceso controlado, ingestión de eventos y hallazgos de seguridad.",
        "Construyo y pruebo servicios Python / FastAPI, controles de autenticación, verificaciones de políticas, registros SQLite y ejemplos reproducibles de alertas Wazuh.",
        "Documento la arquitectura, los límites del alcance, la evidencia de pruebas y la diferencia entre actividad de laboratorio simulada e integraciones de producción.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "Autenticación de API", "Controles de políticas", "Reproducción de alertas Wazuh"],
      note: "SentinelLab AI es un proyecto independiente en desarrollo, no una plataforma comercial de seguridad terminada.",
    },
  },
  supportStages: [
    ["01", "Registrar el problema", "Registra al usuario, dispositivo, síntomas, servicio afectado e impacto empresarial antes de realizar cambios."],
    ["02", "Comprobar el equipo", "Revisa alimentación, conectividad, estado del sistema operativo, sesión del usuario y cambios recientes."],
    ["03", "Seguir la ruta del servicio", "Comprueba la capa de red y aplicación pertinente, incluida la asignación de direcciones, resolución de nombres y disponibilidad."],
    ["04", "Resolver o escalar", "Aplica una solución autorizada dentro del alcance o escala el caso con las pruebas recopiladas."],
    ["05", "Verificar y documentar", "Confirma que el usuario puede trabajar de nuevo, registra la solución y anota acciones posteriores."],
  ],
  services: {
    dns: ["DNS · Resolución de nombres", "DNS relaciona un nombre de servicio legible con la dirección de red necesaria para acceder a él. Un fallo de resolución puede hacer que un servicio parezca inaccesible aunque la conexión funcione."],
    dhcp: ["DHCP · Configuración de direcciones", "DHCP proporciona ajustes como dirección IP, subred, puerta de enlace y servidor DNS. Una configuración incorrecta puede impedir la comunicación del dispositivo."],
    directory: ["Active Directory · Identidad", "Los servicios de directorio centralizan identidades de usuarios y equipos, autenticación y acceso a recursos administrados en un dominio Windows."],
    virtualization: ["Hyper-V · Virtualización", "Hyper-V ejecuta cargas de trabajo compatibles en máquinas virtuales y ayuda a separar sistemas y planificar capacidad, recuperación y mantenimiento."],
  },
};

const fr: ExperienceCopy = {
  labels: {
    professionalHistory: "PARCOURS PROFESSIONNEL", walkthrough: "PARCOURS TECHNIQUE INTERACTIF", infrastructure: "EXPLICATION DE L’INFRASTRUCTURE",
    simulatedCase: "Centre de services / cas simulé", sampleStep: "Étape de processus exemple", of: "sur", footer: "EXPÉRIENCE", independent: "Développement indépendant", remote: "À distance", present: "Présent",
    sentinelDescription: "Projet indépendant de sécurité défensive en cours de développement, réunissant ingénierie d’API, accès contrôlé par politiques, ingestion d’événements et rejeu d’alertes hors ligne.",
    infrastructureIntro: "Sélectionnez un composant pour comprendre son rôle dans un environnement Windows et réseau administré.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "J’ai traité, maintenu et rapproché plus de 3 000 dossiers d’inscription de clients, en privilégiant l’exhaustivité, l’exactitude et la traçabilité.",
        "J’ai contribué aux contrôles de conformité et aux vérifications des dossiers opérationnels selon les procédures internes, les exigences de gouvernance et les pratiques de protection des données.",
        "J’ai participé à des activités liées au centre régional de sauvegarde de données de Mombasa, avec une exposition à DNS, DHCP, Active Directory, Hyper-V et à la planification de reprise après sinistre.",
        "J’ai soutenu les contrôles de fiabilité réseau entre l’environnement régional et les services du siège, y compris le dépannage élémentaire de connectivité.",
        "J’ai examiné les processus départementaux et contribué à une gestion plus cohérente des informations d’inscription.",
      ],
      systems: ["Dossiers d’inscription", "DNS", "DHCP", "Active Directory", "Hyper-V", "Sauvegarde et reprise", "Processus de conformité"],
      note: "Cette description reflète une participation et une exposition, sans revendiquer la responsabilité exclusive de l’infrastructure ni l’administration en production de toutes les plateformes.",
    },
    pjd: {
      responsibilities: [
        "J’ai contribué aux activités de mise en œuvre SAP et aux flux liés aux modules, en aidant les équipes à coordonner les informations entre processus métier.",
        "J’ai accompagné les utilisateurs sur SAP, le dépannage de base et la documentation.",
        "J’ai aidé à examiner les problèmes applicatifs et utilisateurs, à faire remonter les incidents techniques et à soutenir la continuité quotidienne.",
        "J’ai travaillé avec des informations de processus métier et l’importance de données cohérentes entre services.",
      ],
      systems: ["Flux SAP", "Applications d’entreprise", "Assistance utilisateurs", "Documentation", "Cohérence des données"],
      note: "La description porte sur le travail effectué en 2022 ; les pratiques SAP Activate ultérieures ne sont pas présentées comme des outils utilisés à l’époque.",
    },
    cmc: {
      responsibilities: [
        "J’ai installé et configuré des systèmes d’exploitation et des logiciels d’entreprise pour un environnement de plus de 100 utilisateurs.",
        "J’ai aidé à configurer des équipements réseau et résolu des problèmes de connexion et d’ouverture de session, en faisant remonter les incidents spécialisés si nécessaire.",
        "J’ai soutenu la configuration et l’adoption d’applications ERP et CRM, ainsi que l’accompagnement matériel et logiciel.",
        "J’ai aidé les utilisateurs à résoudre des problèmes courants de postes de travail, d’applications et d’accès.",
      ],
      systems: ["Windows / systèmes d’exploitation", "Postes de travail", "Commutateurs et routeurs", "ERP", "CRM", "Assistance utilisateurs"],
      note: "Le périmètre décrit de l’assistance et du soutien, et non une administration sans restriction des réseaux ou serveurs.",
    },
    independent: {
      responsibilities: [
        "Développement de SentinelLab AI, un prototype défensif d’opérations de sécurité axé sur la visibilité des actifs, l’accès contrôlé, l’ingestion d’événements et les constats de sécurité.",
        "Construction et test de services Python / FastAPI, de contrôles d’authentification, de vérifications de politiques, d’enregistrements SQLite et d’exemples d’alertes Wazuh rejouables.",
        "Documentation de l’architecture, des limites du périmètre, des preuves de test et de la distinction entre laboratoire simulé et intégrations de production.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "Authentification API", "Contrôles de politiques", "Rejeu d’alertes Wazuh"],
      note: "SentinelLab AI est un projet indépendant en développement, et non une plateforme de sécurité commerciale achevée.",
    },
  },
  supportStages: [
    ["01", "Consigner le problème", "Consignez l’utilisateur, l’appareil, les symptômes, le service touché et l’impact métier avant toute modification."],
    ["02", "Vérifier le poste", "Contrôlez l’alimentation, la connectivité, l’état du système, la session utilisateur et les changements récents."],
    ["03", "Suivre le chemin du service", "Vérifiez les couches réseau et applicative pertinentes, notamment l’adressage, la résolution de noms et la disponibilité du service."],
    ["04", "Résoudre ou transmettre", "Appliquez une correction autorisée dans le périmètre ou transmettez le dossier avec les éléments recueillis."],
    ["05", "Vérifier et documenter", "Confirmez le retour au travail de l’utilisateur, consignez la résolution et les suites à donner."],
  ],
  services: {
    dns: ["DNS · Résolution de noms", "DNS associe un nom de service lisible à l’adresse réseau permettant de le joindre. Un échec de résolution peut rendre un service apparemment indisponible même si la connexion réseau fonctionne."],
    dhcp: ["DHCP · Configuration d’adresse", "DHCP fournit des paramètres tels que l’adresse IP, le sous-réseau, la passerelle et le serveur DNS. Une configuration incorrecte peut empêcher la communication."],
    directory: ["Active Directory · Identité", "Les services d’annuaire centralisent les identités des utilisateurs et ordinateurs, l’authentification et l’accès aux ressources gérées dans un domaine Windows."],
    virtualization: ["Hyper-V · Virtualisation", "Hyper-V exécute des charges de travail prises en charge dans des machines virtuelles et facilite l’isolation des systèmes ainsi que la planification de capacité, de reprise et de maintenance."],
  },
};

const pt: ExperienceCopy = {
  labels: {
    professionalHistory: "HISTÓRICO PROFISSIONAL", walkthrough: "GUIA TÉCNICO INTERATIVO", infrastructure: "EXPLICAÇÃO DA INFRAESTRUTURA",
    simulatedCase: "Central de serviços / caso simulado", sampleStep: "Etapa de processo de exemplo", of: "de", footer: "EXPERIÊNCIA", independent: "Desenvolvimento independente", remote: "Remoto", present: "Presente",
    sentinelDescription: "Projeto independente de segurança defensiva em desenvolvimento, reunindo engenharia de API, acesso controlado por políticas, ingestão de eventos e reprodução de alertas offline.",
    infrastructureIntro: "Selecione um componente para entender seu papel em um ambiente Windows e de rede gerenciado.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "Processei, mantive e reconciliei mais de 3.000 registros de cadastro de clientes, priorizando integridade, precisão e rastreabilidade.",
        "Apoiei revisões de conformidade e verificações de registros operacionais conforme procedimentos internos, requisitos de governança e práticas de proteção de dados.",
        "Participei de atividades relacionadas ao centro regional de backup de dados de Mombasa, com contato com DNS, DHCP, Active Directory, Hyper-V e planejamento de recuperação de desastres.",
        "Apoiei verificações de confiabilidade da rede entre o ambiente regional e os serviços da sede, incluindo solução básica de problemas de conectividade.",
        "Revisei fluxos de trabalho departamentais e contribuí para um tratamento mais consistente das informações de cadastro.",
      ],
      systems: ["Registros de cadastro", "DNS", "DHCP", "Active Directory", "Hyper-V", "Backup e recuperação", "Fluxos de conformidade"],
      note: "A descrição reflete participação e contato com as atividades; não reivindica responsabilidade exclusiva pela infraestrutura nem administração de produção de todas as plataformas.",
    },
    pjd: {
      responsibilities: [
        "Auxiliei atividades de implementação do SAP e fluxos relacionados a módulos, ajudando equipes a coordenar informações entre processos empresariais.",
        "Apoiei usuários com orientação sobre SAP, solução básica de problemas e documentação.",
        "Ajudei a investigar problemas de aplicações e usuários, encaminhando falhas técnicas e apoiando a continuidade diária.",
        "Trabalhei com informações de processos empresariais e a importância da consistência de dados entre departamentos.",
      ],
      systems: ["Fluxos SAP", "Aplicações empresariais", "Suporte ao usuário", "Documentação", "Consistência de dados"],
      note: "A descrição corresponde ao trabalho realizado em 2022; práticas posteriores do SAP Activate não são apresentadas como ferramentas usadas naquela função.",
    },
    cmc: {
      responsibilities: [
        "Instalei e configurei sistemas operacionais e software corporativo para um ambiente com mais de 100 usuários.",
        "Auxiliei na configuração de dispositivos de rede e resolvi problemas de login e conectividade, encaminhando falhas especializadas quando necessário.",
        "Apoiei a configuração e adoção de aplicações ERP e CRM, além de orientar sobre hardware e software.",
        "Ajudei usuários a solucionar problemas comuns de estações de trabalho, aplicações e acesso.",
      ],
      systems: ["Windows / sistemas operacionais", "Estações de trabalho", "Switches e roteadores", "ERP", "CRM", "Suporte ao usuário"],
      note: "O escopo descreve suporte e assistência, não administração irrestrita de redes ou servidores.",
    },
    independent: {
      responsibilities: [
        "Desenvolvendo o SentinelLab AI, um protótipo defensivo de operações de segurança com foco em visibilidade de ativos, acesso controlado, ingestão de eventos e descobertas de segurança.",
        "Construindo e testando serviços Python / FastAPI, controles de autenticação, verificações de políticas, registros SQLite e exemplos reproduzíveis de alertas Wazuh.",
        "Documentando arquitetura, limites de escopo, evidências de teste e a diferença entre atividade de laboratório simulada e integrações de produção.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "Autenticação de API", "Controles de políticas", "Reprodução de alertas Wazuh"],
      note: "SentinelLab AI é um projeto independente em desenvolvimento, não uma plataforma comercial de segurança concluída.",
    },
  },
  supportStages: [
    ["01", "Registrar o problema", "Registre usuário, dispositivo, sintomas, serviço afetado e impacto no negócio antes de fazer alterações."],
    ["02", "Verificar o dispositivo", "Revise energia, conectividade, estado do sistema operacional, sessão do usuário e alterações recentes."],
    ["03", "Rastrear o caminho do serviço", "Verifique as camadas de rede e aplicação relevantes, incluindo atribuição de endereço, resolução de nomes e disponibilidade."],
    ["04", "Resolver ou encaminhar", "Aplique uma correção autorizada dentro do escopo ou encaminhe o caso com as evidências coletadas."],
    ["05", "Verificar e documentar", "Confirme que o usuário voltou a trabalhar, registre a resolução e anote as ações de acompanhamento."],
  ],
  services: {
    dns: ["DNS · Resolução de nomes", "O DNS associa um nome de serviço legível ao endereço de rede usado para acessá-lo. Uma falha de resolução pode fazer um serviço parecer indisponível mesmo quando a conexão funciona."],
    dhcp: ["DHCP · Configuração de endereço", "O DHCP fornece configurações como endereço IP, sub-rede, gateway e servidor DNS. Configurações incorretas podem impedir a comunicação do dispositivo."],
    directory: ["Active Directory · Identidade", "Serviços de diretório centralizam identidades de usuários e computadores, autenticação e acesso a recursos gerenciados em um domínio Windows."],
    virtualization: ["Hyper-V · Virtualização", "O Hyper-V executa cargas de trabalho compatíveis em máquinas virtuais, ajudando a separar sistemas e planejar capacidade, recuperação e manutenção."],
  },
};

const ko: ExperienceCopy = {
  labels: {
    professionalHistory: "경력", walkthrough: "대화형 기술 안내", infrastructure: "인프라 설명",
    simulatedCase: "서비스 데스크 / 시뮬레이션 사례", sampleStep: "예시 절차 단계", of: "/", footer: "경력", independent: "독립 개발", remote: "원격", present: "현재",
    sentinelDescription: "API 엔지니어링, 정책 기반 접근 제어, 이벤트 수집 및 오프라인 경고 재생을 다루는 개발 중인 독립 방어 보안 프로젝트입니다.",
    infrastructureIntro: "관리형 Windows 및 네트워크 환경에서 각 구성 요소의 역할을 확인하려면 선택하세요.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "완전성, 정확성 및 추적 가능성에 중점을 두고 3,000건이 넘는 고객 등록 기록을 처리·관리·대조했습니다.",
        "내부 절차, 거버넌스 요건 및 데이터 보호 관행에 따른 규정 준수 검토와 운영 기록 점검을 지원했습니다.",
        "몸바사 지역 백업 데이터 센터 관련 업무에 참여하며 DNS, DHCP, Active Directory, Hyper-V 및 재해 복구 계획을 접했습니다.",
        "지역 환경과 본사 서비스 간 네트워크 안정성 점검 및 기본 연결 문제 해결을 지원했습니다.",
        "부서 업무 흐름을 검토하고 등록 정보 처리의 일관성 개선에 기여했습니다.",
      ],
      systems: ["등록 기록", "DNS", "DHCP", "Active Directory", "Hyper-V", "백업 및 복구", "규정 준수 업무"],
      note: "이 설명은 참여와 경험 범위를 나타내며, 인프라 전체의 단독 소유나 모든 플랫폼의 운영 환경 관리 권한을 주장하지 않습니다.",
    },
    pjd: {
      responsibilities: [
        "SAP 구현 활동과 모듈 관련 업무 흐름을 지원하고 비즈니스 프로세스 간 정보 조정을 도왔습니다.",
        "SAP 안내, 기본 문제 해결 및 문서화로 사용자를 지원했습니다.",
        "애플리케이션 및 사용자 문제 조사를 돕고 기술 문제를 상위 담당자에게 전달해 일상 업무의 연속성을 지원했습니다.",
        "부서 간 데이터 일관성의 중요성을 고려하며 비즈니스 프로세스 정보를 다뤘습니다.",
      ],
      systems: ["SAP 업무 흐름", "엔터프라이즈 애플리케이션", "사용자 지원", "문서화", "데이터 일관성"],
      note: "2022년에 수행한 업무를 설명하며, 이후의 SAP Activate 관행을 당시 사용한 도구로 표현하지 않습니다.",
    },
    cmc: {
      responsibilities: [
        "100명 이상의 사용자 환경에서 운영체제와 회사 소프트웨어를 설치하고 구성했습니다.",
        "네트워크 장치 구성을 지원하고 로그인 및 연결 문제를 해결했으며 전문적인 문제는 필요에 따라 상위 담당자에게 전달했습니다.",
        "ERP 및 CRM 애플리케이션 설정과 사용자 도입을 지원하고 하드웨어 및 소프트웨어 안내를 제공했습니다.",
        "워크스테이션, 애플리케이션 및 접근 관련 일반적인 문제 해결을 도왔습니다.",
      ],
      systems: ["Windows / 운영체제", "워크스테이션", "스위치 및 라우터", "ERP", "CRM", "사용자 지원"],
      note: "이 범위는 지원과 보조 업무를 설명하며 네트워크나 서버에 대한 무제한 관리 권한을 의미하지 않습니다.",
    },
    independent: {
      responsibilities: [
        "자산 가시성, 통제된 접근, 이벤트 수집 및 보안 발견 사항에 초점을 둔 방어형 보안 운영 프로토타입 SentinelLab AI를 개발하고 있습니다.",
        "Python / FastAPI 서비스, 인증 제어, 정책 검사, SQLite 기록 및 재생 가능한 Wazuh 경고 픽스처를 구축하고 테스트합니다.",
        "아키텍처, 범위 경계, 테스트 근거와 시뮬레이션 실험실 활동 및 운영 환경 통합의 차이를 문서화합니다.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "API 인증", "정책 제어", "Wazuh 경고 재생"],
      note: "SentinelLab AI는 개발 중인 독립 프로젝트이며 완성된 상용 보안 플랫폼이 아닙니다.",
    },
  },
  supportStages: [
    ["01", "문제 기록", "변경 전에 사용자, 장치, 증상, 영향받는 서비스 및 업무 영향을 기록합니다."],
    ["02", "엔드포인트 확인", "전원, 연결, 운영체제 상태, 사용자 세션 및 최근 변경 사항을 확인합니다."],
    ["03", "서비스 경로 추적", "주소 할당, 이름 확인 및 서비스 가용성을 포함한 관련 네트워크와 애플리케이션 계층을 확인합니다."],
    ["04", "해결 또는 전달", "권한 범위 내에서 승인된 해결책을 적용하거나 수집한 증거와 함께 상위 담당자에게 전달합니다."],
    ["05", "검증 및 기록", "사용자가 다시 작업할 수 있는지 확인하고 해결 내용과 후속 조치를 기록합니다."],
  ],
  services: {
    dns: ["DNS · 이름 확인", "DNS는 사람이 읽을 수 있는 서비스 이름을 접속에 필요한 네트워크 주소에 연결합니다. 이름 확인이 실패하면 네트워크 연결이 정상이어도 서비스가 중단된 것처럼 보일 수 있습니다."],
    dhcp: ["DHCP · 주소 구성", "DHCP는 IP 주소, 서브넷, 게이트웨이 및 DNS 서버 등의 네트워크 설정을 제공합니다. 설정이 잘못되면 장치 통신이 차단될 수 있습니다."],
    directory: ["Active Directory · ID", "디렉터리 서비스는 Windows 도메인 환경에서 사용자 및 컴퓨터 ID, 인증과 관리 리소스 접근을 중앙에서 관리합니다."],
    virtualization: ["Hyper-V · 가상화", "Hyper-V는 지원되는 워크로드를 가상 머신에서 실행하여 시스템 분리와 용량, 복구 및 유지보수 계획을 돕습니다."],
  },
};

const de: ExperienceCopy = {
  labels: {
    professionalHistory: "BERUFSERFAHRUNG", walkthrough: "INTERAKTIVER TECHNISCHER ABLAUF", infrastructure: "INFRASTRUKTUR ERKLÄRT",
    simulatedCase: "Service Desk / simulierter Fall", sampleStep: "Beispiel-Prozessschritt", of: "von", footer: "BERUFSERFAHRUNG", independent: "Unabhängige Entwicklung", remote: "Remote", present: "Heute",
    sentinelDescription: "Eigenständiges Projekt für defensive Sicherheitsabläufe in Entwicklung, das API-Engineering, richtliniengesteuerten Zugriff, Ereignisaufnahme und Offline-Wiedergabe von Warnmeldungen verbindet.",
    infrastructureIntro: "Wählen Sie eine Komponente, um ihre Rolle in einer verwalteten Windows- und Netzwerkumgebung kennenzulernen.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "Mehr als 3.000 Kundenregistrierungen bearbeitet, gepflegt und abgeglichen, mit besonderem Augenmerk auf Vollständigkeit, Genauigkeit und Nachvollziehbarkeit.",
        "Compliance-Prüfungen und Kontrollen betrieblicher Datensätze gemäß internen Verfahren, Governance-Anforderungen und Datenschutzpraktiken unterstützt.",
        "An Arbeiten im Zusammenhang mit dem regionalen Backup-Rechenzentrum in Mombasa mitgewirkt und Einblicke in DNS, DHCP, Active Directory, Hyper-V und Notfallwiederherstellung erhalten.",
        "Prüfungen der Netzwerkzuverlässigkeit zwischen der regionalen Umgebung und den Diensten der Zentrale sowie grundlegende Verbindungsdiagnosen unterstützt.",
        "Abteilungsabläufe überprüft und zu einer einheitlicheren Verarbeitung von Registrierungsinformationen beigetragen.",
      ],
      systems: ["Registrierungsdaten", "DNS", "DHCP", "Active Directory", "Hyper-V", "Backup und Wiederherstellung", "Compliance-Abläufe"],
      note: "Die Beschreibung steht für Mitarbeit und Einblicke; sie beansprucht weder alleinige Verantwortung für die Infrastruktur noch Produktionsadministration aller genannten Plattformen.",
    },
    pjd: {
      responsibilities: [
        "SAP-Einführungsaktivitäten und modulbezogene Abläufe unterstützt und Teams bei der Abstimmung von Informationen zwischen Geschäftsprozessen geholfen.",
        "Anwender mit SAP-Hinweisen, grundlegender Fehlerbehebung und Dokumentation unterstützt.",
        "Bei der Untersuchung von Anwendungs- und Benutzerproblemen geholfen, technische Fehler weitergeleitet und den täglichen Betrieb unterstützt.",
        "Mit Geschäftsprozessinformationen und der Bedeutung konsistenter Daten zwischen Abteilungen gearbeitet.",
      ],
      systems: ["SAP-Abläufe", "Unternehmensanwendungen", "Anwendersupport", "Dokumentation", "Datenkonsistenz"],
      note: "Die Beschreibung bezieht sich auf die 2022 ausgeführte Arbeit; spätere SAP-Activate-Praktiken werden nicht als damals verwendete Werkzeuge dargestellt.",
    },
    cmc: {
      responsibilities: [
        "Betriebssysteme und Unternehmenssoftware für eine Umgebung mit mehr als 100 Nutzern installiert und konfiguriert.",
        "Die Konfiguration von Netzwerkgeräten unterstützt und Anmelde- sowie Verbindungsprobleme behoben; Spezialfälle wurden bei Bedarf eskaliert.",
        "Einrichtung und Nutzung von ERP- und CRM-Anwendungen unterstützt sowie bei Hardware- und Softwarefragen geholfen.",
        "Anwender bei typischen Problemen mit Arbeitsstationen, Anwendungen und Zugriffsrechten unterstützt.",
      ],
      systems: ["Windows / Betriebssysteme", "Arbeitsstationen", "Switches und Router", "ERP", "CRM", "Anwendersupport"],
      note: "Der Umfang beschreibt Support und Unterstützung, keine uneingeschränkte Administration von Netzwerken oder Servern.",
    },
    independent: {
      responsibilities: [
        "Entwicklung von SentinelLab AI, einem defensiven Sicherheitsoperations-Prototyp mit Schwerpunkt auf Asset-Transparenz, kontrolliertem Zugriff, Ereignisaufnahme und Sicherheitsbefunden.",
        "Aufbau und Test von Python- / FastAPI-Diensten, Authentifizierungskontrollen, Richtlinienprüfungen, SQLite-Datensätzen und wiederholbaren Wazuh-Warnmeldungs-Fixtures.",
        "Dokumentation von Architektur, Umfangsgrenzen, Testnachweisen und dem Unterschied zwischen simulierter Laboraktivität und Produktionsintegrationen.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "API-Authentifizierung", "Richtlinienkontrollen", "Wazuh-Warnmeldungswiedergabe"],
      note: "SentinelLab AI ist ein eigenständiges Projekt in Entwicklung und keine fertiggestellte kommerzielle Sicherheitsplattform.",
    },
  },
  supportStages: [
    ["01", "Problem erfassen", "Erfassen Sie Nutzer, Gerät, Symptome, betroffenen Dienst und geschäftliche Auswirkungen, bevor Sie Änderungen vornehmen."],
    ["02", "Endgerät prüfen", "Prüfen Sie Stromversorgung, Verbindung, Betriebssystemstatus, Benutzersitzung und letzte Änderungen."],
    ["03", "Dienstpfad verfolgen", "Prüfen Sie die relevanten Netzwerk- und Anwendungsschichten, darunter Adressvergabe, Namensauflösung und Dienstverfügbarkeit."],
    ["04", "Lösen oder eskalieren", "Wenden Sie eine autorisierte Lösung innerhalb des Umfangs an oder eskalieren Sie mit den gesammelten Nachweisen."],
    ["05", "Prüfen und dokumentieren", "Bestätigen Sie die Wiederaufnahme der Arbeit, dokumentieren Sie die Lösung und halten Sie Folgeaktionen fest."],
  ],
  services: {
    dns: ["DNS · Namensauflösung", "DNS ordnet einem lesbaren Dienstnamen die Netzwerkadresse zu. Ein Fehler bei der Namensauflösung kann einen Dienst unerreichbar erscheinen lassen, obwohl die Netzwerkverbindung funktioniert."],
    dhcp: ["DHCP · Adresskonfiguration", "DHCP stellt Netzwerkeinstellungen wie IP-Adresse, Subnetz, Gateway und DNS-Server bereit. Falsche Einstellungen können die Kommunikation eines Geräts verhindern."],
    directory: ["Active Directory · Identität", "Verzeichnisdienste zentralisieren Benutzer- und Computeridentitäten, Authentifizierung und den Zugriff auf verwaltete Ressourcen in einer Windows-Domäne."],
    virtualization: ["Hyper-V · Virtualisierung", "Hyper-V führt unterstützte Workloads in virtuellen Maschinen aus und unterstützt die Trennung von Systemen sowie Kapazitäts-, Wiederherstellungs- und Wartungsplanung."],
  },
};

const hi: ExperienceCopy = {
  labels: {
    professionalHistory: "पेशेवर अनुभव", walkthrough: "इंटरैक्टिव तकनीकी परिचय", infrastructure: "इन्फ्रास्ट्रक्चर की व्याख्या",
    simulatedCase: "सर्विस डेस्क / अनुकरणीय मामला", sampleStep: "नमूना प्रक्रिया चरण", of: "में से", footer: "अनुभव", independent: "स्वतंत्र विकास", remote: "रिमोट", present: "वर्तमान",
    sentinelDescription: "विकासाधीन स्वतंत्र रक्षात्मक-सुरक्षा परियोजना, जिसमें API इंजीनियरिंग, नीति-नियंत्रित पहुँच, इवेंट इनजेशन और ऑफ़लाइन अलर्ट रीप्ले शामिल हैं।",
    infrastructureIntro: "प्रबंधित Windows और नेटवर्क वातावरण में किसी घटक की भूमिका जानने के लिए उसे चुनें।",
  },
  roles: {
    nssf: {
      responsibilities: [
        "पूर्णता, सटीकता और ट्रेसबिलिटी पर ध्यान देते हुए 3,000 से अधिक ग्राहक पंजीकरण रिकॉर्ड संसाधित, बनाए और मिलान किए।",
        "आंतरिक प्रक्रियाओं, शासन आवश्यकताओं और डेटा-सुरक्षा प्रथाओं के अनुसार अनुपालन समीक्षा और परिचालन रिकॉर्ड जाँच में सहायता की।",
        "मोम्बासा क्षेत्रीय बैकअप डेटा सेंटर से जुड़े कार्यों में भाग लिया और DNS, DHCP, Active Directory, Hyper-V तथा आपदा-पुनर्प्राप्ति योजना का अनुभव प्राप्त किया।",
        "क्षेत्रीय वातावरण और मुख्य कार्यालय सेवाओं के बीच नेटवर्क विश्वसनीयता जाँच तथा बुनियादी कनेक्टिविटी समस्या-समाधान में सहायता की।",
        "विभागीय कार्यप्रवाह की समीक्षा की और पंजीकरण जानकारी के अधिक सुसंगत प्रबंधन में योगदान दिया।",
      ],
      systems: ["पंजीकरण रिकॉर्ड", "DNS", "DHCP", "Active Directory", "Hyper-V", "बैकअप और रिकवरी", "अनुपालन कार्यप्रवाह"],
      note: "यह विवरण भागीदारी और अनुभव को दर्शाता है; यह पूरे इन्फ्रास्ट्रक्चर का एकमात्र स्वामित्व या सभी प्लेटफ़ॉर्म का उत्पादन-प्रशासन होने का दावा नहीं करता।",
    },
    pjd: {
      responsibilities: [
        "SAP कार्यान्वयन गतिविधियों और मॉड्यूल-संबंधित कार्यप्रवाह में सहायता की तथा व्यावसायिक प्रक्रियाओं के बीच जानकारी समन्वित करने में टीमों की मदद की।",
        "SAP मार्गदर्शन, बुनियादी समस्या-समाधान और दस्तावेज़ीकरण के माध्यम से उपयोगकर्ताओं की सहायता की।",
        "एप्लिकेशन और उपयोगकर्ता समस्याओं की जाँच में मदद की, तकनीकी दोषों को आगे बढ़ाया और दैनिक कार्य निरंतरता का समर्थन किया।",
        "विभागों के बीच डेटा की एकरूपता के महत्व को ध्यान में रखते हुए व्यावसायिक प्रक्रिया संबंधी जानकारी पर काम किया।",
      ],
      systems: ["SAP कार्यप्रवाह", "एंटरप्राइज़ एप्लिकेशन", "उपयोगकर्ता सहायता", "दस्तावेज़ीकरण", "डेटा एकरूपता"],
      note: "यह विवरण 2022 में किए गए कार्य को दर्शाता है; बाद की SAP Activate पद्धतियों को उस समय उपयोग किए गए उपकरणों के रूप में प्रस्तुत नहीं करता।",
    },
    cmc: {
      responsibilities: [
        "100 से अधिक उपयोगकर्ताओं वाले वातावरण के लिए ऑपरेटिंग सिस्टम और कंपनी सॉफ़्टवेयर इंस्टॉल तथा कॉन्फ़िगर किए।",
        "नेटवर्क डिवाइस कॉन्फ़िगरेशन में सहायता की और लॉगिन तथा कनेक्टिविटी समस्याएँ हल कीं; विशेषज्ञ सहायता की आवश्यकता होने पर मामले आगे बढ़ाए।",
        "ERP और CRM एप्लिकेशन सेटअप तथा उपयोगकर्ता अपनाने में सहायता की और हार्डवेयर व सॉफ़्टवेयर मार्गदर्शन दिया।",
        "वर्कस्टेशन, एप्लिकेशन और पहुँच से जुड़ी सामान्य समस्याओं के समाधान में उपयोगकर्ताओं की मदद की।",
      ],
      systems: ["Windows / ऑपरेटिंग सिस्टम", "वर्कस्टेशन", "स्विच और राउटर", "ERP", "CRM", "उपयोगकर्ता सहायता"],
      note: "यह दायरा सहायता और समर्थन का वर्णन करता है, नेटवर्क या सर्वर के असीमित प्रशासन का नहीं।",
    },
    independent: {
      responsibilities: [
        "SentinelLab AI विकसित कर रहे हैं, जो एसेट दृश्यता, नियंत्रित पहुँच, इवेंट इनजेशन और सुरक्षा निष्कर्षों पर केंद्रित रक्षात्मक सुरक्षा संचालन प्रोटोटाइप है।",
        "Python / FastAPI सेवाएँ, प्रमाणीकरण नियंत्रण, नीति जाँच, SQLite रिकॉर्ड और पुनः चलाए जा सकने वाले Wazuh अलर्ट फ़िक्स्चर बना और जाँच रहे हैं।",
        "आर्किटेक्चर, दायरे की सीमाएँ, परीक्षण प्रमाण और अनुकरणीय लैब गतिविधि तथा उत्पादन एकीकरण के अंतर का दस्तावेज़ीकरण कर रहे हैं।",
      ],
      systems: ["Python", "FastAPI", "SQLite", "API प्रमाणीकरण", "नीति नियंत्रण", "Wazuh अलर्ट रीप्ले"],
      note: "SentinelLab AI विकासाधीन स्वतंत्र परियोजना है, पूर्ण व्यावसायिक सुरक्षा प्लेटफ़ॉर्म नहीं।",
    },
  },
  supportStages: [
    ["01", "समस्या दर्ज करें", "बदलाव करने से पहले उपयोगकर्ता, डिवाइस, लक्षण, प्रभावित सेवा और व्यावसायिक प्रभाव दर्ज करें।"],
    ["02", "एंडपॉइंट जाँचें", "पावर, कनेक्टिविटी, ऑपरेटिंग सिस्टम की स्थिति, उपयोगकर्ता सत्र और हाल के बदलाव देखें।"],
    ["03", "सेवा मार्ग का पता लगाएँ", "संबंधित नेटवर्क और एप्लिकेशन स्तर जाँचें, जैसे पता आवंटन, नाम समाधान और सेवा उपलब्धता।"],
    ["04", "समाधान करें या आगे भेजें", "अधिकृत दायरे में सुधार लागू करें या एकत्र किए गए प्रमाण के साथ मामला आगे भेजें।"],
    ["05", "सत्यापित करें और दस्तावेज़ बनाएँ", "पुष्टि करें कि उपयोगकर्ता फिर से काम कर सकता है, समाधान दर्ज करें और आगे की कार्रवाई नोट करें।"],
  ],
  services: {
    dns: ["DNS · नाम समाधान", "DNS पढ़ने योग्य सेवा नाम को उस नेटवर्क पते से जोड़ता है जहाँ सेवा उपलब्ध है। नाम समाधान विफल होने पर नेटवर्क ठीक होने के बावजूद सेवा अनुपलब्ध दिख सकती है।"],
    dhcp: ["DHCP · पता कॉन्फ़िगरेशन", "DHCP डिवाइस को IP पता, सबनेट, गेटवे और DNS सर्वर जैसी नेटवर्क सेटिंग देता है। गलत सेटिंग संचार रोक सकती है।"],
    directory: ["Active Directory · पहचान", "डायरेक्टरी सेवाएँ Windows डोमेन में उपयोगकर्ता और कंप्यूटर पहचान, प्रमाणीकरण तथा प्रबंधित संसाधनों तक पहुँच को केंद्रीकृत करती हैं।"],
    virtualization: ["Hyper-V · वर्चुअलाइज़ेशन", "Hyper-V समर्थित वर्कलोड को वर्चुअल मशीनों में चलाता है और सिस्टम अलग रखने तथा क्षमता, रिकवरी और रखरखाव की योजना बनाने में मदद करता है।"],
  },
};

const it: ExperienceCopy = {
  labels: {
    professionalHistory: "ESPERIENZA PROFESSIONALE", walkthrough: "GUIDA TECNICA INTERATTIVA", infrastructure: "SPIEGAZIONE DELL’INFRASTRUTTURA",
    simulatedCase: "Service desk / caso simulato", sampleStep: "Fase di processo di esempio", of: "di", footer: "ESPERIENZA", independent: "Sviluppo indipendente", remote: "Da remoto", present: "Presente",
    sentinelDescription: "Progetto indipendente di sicurezza difensiva in sviluppo, che riunisce ingegneria API, accesso controllato da policy, acquisizione di eventi e riproduzione offline degli avvisi.",
    infrastructureIntro: "Seleziona un componente per comprenderne il ruolo in un ambiente Windows e di rete gestito.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "Ho elaborato, mantenuto e riconciliato oltre 3.000 registrazioni di clienti, prestando attenzione a completezza, accuratezza e tracciabilità.",
        "Ho supportato revisioni di conformità e controlli dei registri operativi secondo procedure interne, requisiti di governance e pratiche di protezione dei dati.",
        "Ho partecipato ad attività legate al centro regionale di backup dati di Mombasa, acquisendo esperienza con DNS, DHCP, Active Directory, Hyper-V e pianificazione del disaster recovery.",
        "Ho supportato controlli di affidabilità della rete tra l’ambiente regionale e i servizi della sede centrale, inclusa la risoluzione di problemi di connettività di base.",
        "Ho esaminato i flussi di lavoro del dipartimento e contribuito a una gestione più coerente delle informazioni di registrazione.",
      ],
      systems: ["Registrazioni clienti", "DNS", "DHCP", "Active Directory", "Hyper-V", "Backup e ripristino", "Flussi di conformità"],
      note: "La descrizione riflette partecipazione ed esposizione; non rivendica la responsabilità esclusiva dell’infrastruttura né l’amministrazione in produzione di tutte le piattaforme.",
    },
    pjd: {
      responsibilities: [
        "Ho assistito alle attività di implementazione SAP e ai flussi di lavoro dei moduli, aiutando i team a coordinare le informazioni tra i processi aziendali.",
        "Ho supportato gli utenti con indicazioni su SAP, risoluzione di problemi di base e documentazione.",
        "Ho contribuito a esaminare problemi applicativi e degli utenti, inoltrando guasti tecnici e sostenendo la continuità operativa quotidiana.",
        "Ho lavorato con informazioni sui processi aziendali e sull’importanza della coerenza dei dati tra reparti.",
      ],
      systems: ["Flussi SAP", "Applicazioni aziendali", "Supporto utenti", "Documentazione", "Coerenza dei dati"],
      note: "La descrizione riguarda il lavoro svolto nel 2022; le pratiche SAP Activate successive non sono indicate come strumenti usati in quel ruolo.",
    },
    cmc: {
      responsibilities: [
        "Ho installato e configurato sistemi operativi e software aziendale per un ambiente con oltre 100 utenti.",
        "Ho assistito nella configurazione dei dispositivi di rete e risolto problemi di accesso e connettività, inoltrando i guasti specialistici quando necessario.",
        "Ho supportato configurazione e adozione di applicazioni ERP e CRM, fornendo anche indicazioni su hardware e software.",
        "Ho aiutato gli utenti a risolvere problemi comuni di workstation, applicazioni e accesso.",
      ],
      systems: ["Windows / sistemi operativi", "Workstation", "Switch e router", "ERP", "CRM", "Supporto utenti"],
      note: "L’ambito descrive supporto e assistenza, non un’amministrazione senza restrizioni di reti o server.",
    },
    independent: {
      responsibilities: [
        "Sviluppo SentinelLab AI, un prototipo difensivo per le operazioni di sicurezza incentrato su visibilità degli asset, accesso controllato, acquisizione di eventi e risultati di sicurezza.",
        "Costruisco e testo servizi Python / FastAPI, controlli di autenticazione, verifiche delle policy, record SQLite e fixture riproducibili di avvisi Wazuh.",
        "Documento architettura, limiti dell’ambito, prove dei test e differenza tra attività di laboratorio simulata e integrazioni di produzione.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "Autenticazione API", "Controlli delle policy", "Riproduzione avvisi Wazuh"],
      note: "SentinelLab AI è un progetto indipendente in sviluppo, non una piattaforma di sicurezza commerciale completata.",
    },
  },
  supportStages: [
    ["01", "Registrare il problema", "Registra utente, dispositivo, sintomi, servizio interessato e impatto aziendale prima di apportare modifiche."],
    ["02", "Controllare l’endpoint", "Verifica alimentazione, connettività, stato del sistema operativo, sessione utente e modifiche recenti."],
    ["03", "Seguire il percorso del servizio", "Controlla i livelli di rete e applicazione pertinenti, inclusi assegnazione degli indirizzi, risoluzione dei nomi e disponibilità del servizio."],
    ["04", "Risolvere o inoltrare", "Applica una correzione autorizzata entro l’ambito oppure inoltra il caso con le prove raccolte."],
    ["05", "Verificare e documentare", "Conferma che l’utente possa riprendere il lavoro, registra la soluzione e annota le azioni successive."],
  ],
  services: {
    dns: ["DNS · Risoluzione dei nomi", "DNS associa un nome di servizio leggibile all’indirizzo di rete necessario per raggiungerlo. Un errore di risoluzione può far sembrare indisponibile un servizio anche quando la connessione funziona."],
    dhcp: ["DHCP · Configurazione indirizzi", "DHCP fornisce impostazioni come indirizzo IP, subnet, gateway e server DNS. Una configurazione errata può impedire la comunicazione del dispositivo."],
    directory: ["Active Directory · Identità", "I servizi directory centralizzano identità di utenti e computer, autenticazione e accesso alle risorse gestite in un dominio Windows."],
    virtualization: ["Hyper-V · Virtualizzazione", "Hyper-V esegue carichi di lavoro supportati in macchine virtuali e aiuta a separare i sistemi e pianificare capacità, ripristino e manutenzione."],
  },
};

const ar: ExperienceCopy = {
  labels: {
    professionalHistory: "الخبرة المهنية", walkthrough: "شرح تقني تفاعلي", infrastructure: "شرح البنية التحتية",
    simulatedCase: "مكتب الخدمة / حالة محاكاة", sampleStep: "خطوة عملية نموذجية", of: "من", footer: "الخبرة", independent: "تطوير مستقل", remote: "عن بُعد", present: "حتى الآن",
    sentinelDescription: "مشروع مستقل قيد التطوير للأمن الدفاعي، يجمع بين هندسة API والوصول الخاضع للسياسات واستقبال الأحداث وإعادة تشغيل التنبيهات دون اتصال.",
    infrastructureIntro: "اختر مكوّناً لفهم دوره في بيئة Windows وشبكات مُدارة.",
  },
  roles: {
    nssf: {
      responsibilities: [
        "معالجة أكثر من 3,000 سجل لتسجيل العملاء وصيانتها ومطابقتها، مع التركيز على الاكتمال والدقة وإمكانية التتبع.",
        "دعم مراجعات الامتثال وفحوص السجلات التشغيلية وفق الإجراءات الداخلية ومتطلبات الحوكمة وممارسات حماية البيانات.",
        "المشاركة في أعمال مرتبطة بمركز النسخ الاحتياطي الإقليمي للبيانات في مومباسا، والتعرّف على DNS وDHCP وActive Directory وHyper-V وتخطيط التعافي من الكوارث.",
        "دعم فحوص موثوقية الشبكة بين البيئة الإقليمية وخدمات المقر الرئيسي، بما في ذلك استكشاف مشكلات الاتصال الأساسية.",
        "مراجعة سير العمل داخل الأقسام والمساهمة في تحسين اتساق معالجة معلومات التسجيل.",
      ],
      systems: ["سجلات التسجيل", "DNS", "DHCP", "Active Directory", "Hyper-V", "النسخ الاحتياطي والاستعادة", "إجراءات الامتثال"],
      note: "يعكس الوصف المشاركة والتعرّف على الأنظمة، ولا يدّعي الملكية المنفردة للبنية التحتية أو إدارة جميع المنصات في بيئة الإنتاج.",
    },
    pjd: {
      responsibilities: [
        "المساعدة في أنشطة تنفيذ SAP وسير العمل المرتبط بالوحدات، ودعم تنسيق المعلومات بين عمليات الأعمال.",
        "دعم المستخدمين بإرشادات SAP واستكشاف المشكلات الأساسية والتوثيق.",
        "المساعدة في التحقيق في مشكلات التطبيقات والمستخدمين وتصعيد الأعطال التقنية ودعم استمرارية العمل اليومية.",
        "العمل مع معلومات عمليات الأعمال ومراعاة أهمية اتساق البيانات بين الأقسام.",
      ],
      systems: ["سير عمل SAP", "تطبيقات المؤسسات", "دعم المستخدمين", "التوثيق", "اتساق البيانات"],
      note: "يصف هذا العمل المنجز في عام 2022؛ ولا يعرض ممارسات SAP Activate اللاحقة على أنها أدوات استُخدمت في ذلك الدور.",
    },
    cmc: {
      responsibilities: [
        "تثبيت أنظمة التشغيل وبرامج الشركة وتهيئتها لبيئة تضم أكثر من 100 مستخدم.",
        "المساعدة في تهيئة أجهزة الشبكة وحل مشكلات تسجيل الدخول والاتصال، مع تصعيد الأعطال المتخصصة عند الحاجة.",
        "دعم إعداد تطبيقات ERP وCRM واعتماد المستخدمين لها، إلى جانب الإرشاد بشأن الأجهزة والبرامج.",
        "مساعدة المستخدمين في حل المشكلات الشائعة المتعلقة بمحطات العمل والتطبيقات والوصول.",
      ],
      systems: ["Windows / أنظمة التشغيل", "محطات العمل", "المبدلات والموجهات", "ERP", "CRM", "دعم المستخدمين"],
      note: "يصف النطاق أعمال الدعم والمساعدة، ولا يعني إدارة غير مقيدة للشبكات أو الخوادم.",
    },
    independent: {
      responsibilities: [
        "تطوير SentinelLab AI، وهو نموذج أولي دفاعي لعمليات الأمن يركز على رؤية الأصول والتحكم في الوصول واستقبال الأحداث والنتائج الأمنية.",
        "بناء واختبار خدمات Python / FastAPI وضوابط المصادقة وفحوص السياسات وسجلات SQLite وبيانات تنبيه Wazuh القابلة لإعادة التشغيل.",
        "توثيق البنية والحدود والنطاق وأدلة الاختبار والفرق بين نشاط المختبر المحاكى والتكاملات الإنتاجية.",
      ],
      systems: ["Python", "FastAPI", "SQLite", "مصادقة API", "ضوابط السياسات", "إعادة تشغيل تنبيهات Wazuh"],
      note: "SentinelLab AI مشروع مستقل قيد التطوير، وليس منصة أمن تجارية مكتملة.",
    },
  },
  supportStages: [
    ["01", "تسجيل المشكلة", "سجّل المستخدم والجهاز والأعراض والخدمة المتأثرة والأثر على العمل قبل إجراء أي تغيير."],
    ["02", "فحص الجهاز", "تحقق من الطاقة والاتصال وحالة نظام التشغيل وجلسة المستخدم والتغييرات الأخيرة."],
    ["03", "تتبّع مسار الخدمة", "افحص طبقات الشبكة والتطبيق ذات الصلة، بما في ذلك تعيين العناوين وحل الأسماء وتوافر الخدمة."],
    ["04", "الحل أو التصعيد", "طبّق إصلاحاً مصرحاً به ضمن النطاق أو صعّد الحالة مع الأدلة التي جُمعت."],
    ["05", "التحقق والتوثيق", "تأكد من عودة المستخدم إلى العمل وسجّل الحل وأي إجراء متابعة."],
  ],
  services: {
    dns: ["DNS · تحليل الأسماء", "يربط DNS اسم الخدمة المقروء بعنوان الشبكة المستخدم للوصول إليها. وقد يؤدي فشل تحليل الاسم إلى ظهور الخدمة كأنها غير متاحة رغم عمل الاتصال بالشبكة."],
    dhcp: ["DHCP · إعداد العنوان", "يوفر DHCP إعدادات الشبكة مثل عنوان IP والشبكة الفرعية والبوابة وخادم DNS. وقد تمنع الإعدادات غير الصحيحة الجهاز من الاتصال."],
    directory: ["Active Directory · الهوية", "تجمع خدمات الدليل هويات المستخدمين وأجهزة الكمبيوتر والمصادقة والوصول إلى الموارد المُدارة ضمن نطاق Windows."],
    virtualization: ["Hyper-V · المحاكاة الافتراضية", "يشغّل Hyper-V أحمال العمل المدعومة داخل أجهزة افتراضية، ويساعد على فصل الأنظمة وتخطيط السعة والاستعادة والصيانة."],
  },
};

const ptBR = pt;
const translations: Partial<Record<Locale, ExperienceCopy>> = {
  en, "zh-CN": zhCN, ja, ar, es, fr, pt: ptBR, ko, de, hi, it,
};

export const experiencePageCopy: Record<Locale, ExperienceCopy> = Object.fromEntries(
  Object.entries(translations).map(([locale, copy]) => [locale, copy ?? en]),
) as Record<Locale, ExperienceCopy>;

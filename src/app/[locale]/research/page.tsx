import type { Metadata } from "next";
import PortfolioInteriorLayout from "@/components/site/PortfolioInteriorLayout";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { researchAsOf, researchTopics } from "@/lib/research/research-data";
import { researchTranslations } from "@/lib/research/research-translations";

type ResearchCopy = {
  eyebrow: string; title: string; description: string; scopeNote: string;
  overview: string; tracks: string; toolsTitle: string; toolsIntro: string;
  browserTitle: string; browserBody: string; bunTitle: string; bunBody: string;
  distinctionTitle: string; distinctionBody: string; why: string; mechanism: string;
  developments: string; maturity: string; tradeoffs: string; experiment: string;
  sources: string; confidence: string; reviewed: string; sourceCount: string;
  openTrack: string;
  changelogLink: string;
  repositoryLink: string;
  bunReleaseLink: string;
  webviewDocsLink: string;
};

const copy: Record<Locale, ResearchCopy> = {
  en: {
    eyebrow: "Research / AI systems / engineering radar",
    title: "AI research, translated into engineering decisions.",
    description: "A maintained research library covering the systems, protocols, models and infrastructure shaping modern AI engineering. Each track connects primary-source evidence to practical trade-offs and a reproducible portfolio experiment.",
    scopeNote: "Research articles are available in the selected language. Original source titles, publishers, dates and links remain unchanged so references stay traceable.",
    overview: "Technology radar",
    tracks: "Ten research tracks",
    toolsTitle: "Browser agents and modern JavaScript tooling",
    toolsIntro: "Two technologies are easy to confuse because both can drive a browser. They solve different problems and should be evaluated separately.",
    browserTitle: "Browser Use — agent-driven browser work",
    browserBody: "Browser Use is an open-source browser-agent project. Its CLI 3.0 (2026-07-01) gives coding agents an editable Python harness inside a browser session; the model can inspect the page, write Python, act through the browser and recover from changing page state. Its Browser Harness v4 API became public on 2026-07-17, with recording controls documented on 2026-07-20. It is designed for model-directed web tasks, not just deterministic page tests. Treat browser actions as untrusted: use isolated sessions, narrow domain allowlists, least-privilege accounts and human approval before consequential actions.",
    bunTitle: "Bun 1.5 and Bun.WebView — runtime plus browser API",
    bunBody: "Bun is a JavaScript/TypeScript runtime and full-stack toolkit, not a new programming language. Bun 1.5 (2026-12-18) added ahead-of-time compilation, built-in type checking, linting and formatting, and other runtime improvements. Bun.WebView provides headless browser automation through WebKit on macOS or Chrome DevTools Protocol on supported platforms. Its official documentation currently labels WebView experimental, so pin versions and isolate it from critical workflows.",
    distinctionTitle: "Which one belongs where?",
    distinctionBody: "Use Browser Use when an AI agent must interpret a goal and adapt its browser actions to a live website. Use Bun.WebView for script-controlled browser automation, page inspection, screenshots and test/scraping experiments from a Bun application. Use Playwright when you need the established cross-browser testing ecosystem. They are complementary options, not interchangeable products.",
    why: "Why it matters", mechanism: "How it works", developments: "Recent developments",
    maturity: "Maturity and evidence limits", tradeoffs: "Engineering trade-offs",
    experiment: "Proposed portfolio experiment", sources: "Primary sources",
    confidence: "Evidence confidence", reviewed: "Research snapshot",
    sourceCount: "primary sources", openTrack: "Open research track", changelogLink: "Official changelog", repositoryLink: "Open-source repository", bunReleaseLink: "Bun 1.5 release", webviewDocsLink: "Bun.WebView docs"
  },
  "zh-CN": {
    eyebrow: "研究 / AI 系统 / 技术雷达", title: "将 AI 研究转化为工程决策。",
    description: "持续维护的研究库，涵盖现代 AI 工程中的系统、协议、模型与基础设施。每个主题都将一手资料与工程权衡及可复现实验联系起来。",
    scopeNote: "研究正文现已提供所选语言版本。为确保引用可追溯，原始来源标题、出版方、日期和链接保持不变。",
    overview: "技术雷达", tracks: "十个研究方向", toolsTitle: "浏览器代理与现代 JavaScript 工具",
    toolsIntro: "两种技术都能驱动浏览器，容易混淆，但解决的问题不同，应分别评估。",
    browserTitle: "Browser Use — 由代理驱动的浏览器操作",
    browserBody: "Browser Use 是开源浏览器代理项目。其 CLI 3.0（2026-07-01）为编程代理提供可编辑的 Python 浏览器执行环境；模型可检查页面、编写 Python、执行操作并适应页面变化。Browser Harness v4 API 于 2026-07-17 开放，录制控制于 2026-07-20 记录。它面向模型驱动的网页任务，而不只是固定的页面测试。浏览器操作应视为不可信：使用隔离会话、域名白名单、最小权限和重要操作前的人工确认。",
    bunTitle: "Bun 1.5 与 Bun.WebView — 运行时和浏览器 API",
    bunBody: "Bun 是 JavaScript/TypeScript 运行时和全栈工具集，不是一种新编程语言。Bun 1.5（2026-12-18）增加了提前编译、内置类型检查、代码检查和格式化等功能。Bun.WebView 提供无头浏览器自动化；官方文档目前将其标记为实验性功能，因此应固定版本并隔离关键工作流。",
    distinctionTitle: "它们分别适合什么场景？",
    distinctionBody: "当 AI 代理需要理解目标并适应实时网站时使用 Browser Use。Bun.WebView 适合由脚本控制的浏览器自动化、页面检查、截图及实验。需要成熟跨浏览器测试生态时可考虑 Playwright。它们可以互补，并非同一产品。",
    why: "重要性", mechanism: "工作原理", developments: "近期进展", maturity: "成熟度与证据限制",
    tradeoffs: "工程权衡", experiment: "建议的作品集实验", sources: "一手资料",
    confidence: "证据可信度", reviewed: "研究快照", sourceCount: "个一手来源", openTrack: "查看研究方向", changelogLink: "官方更新日志", repositoryLink: "开源代码仓库", bunReleaseLink: "Bun 1.5 发布说明", webviewDocsLink: "Bun.WebView 文档"
  },
  ja: {
    eyebrow: "研究 / AIシステム / 技術レーダー", title: "AI研究をエンジニアリングの意思決定へ。",
    description: "現代のAIエンジニアリングを形作るシステム、プロトコル、モデル、インフラを扱う継続的な研究ライブラリです。各テーマを一次資料、技術的なトレードオフ、再現可能な実験につなげます。",
    scopeNote: "研究本文は選択した言語で表示されます。出典を追跡できるよう、元の資料タイトル、発行元、日付、リンクは変更していません。",
    overview: "テクノロジーレーダー", tracks: "10の研究トラック", toolsTitle: "ブラウザーエージェントと最新JavaScriptツール",
    toolsIntro: "どちらもブラウザーを操作できますが、目的は異なるため、別々に評価する必要があります。",
    browserTitle: "Browser Use — エージェント主導のブラウザー操作",
    browserBody: "Browser Useはオープンソースのブラウザーエージェントプロジェクトです。CLI 3.0（2026-07-01）は、コーディングエージェントに編集可能なPython実行環境を提供します。モデルはページを調べ、Pythonを書き、ブラウザーを操作し、変化する状態に対応できます。Browser Harness v4 APIは2026-07-17に公開されました。重要な操作には分離セッション、ドメイン制限、最小権限、人間の承認を使用してください。",
    bunTitle: "Bun 1.5 と Bun.WebView — ランタイムとブラウザーAPI",
    bunBody: "BunはJavaScript/TypeScriptのランタイムとツールキットであり、新しいプログラミング言語ではありません。Bun 1.5（2026-12-18）は事前コンパイル、型チェック、lint、format機能を追加しました。Bun.WebViewはヘッドレスブラウザー自動化APIですが、公式ドキュメントでは実験的とされています。バージョンを固定し、重要な処理から分離してください。",
    distinctionTitle: "どの場面で使うべきか？",
    distinctionBody: "AIエージェントが目的を解釈して実際のサイトに適応する場合はBrowser Useを使います。Bun.WebViewはスクリプト制御の自動化、ページ調査、スクリーンショットや実験向けです。成熟したクロスブラウザテストにはPlaywrightを検討します。これらは補完的で、同じ製品ではありません。",
    why: "重要性", mechanism: "仕組み", developments: "最近の動向", maturity: "成熟度と証拠の限界",
    tradeoffs: "エンジニアリング上のトレードオフ", experiment: "ポートフォリオ実験案", sources: "一次資料",
    confidence: "証拠の信頼度", reviewed: "調査スナップショット", sourceCount: "件の一次資料", openTrack: "研究トラックを開く", changelogLink: "公式変更履歴", repositoryLink: "オープンソースリポジトリ", bunReleaseLink: "Bun 1.5 リリース", webviewDocsLink: "Bun.WebView ドキュメント"
  },
  ar: {
    eyebrow: "بحث / أنظمة الذكاء الاصطناعي / رادار التقنية", title: "تحويل أبحاث الذكاء الاصطناعي إلى قرارات هندسية.",
    description: "مكتبة بحثية متجددة تغطي الأنظمة والبروتوكولات والنماذج والبنية التحتية التي تشكل هندسة الذكاء الاصطناعي الحديثة. يربط كل مسار المصادر الأولية بالمفاضلات العملية وتجربة قابلة لإعادة التنفيذ.",
    scopeNote: "تتوفر نصوص المقالات البحثية باللغة المحددة. وللحفاظ على إمكانية تتبع المراجع، تبقى عناوين المصادر الأصلية والناشرون والتواريخ والروابط كما هي.",
    overview: "رادار التقنية", tracks: "عشرة مسارات بحثية", toolsTitle: "وكلاء المتصفح وأدوات JavaScript الحديثة",
    toolsIntro: "يمكن للتقنيتين التحكم في المتصفح، لكنهما تحلان مشكلتين مختلفتين ويجب تقييمهما بشكل منفصل.",
    browserTitle: "Browser Use — تشغيل المتصفح بواسطة الوكلاء",
    browserBody: "Browser Use مشروع مفتوح المصدر لوكلاء المتصفح. أتاح CLI 3.0 في 2026-07-01 بيئة Python قابلة للتحرير لوكلاء البرمجة، بحيث يفحص النموذج الصفحة ويكتب Python وينفذ إجراءات ويتكيف مع تغيّر الصفحة. أصبح Browser Harness v4 API عاماً في 2026-07-17. استخدم جلسات معزولة وقوائم نطاقات محددة وأقل صلاحيات وموافقة بشرية قبل الإجراءات المهمة.",
    bunTitle: "Bun 1.5 وBun.WebView — بيئة تشغيل وواجهة متصفح",
    bunBody: "Bun بيئة تشغيل وأدوات لـ JavaScript/TypeScript، وليس لغة برمجة جديدة. أضاف Bun 1.5 في 2026-12-18 التجميع المسبق وفحص الأنواع والتنسيق وميزات أخرى. توفر Bun.WebView أتمتة متصفح بلا واجهة، لكن الوثائق الرسمية تصفها حالياً بأنها تجريبية؛ ثبّت الإصدارات واعزلها عن الأنظمة الحرجة.",
    distinctionTitle: "أين نستخدم كل أداة؟",
    distinctionBody: "استخدم Browser Use عندما يحتاج وكيل الذكاء الاصطناعي إلى فهم هدف والتكيف مع موقع مباشر. استخدم Bun.WebView للأتمتة التي تتحكم بها البرامج وفحص الصفحات واللقطات والتجارب. واستخدم Playwright عند الحاجة إلى منظومة اختبار متصفحات ناضجة. الأدوات متكاملة وليست متطابقة.",
    why: "الأهمية", mechanism: "آلية العمل", developments: "التطورات الأخيرة", maturity: "النضج وحدود الأدلة",
    tradeoffs: "المفاضلات الهندسية", experiment: "تجربة مقترحة للملف المهني", sources: "المصادر الأولية",
    confidence: "موثوقية الأدلة", reviewed: "لقطة البحث", sourceCount: "مصادر أولية", openTrack: "فتح المسار البحثي", changelogLink: "سجل التغييرات الرسمي", repositoryLink: "مستودع مفتوح المصدر", bunReleaseLink: "إصدار Bun 1.5", webviewDocsLink: "وثائق Bun.WebView"
  },
  es: {
    eyebrow: "Investigación / sistemas de IA / radar tecnológico", title: "Convertir la investigación en IA en decisiones de ingeniería.",
    description: "Una biblioteca de investigación mantenida sobre sistemas, protocolos, modelos e infraestructura que están dando forma a la ingeniería moderna de IA. Cada tema conecta fuentes primarias con compromisos técnicos y un experimento reproducible.",
    scopeNote: "Los artículos de investigación están disponibles en el idioma seleccionado. Los títulos originales de las fuentes, sus editoriales, las fechas y los enlaces se conservan para facilitar la trazabilidad de las referencias.",
    overview: "Radar tecnológico", tracks: "Diez líneas de investigación", toolsTitle: "Agentes de navegador y herramientas modernas de JavaScript",
    toolsIntro: "Ambas tecnologías pueden controlar un navegador, pero resuelven problemas distintos y deben evaluarse por separado.",
    browserTitle: "Browser Use — navegación impulsada por agentes",
    browserBody: "Browser Use es un proyecto de código abierto para agentes de navegador. CLI 3.0 (2026-07-01) ofrece a los agentes de programación un entorno Python editable dentro de una sesión de navegador; el modelo puede inspeccionar páginas, escribir Python y adaptarse a cambios. Browser Harness v4 API se hizo público el 2026-07-17. Usa sesiones aisladas, listas de dominios permitidos, privilegios mínimos y aprobación humana para acciones importantes.",
    bunTitle: "Bun 1.5 y Bun.WebView — runtime y API de navegador",
    bunBody: "Bun es un runtime y conjunto de herramientas para JavaScript/TypeScript, no un nuevo lenguaje de programación. Bun 1.5 (2026-12-18) añadió compilación anticipada, comprobación de tipos, lint y formato integrados. Bun.WebView ofrece automatización de navegador sin interfaz, pero la documentación oficial la marca como experimental; fija versiones y aísla los flujos críticos.",
    distinctionTitle: "¿Dónde encaja cada herramienta?",
    distinctionBody: "Usa Browser Use cuando un agente de IA deba interpretar un objetivo y adaptarse a un sitio web real. Usa Bun.WebView para automatización controlada por scripts, inspección de páginas, capturas y experimentos. Usa Playwright para el ecosistema maduro de pruebas entre navegadores. Son opciones complementarias, no intercambiables.",
    why: "Por qué importa", mechanism: "Cómo funciona", developments: "Novedades recientes", maturity: "Madurez y límites de la evidencia",
    tradeoffs: "Compromisos de ingeniería", experiment: "Experimento propuesto para el portafolio", sources: "Fuentes primarias",
    confidence: "Confianza en la evidencia", reviewed: "Corte de investigación", sourceCount: "fuentes primarias", openTrack: "Abrir línea de investigación", changelogLink: "Registro oficial de cambios", repositoryLink: "Repositorio de código abierto", bunReleaseLink: "Lanzamiento de Bun 1.5", webviewDocsLink: "Documentación de Bun.WebView"
  },
  fr: {
    eyebrow: "Recherche / systèmes IA / radar technologique", title: "Transformer la recherche en IA en décisions d’ingénierie.",
    description: "Une bibliothèque de recherche suivie sur les systèmes, protocoles, modèles et infrastructures qui façonnent l’ingénierie moderne de l’IA. Chaque sujet relie des sources primaires aux compromis techniques et à une expérience reproductible.",
    scopeNote: "Les articles de recherche sont disponibles dans la langue sélectionnée. Les titres originaux des sources, les éditeurs, les dates et les liens sont conservés afin de garantir la traçabilité des références.",
    overview: "Radar technologique", tracks: "Dix axes de recherche", toolsTitle: "Agents de navigateur et outils JavaScript modernes",
    toolsIntro: "Les deux technologies peuvent piloter un navigateur, mais elles répondent à des besoins différents et doivent être évaluées séparément.",
    browserTitle: "Browser Use — navigation pilotée par agent",
    browserBody: "Browser Use est un projet open source d’agents de navigateur. CLI 3.0 (2026-07-01) fournit aux agents de programmation un environnement Python modifiable dans une session de navigateur ; le modèle peut inspecter la page, écrire du Python et s’adapter aux changements. L’API Browser Harness v4 est devenue publique le 2026-07-17. Utilisez des sessions isolées, des domaines autorisés, le moindre privilège et une validation humaine avant les actions importantes.",
    bunTitle: "Bun 1.5 et Bun.WebView — runtime et API navigateur",
    bunBody: "Bun est un runtime et une boîte à outils JavaScript/TypeScript, pas un nouveau langage. Bun 1.5 (2026-12-18) a ajouté la compilation anticipée, la vérification des types, le lint et le formatage intégrés. Bun.WebView fournit une automatisation de navigateur sans interface, mais sa documentation officielle la qualifie d’expérimentale ; verrouillez les versions et isolez les flux critiques.",
    distinctionTitle: "Quel outil pour quel usage ?",
    distinctionBody: "Utilisez Browser Use lorsqu’un agent IA doit interpréter un objectif et s’adapter à un site réel. Utilisez Bun.WebView pour l’automatisation par script, l’inspection, les captures et les expériences. Utilisez Playwright pour son écosystème mature de tests multi-navigateurs. Ces options sont complémentaires, pas interchangeables.",
    why: "Pourquoi c’est important", mechanism: "Fonctionnement", developments: "Évolutions récentes", maturity: "Maturité et limites des preuves",
    tradeoffs: "Compromis d’ingénierie", experiment: "Expérience proposée pour le portfolio", sources: "Sources primaires",
    confidence: "Niveau de confiance", reviewed: "État de la recherche", sourceCount: "sources primaires", openTrack: "Ouvrir le sujet", changelogLink: "Journal officiel des modifications", repositoryLink: "Dépôt open source", bunReleaseLink: "Publication de Bun 1.5", webviewDocsLink: "Documentation Bun.WebView"
  },
  pt: {
    eyebrow: "Pesquisa / sistemas de IA / radar tecnológico", title: "Transformar pesquisa em IA em decisões de engenharia.",
    description: "Uma biblioteca de pesquisa mantida sobre sistemas, protocolos, modelos e infraestrutura que moldam a engenharia moderna de IA. Cada tema conecta fontes primárias a compromissos técnicos e a uma experiência reproduzível.",
    scopeNote: "Os artigos de pesquisa estão disponíveis no idioma selecionado. Os títulos originais das fontes, os editores, as datas e os links são mantidos para que as referências continuem rastreáveis.",
    overview: "Radar tecnológico", tracks: "Dez trilhas de pesquisa", toolsTitle: "Agentes de navegador e ferramentas modernas de JavaScript",
    toolsIntro: "As duas tecnologias podem controlar um navegador, mas resolvem problemas diferentes e devem ser avaliadas separadamente.",
    browserTitle: "Browser Use — navegação conduzida por agentes",
    browserBody: "Browser Use é um projeto de código aberto para agentes de navegador. O CLI 3.0 (2026-07-01) oferece aos agentes de programação um ambiente Python editável numa sessão de navegador; o modelo pode inspecionar páginas, escrever Python e adaptar-se a mudanças. A API Browser Harness v4 tornou-se pública em 2026-07-17. Use sessões isoladas, listas de domínios permitidos, privilégio mínimo e aprovação humana para ações importantes.",
    bunTitle: "Bun 1.5 e Bun.WebView — runtime e API de navegador",
    bunBody: "Bun é um runtime e conjunto de ferramentas para JavaScript/TypeScript, não uma nova linguagem de programação. O Bun 1.5 (2026-12-18) adicionou compilação antecipada, verificação de tipos, lint e formatação integrados. O Bun.WebView oferece automação de navegador sem interface, mas a documentação oficial o classifica como experimental; fixe versões e isole fluxos críticos.",
    distinctionTitle: "Onde cada ferramenta se encaixa?",
    distinctionBody: "Use Browser Use quando um agente de IA precisar interpretar um objetivo e adaptar-se a um site real. Use Bun.WebView para automação controlada por scripts, inspeção de páginas, capturas e experimentos. Use Playwright quando precisar de um ecossistema maduro de testes entre navegadores. São opções complementares, não intercambiáveis.",
    why: "Por que importa", mechanism: "Como funciona", developments: "Desenvolvimentos recentes", maturity: "Maturidade e limites das evidências",
    tradeoffs: "Compromissos de engenharia", experiment: "Experimento proposto para o portfólio", sources: "Fontes primárias",
    confidence: "Confiança nas evidências", reviewed: "Recorte da pesquisa", sourceCount: "fontes primárias", openTrack: "Abrir trilha de pesquisa", changelogLink: "Registro oficial de alterações", repositoryLink: "Repositório de código aberto", bunReleaseLink: "Lançamento do Bun 1.5", webviewDocsLink: "Documentação do Bun.WebView"
  },
  ko: {
    eyebrow: "연구 / AI 시스템 / 기술 레이더", title: "AI 연구를 엔지니어링 의사결정으로 연결합니다.",
    description: "현대 AI 엔지니어링을 형성하는 시스템, 프로토콜, 모델 및 인프라를 다루는 지속적인 연구 라이브러리입니다. 각 주제는 1차 자료, 기술적 절충점, 재현 가능한 실험을 연결합니다.",
    scopeNote: "연구 본문은 선택한 언어로 제공됩니다. 참고 자료의 추적 가능성을 위해 원본 출처 제목, 발행처, 날짜 및 링크는 변경하지 않습니다.",
    overview: "기술 레이더", tracks: "10개 연구 트랙", toolsTitle: "브라우저 에이전트와 최신 JavaScript 도구",
    toolsIntro: "두 기술 모두 브라우저를 제어할 수 있지만 해결하는 문제는 다르므로 별도로 평가해야 합니다.",
    browserTitle: "Browser Use — 에이전트 기반 브라우저 작업",
    browserBody: "Browser Use는 오픈소스 브라우저 에이전트 프로젝트입니다. CLI 3.0(2026-07-01)은 코딩 에이전트에 편집 가능한 Python 브라우저 실행 환경을 제공하며 모델은 페이지를 검사하고 Python을 작성하고 변화에 대응할 수 있습니다. Browser Harness v4 API는 2026-07-17 공개되었습니다. 격리된 세션, 도메인 허용 목록, 최소 권한, 중요한 작업 전 사람의 승인을 사용하세요.",
    bunTitle: "Bun 1.5 및 Bun.WebView — 런타임과 브라우저 API",
    bunBody: "Bun은 JavaScript/TypeScript 런타임 및 도구 모음이지 새로운 프로그래밍 언어가 아닙니다. Bun 1.5(2026-12-18)는 AOT 컴파일, 내장 타입 검사, 린트 및 포맷 기능을 추가했습니다. Bun.WebView는 헤드리스 브라우저 자동화 API이지만 공식 문서에서 실험적 기능으로 표시됩니다. 버전을 고정하고 핵심 워크플로와 분리하세요.",
    distinctionTitle: "각 도구는 어디에 적합한가요?",
    distinctionBody: "AI 에이전트가 목표를 해석하고 실제 웹사이트 변화에 적응해야 할 때 Browser Use를 사용합니다. Bun.WebView는 스크립트 기반 자동화, 페이지 검사, 스크린샷 및 실험에 적합합니다. 성숙한 크로스 브라우저 테스트에는 Playwright를 고려하세요. 서로 보완적이며 같은 제품은 아닙니다.",
    why: "중요한 이유", mechanism: "작동 방식", developments: "최근 동향", maturity: "성숙도와 근거의 한계",
    tradeoffs: "엔지니어링 절충점", experiment: "포트폴리오 실험 제안", sources: "1차 자료",
    confidence: "근거 신뢰도", reviewed: "연구 기준일", sourceCount: "개의 1차 자료", openTrack: "연구 트랙 열기", changelogLink: "공식 변경 로그", repositoryLink: "오픈 소스 저장소", bunReleaseLink: "Bun 1.5 릴리스", webviewDocsLink: "Bun.WebView 문서"
  },
  de: {
    eyebrow: "Forschung / KI-Systeme / Technologieradar", title: "KI-Forschung in technische Entscheidungen übersetzen.",
    description: "Eine gepflegte Forschungsbibliothek zu Systemen, Protokollen, Modellen und Infrastruktur, die modernes KI-Engineering prägen. Jeder Schwerpunkt verbindet Primärquellen mit technischen Abwägungen und einem reproduzierbaren Experiment.",
    scopeNote: "Die Forschungsartikel sind in der ausgewählten Sprache verfügbar. Originaltitel der Quellen, Herausgeber, Datumsangaben und Links bleiben erhalten, damit die Referenzen nachvollziehbar sind.",
    overview: "Technologieradar", tracks: "Zehn Forschungsschwerpunkte", toolsTitle: "Browser-Agenten und moderne JavaScript-Werkzeuge",
    toolsIntro: "Beide Technologien können einen Browser steuern, lösen aber unterschiedliche Probleme und sollten getrennt bewertet werden.",
    browserTitle: "Browser Use — agentengesteuerte Browserarbeit",
    browserBody: "Browser Use ist ein Open-Source-Projekt für Browser-Agenten. CLI 3.0 (2026-07-01) stellt Coding-Agenten eine editierbare Python-Umgebung in einer Browsersitzung bereit; das Modell kann Seiten untersuchen, Python schreiben und auf Änderungen reagieren. Die Browser Harness v4 API wurde am 2026-07-17 öffentlich. Verwende isolierte Sitzungen, Domain-Allowlists, minimale Berechtigungen und menschliche Freigabe vor wichtigen Aktionen.",
    bunTitle: "Bun 1.5 und Bun.WebView — Runtime und Browser-API",
    bunBody: "Bun ist eine JavaScript/TypeScript-Runtime und ein Toolkit, keine neue Programmiersprache. Bun 1.5 (2026-12-18) ergänzte Ahead-of-Time-Kompilierung sowie integrierte Typprüfung, Linting und Formatierung. Bun.WebView bietet Headless-Browser-Automatisierung, wird in der offiziellen Dokumentation aber als experimentell markiert. Versionen fixieren und von kritischen Abläufen isolieren.",
    distinctionTitle: "Welche Technologie für welchen Zweck?",
    distinctionBody: "Nutze Browser Use, wenn ein KI-Agent ein Ziel interpretieren und sich an eine Live-Website anpassen muss. Bun.WebView eignet sich für skriptgesteuerte Automatisierung, Seiteninspektion, Screenshots und Experimente. Für ein ausgereiftes Cross-Browser-Testökosystem ist Playwright eine Option. Die Werkzeuge ergänzen sich, sind aber nicht austauschbar.",
    why: "Warum es wichtig ist", mechanism: "Funktionsweise", developments: "Aktuelle Entwicklungen", maturity: "Reifegrad und Evidenzgrenzen",
    tradeoffs: "Technische Abwägungen", experiment: "Vorgeschlagenes Portfolio-Experiment", sources: "Primärquellen",
    confidence: "Evidenzsicherheit", reviewed: "Forschungsstand", sourceCount: "Primärquellen", openTrack: "Forschungsschwerpunkt öffnen", changelogLink: "Offizielles Änderungsprotokoll", repositoryLink: "Open-Source-Repository", bunReleaseLink: "Bun 1.5 Veröffentlichung", webviewDocsLink: "Bun.WebView-Dokumentation"
  },
  hi: {
    eyebrow: "अनुसंधान / AI सिस्टम / तकनीकी रडार", title: "AI अनुसंधान को इंजीनियरिंग निर्णयों में बदलना।",
    description: "आधुनिक AI इंजीनियरिंग को आकार देने वाले सिस्टम, प्रोटोकॉल, मॉडल और इंफ्रास्ट्रक्चर पर एक अद्यतन शोध लाइब्रेरी। हर विषय प्राथमिक स्रोतों को व्यावहारिक तकनीकी विकल्पों और दोहराए जा सकने वाले प्रयोग से जोड़ता है।",
    scopeNote: "शोध लेख चुनी गई भाषा में उपलब्ध हैं। संदर्भों की जाँच योग्य स्थिति बनाए रखने के लिए मूल स्रोत शीर्षक, प्रकाशक, तिथियाँ और लिंक अपरिवर्तित रखे गए हैं।",
    overview: "टेक्नोलॉजी रडार", tracks: "दस शोध ट्रैक", toolsTitle: "ब्राउज़र एजेंट और आधुनिक JavaScript टूलिंग",
    toolsIntro: "दोनों तकनीकें ब्राउज़र नियंत्रित कर सकती हैं, लेकिन इनके उद्देश्य अलग हैं और इन्हें अलग-अलग परखना चाहिए।",
    browserTitle: "Browser Use — एजेंट द्वारा ब्राउज़र संचालन",
    browserBody: "Browser Use एक ओपन-सोर्स ब्राउज़र एजेंट प्रोजेक्ट है। CLI 3.0 (2026-07-01) कोडिंग एजेंट को ब्राउज़र सत्र में संपादन योग्य Python वातावरण देता है; मॉडल पेज देख सकता है, Python लिख सकता है और बदलावों के अनुसार काम कर सकता है। Browser Harness v4 API 2026-07-17 को सार्वजनिक हुआ। अलग सत्र, सीमित डोमेन, न्यूनतम अनुमतियाँ और महत्वपूर्ण कार्यों से पहले मानव स्वीकृति रखें।",
    bunTitle: "Bun 1.5 और Bun.WebView — रनटाइम और ब्राउज़र API",
    bunBody: "Bun JavaScript/TypeScript रनटाइम और टूलकिट है, नई प्रोग्रामिंग भाषा नहीं। Bun 1.5 (2026-12-18) में AOT compilation, built-in type checking, linting और formatting जोड़े गए। Bun.WebView headless browser automation देता है, लेकिन आधिकारिक दस्तावेज़ इसे experimental बताते हैं। संस्करण पिन करें और महत्वपूर्ण कार्यप्रवाह से अलग रखें।",
    distinctionTitle: "किस काम के लिए कौन-सा टूल?",
    distinctionBody: "जब AI एजेंट को लक्ष्य समझकर लाइव वेबसाइट के अनुसार बदलना हो, तब Browser Use चुनें। Bun.WebView स्क्रिप्ट-नियंत्रित ऑटोमेशन, पेज निरीक्षण, स्क्रीनशॉट और प्रयोग के लिए है। परिपक्व क्रॉस-ब्राउज़र परीक्षण के लिए Playwright देखें। ये एक-दूसरे के पूरक हैं, समान उत्पाद नहीं।",
    why: "यह क्यों महत्वपूर्ण है", mechanism: "यह कैसे काम करता है", developments: "हाल के बदलाव", maturity: "परिपक्वता और साक्ष्य की सीमाएँ",
    tradeoffs: "इंजीनियरिंग के समझौते", experiment: "प्रस्तावित पोर्टफोलियो प्रयोग", sources: "प्राथमिक स्रोत",
    confidence: "साक्ष्य पर भरोसा", reviewed: "शोध स्थिति", sourceCount: "प्राथमिक स्रोत", openTrack: "शोध ट्रैक खोलें", changelogLink: "आधिकारिक बदलाव सूची", repositoryLink: "ओपन-सोर्स रिपॉज़िटरी", bunReleaseLink: "Bun 1.5 रिलीज़", webviewDocsLink: "Bun.WebView दस्तावेज़"
  },
  it: {
    eyebrow: "Ricerca / sistemi AI / radar tecnologico", title: "Trasformare la ricerca sull’AI in decisioni ingegneristiche.",
    description: "Una biblioteca di ricerca aggiornata sui sistemi, protocolli, modelli e infrastrutture che stanno plasmando l’ingegneria AI moderna. Ogni tema collega fonti primarie, compromessi tecnici ed esperimenti riproducibili.",
    scopeNote: "Gli articoli di ricerca sono disponibili nella lingua selezionata. I titoli originali delle fonti, gli editori, le date e i link restano invariati per mantenere tracciabili i riferimenti.",
    overview: "Radar tecnologico", tracks: "Dieci filoni di ricerca", toolsTitle: "Agenti browser e strumenti JavaScript moderni",
    toolsIntro: "Entrambe le tecnologie possono controllare un browser, ma risolvono problemi diversi e vanno valutate separatamente.",
    browserTitle: "Browser Use — attività browser guidate da agenti",
    browserBody: "Browser Use è un progetto open source per agenti browser. CLI 3.0 (2026-07-01) offre agli agenti di programmazione un ambiente Python modificabile in una sessione browser; il modello può ispezionare le pagine, scrivere Python e adattarsi ai cambiamenti. L’API Browser Harness v4 è diventata pubblica il 2026-07-17. Usa sessioni isolate, domini consentiti, privilegi minimi e approvazione umana prima delle azioni importanti.",
    bunTitle: "Bun 1.5 e Bun.WebView — runtime e API browser",
    bunBody: "Bun è un runtime e toolkit JavaScript/TypeScript, non un nuovo linguaggio di programmazione. Bun 1.5 (2026-12-18) ha aggiunto compilazione ahead-of-time, controllo dei tipi, lint e formattazione integrati. Bun.WebView offre automazione browser headless, ma la documentazione ufficiale lo indica come sperimentale; blocca le versioni e isolalo dai flussi critici.",
    distinctionTitle: "Dove si colloca ciascuno strumento?",
    distinctionBody: "Usa Browser Use quando un agente AI deve interpretare un obiettivo e adattarsi a un sito reale. Usa Bun.WebView per automazione via script, ispezione delle pagine, screenshot ed esperimenti. Usa Playwright per un ecosistema maturo di test cross-browser. Sono strumenti complementari, non intercambiabili.",
    why: "Perché è importante", mechanism: "Come funziona", developments: "Sviluppi recenti", maturity: "Maturità e limiti delle prove",
    tradeoffs: "Compromessi ingegneristici", experiment: "Esperimento proposto per il portfolio", sources: "Fonti primarie",
    confidence: "Affidabilità delle prove", reviewed: "Stato della ricerca", sourceCount: "fonti primarie", openTrack: "Apri il filone di ricerca", changelogLink: "Registro ufficiale delle modifiche", repositoryLink: "Repository open source", bunReleaseLink: "Rilascio di Bun 1.5", webviewDocsLink: "Documentazione Bun.WebView"
  }
};

type ResearchPageLabels = {
  fieldNote: string;
  agentBrowserMeta: string;
  runtimeMeta: string;
  trackIndex: string;
  editorialNote: string;
};

const pageLabels: Record<Locale, ResearchPageLabels> = {
  en: { fieldNote: "FIELD NOTE / BROWSER AUTOMATION", agentBrowserMeta: "AGENT BROWSER / PYTHON / CDP", runtimeMeta: "JAVASCRIPT / TYPESCRIPT / RUNTIME", trackIndex: "RESEARCH INDEX", editorialNote: "This library selects ten developments from primary sources. Dates distinguish releases, announcements and documentation updates; maturity assessments are engineering judgments, not guarantees. Vendor benchmarks are not independent validation. Experiments should use synthetic or properly authorized data and account for local language, hardware, network and cost constraints. This is not a legal-compliance assessment." },
  "zh-CN": { fieldNote: "专题说明 / 浏览器自动化", agentBrowserMeta: "代理浏览器 / Python / CDP", runtimeMeta: "JavaScript / TypeScript / 运行时", trackIndex: "研究索引", editorialNote: "本研究库从一手资料中选取十项技术进展。日期区分软件发布、公告和文档更新；成熟度判断属于工程评估，并非保证。厂商基准测试不等于独立验证。实验应使用合成数据或获得适当授权的数据，并考虑本地语言、硬件、网络和成本限制。本文不是法律合规评估。" },
  ja: { fieldNote: "フィールドノート / ブラウザー自動化", agentBrowserMeta: "エージェントブラウザー / Python / CDP", runtimeMeta: "JavaScript / TypeScript / ランタイム", trackIndex: "研究インデックス", editorialNote: "この研究ライブラリは一次資料に基づき10件の動向を選定しています。日付はリリース、発表、文書更新を区別します。成熟度は工学的評価であり保証ではありません。ベンダーのベンチマークは独立検証ではありません。実験では合成データまたは適切な許諾を得たデータを使い、現地の言語、ハードウェア、ネットワーク、コストの制約を考慮してください。法令遵守評価ではありません。" },
  ar: { fieldNote: "ملاحظة ميدانية / أتمتة المتصفح", agentBrowserMeta: "متصفح الوكلاء / Python / CDP", runtimeMeta: "JavaScript / TypeScript / بيئة التشغيل", trackIndex: "فهرس الأبحاث", editorialNote: "تختار هذه المكتبة عشرة تطورات استناداً إلى مصادر أولية. تميز التواريخ بين الإصدارات والإعلانات وتحديثات الوثائق؛ وتقييمات النضج أحكام هندسية وليست ضمانات. معايير الموردين ليست تحققاً مستقلاً. ينبغي أن تستخدم التجارب بيانات اصطناعية أو مصرحاً بها، وأن تراعي اللغة والأجهزة والشبكات والتكلفة محلياً. هذا ليس تقييماً للامتثال القانوني." },
  es: { fieldNote: "NOTA DE CAMPO / AUTOMATIZACIÓN DEL NAVEGADOR", agentBrowserMeta: "NAVEGADOR DE AGENTES / PYTHON / CDP", runtimeMeta: "JAVASCRIPT / TYPESCRIPT / RUNTIME", trackIndex: "ÍNDICE DE INVESTIGACIÓN", editorialNote: "Esta biblioteca selecciona diez avances a partir de fuentes primarias. Las fechas distinguen lanzamientos, anuncios y actualizaciones de documentación; las evaluaciones de madurez son criterios de ingeniería, no garantías. Las métricas de proveedores no constituyen una validación independiente. Los experimentos deben usar datos sintéticos o debidamente autorizados y considerar las limitaciones locales de idioma, hardware, red y coste. Esto no es una evaluación de cumplimiento legal." },
  fr: { fieldNote: "NOTE DE TERRAIN / AUTOMATISATION DU NAVIGATEUR", agentBrowserMeta: "NAVIGATEUR D’AGENTS / PYTHON / CDP", runtimeMeta: "JAVASCRIPT / TYPESCRIPT / RUNTIME", trackIndex: "INDEX DE RECHERCHE", editorialNote: "Cette bibliothèque sélectionne dix évolutions à partir de sources primaires. Les dates distinguent les publications, annonces et mises à jour documentaires ; les évaluations de maturité sont des jugements d’ingénierie, pas des garanties. Les benchmarks des fournisseurs ne constituent pas une validation indépendante. Les expériences doivent utiliser des données synthétiques ou dûment autorisées et tenir compte des contraintes locales de langue, matériel, réseau et coût. Ceci n’est pas une évaluation de conformité juridique." },
  pt: { fieldNote: "NOTA DE CAMPO / AUTOMAÇÃO DO NAVEGADOR", agentBrowserMeta: "NAVEGADOR DE AGENTES / PYTHON / CDP", runtimeMeta: "JAVASCRIPT / TYPESCRIPT / RUNTIME", trackIndex: "ÍNDICE DE PESQUISA", editorialNote: "Esta biblioteca seleciona dez avanços com base em fontes primárias. As datas distinguem lançamentos, anúncios e atualizações de documentação; as avaliações de maturidade são juízos de engenharia, não garantias. Métricas de fornecedores não são validação independente. As experiências devem usar dados sintéticos ou devidamente autorizados e considerar as limitações locais de idioma, hardware, rede e custo. Isto não é uma avaliação de conformidade legal." },
  ko: { fieldNote: "현장 노트 / 브라우저 자동화", agentBrowserMeta: "에이전트 브라우저 / Python / CDP", runtimeMeta: "JavaScript / TypeScript / 런타임", trackIndex: "연구 색인", editorialNote: "이 연구 라이브러리는 1차 자료를 바탕으로 열 가지 기술 동향을 선정합니다. 날짜는 출시, 발표 및 문서 업데이트를 구분합니다. 성숙도 평가는 보장이 아닌 엔지니어링 판단입니다. 공급업체 벤치마크는 독립적인 검증이 아닙니다. 실험에는 합성 데이터 또는 적절한 승인을 받은 데이터를 사용하고 현지 언어, 하드웨어, 네트워크 및 비용 제약을 고려해야 합니다. 이는 법률 준수 평가가 아닙니다." },
  de: { fieldNote: "FELDNOTIZ / BROWSER-AUTOMATISIERUNG", agentBrowserMeta: "AGENTEN-BROWSER / PYTHON / CDP", runtimeMeta: "JAVASCRIPT / TYPESCRIPT / RUNTIME", trackIndex: "RECHERCHEINDEX", editorialNote: "Diese Bibliothek wählt zehn Entwicklungen anhand von Primärquellen aus. Die Datumsangaben unterscheiden Veröffentlichungen, Ankündigungen und Dokumentationsupdates; Reifegradbewertungen sind technische Einschätzungen, keine Garantien. Anbieter-Benchmarks sind keine unabhängige Validierung. Experimente sollten synthetische oder ordnungsgemäß freigegebene Daten verwenden und lokale Sprach-, Hardware-, Netzwerk- und Kostenbeschränkungen berücksichtigen. Dies ist keine rechtliche Compliance-Prüfung." },
  hi: { fieldNote: "फील्ड नोट / ब्राउज़र ऑटोमेशन", agentBrowserMeta: "एजेंट ब्राउज़र / Python / CDP", runtimeMeta: "JavaScript / TypeScript / रनटाइम", trackIndex: "अनुसंधान सूची", editorialNote: "यह शोध पुस्तकालय प्राथमिक स्रोतों के आधार पर दस तकनीकी विकास चुनता है। तिथियाँ रिलीज़, घोषणाओं और दस्तावेज़ अपडेट में अंतर बताती हैं; परिपक्वता संबंधी आकलन इंजीनियरिंग निर्णय हैं, गारंटी नहीं। विक्रेता के बेंचमार्क स्वतंत्र सत्यापन नहीं हैं। प्रयोगों में सिंथेटिक या उचित अनुमति वाले डेटा का उपयोग करें और स्थानीय भाषा, हार्डवेयर, नेटवर्क तथा लागत की सीमाओं को ध्यान में रखें। यह कानूनी अनुपालन मूल्यांकन नहीं है।" },
  it: { fieldNote: "NOTA DI CAMPO / AUTOMAZIONE DEL BROWSER", agentBrowserMeta: "BROWSER AGENTI / PYTHON / CDP", runtimeMeta: "JAVASCRIPT / TYPESCRIPT / RUNTIME", trackIndex: "INDICE DELLA RICERCA", editorialNote: "Questa biblioteca seleziona dieci sviluppi sulla base di fonti primarie. Le date distinguono rilasci, annunci e aggiornamenti della documentazione; le valutazioni di maturità sono giudizi ingegneristici, non garanzie. I benchmark dei fornitori non costituiscono una verifica indipendente. Gli esperimenti devono usare dati sintetici o debitamente autorizzati e considerare i vincoli locali di lingua, hardware, rete e costi. Questa non è una valutazione di conformità legale." }
};

const labels = copy;
const defaultCopy = copy.en;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const ui = labels[locale] ?? defaultCopy;
  return {
    title: `${ui.overview} | Wanyoike Mark Edwards`,
    description: ui.description,
    alternates: { canonical: `/${locale}/research` },
  };
}

export default async function ResearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const ui = { ...labels[locale], ...pageLabels[locale] };
  const localizedTopics = locale === "en"
    ? researchTopics
    : researchTopics.map((topic) => {
        const translated = researchTranslations[locale].topics[topic.id];
        if (!translated) throw new Error(`Missing ${locale} research translation for ${topic.id}`);
        return {
          ...topic,
          ...translated,
          sources: topic.sources.map((source, index) => ({
            ...source,
            ...translated.sources[index],
          })),
        };
      });

  return (
    <PortfolioInteriorLayout locale={locale} eyebrow={ui.eyebrow} title={ui.title} description={ui.description}>
      <section className="mb-12 border-y border-line py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-subtle">{ui.reviewed}: {researchAsOf}</p>
          <p className="text-xs text-muted">{ui.tracks} · {ui.trackIndex}</p>
        </div>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-muted">{ui.scopeNote}</p>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-subtle">{ui.overview}</p>
            <h2 className="mt-2 text-2xl font-semibold">{ui.tracks}</h2>
          </div>
          <span className="text-xs text-subtle">01—10 / {ui.trackIndex}</span>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {localizedTopics.map((topic, index) => (
            <a key={topic.id} href={`#${topic.id}`} className="group rounded-md border border-line bg-elev p-5 transition-colors hover:border-line-strong hover:bg-elev-2">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")} / 10</span>
                <span className="text-[10px] uppercase tracking-[.14em] text-subtle">{topic.sources.length} {ui.sourceCount}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug group-hover:text-[var(--teal)]">{topic.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{topic.why_it_matters.slice(0, 230)}…</p>
              <span className="mt-5 inline-flex text-xs font-semibold text-[var(--teal)]">{ui.openTrack} ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-16 border-y border-line py-10">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-subtle">{ui.fieldNote}</p>
        <h2 className="mt-3 text-2xl font-semibold">{ui.toolsTitle}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted">{ui.toolsIntro}</p>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <article className="rounded-md border border-line bg-elev p-6">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-subtle">{ui.agentBrowserMeta}</p>
            <h3 className="mt-3 text-xl font-semibold">{ui.browserTitle}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{ui.browserBody}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <a className="text-[var(--teal)] underline underline-offset-4" href="https://browser-use.com/changelog" target="_blank" rel="noreferrer">{ui.changelogLink}</a>
              <a className="text-[var(--teal)] underline underline-offset-4" href="https://github.com/browser-use/browser-use" target="_blank" rel="noreferrer">{ui.repositoryLink}</a>
            </div>
          </article>
          <article className="rounded-md border border-line bg-elev p-6">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-subtle">{ui.runtimeMeta}</p>
            <h3 className="mt-3 text-xl font-semibold">{ui.bunTitle}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{ui.bunBody}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <a className="text-[var(--teal)] underline underline-offset-4" href="https://bun.sh/blog/release-notes/bun-v1.5.0" target="_blank" rel="noreferrer">{ui.bunReleaseLink}</a>
              <a className="text-[var(--teal)] underline underline-offset-4" href="https://bun.sh/docs/runtime/webview" target="_blank" rel="noreferrer">{ui.webviewDocsLink}</a>
            </div>
          </article>
        </div>
        <div className="mt-5 rounded-md border border-line p-6">
          <h3 className="font-semibold">{ui.distinctionTitle}</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{ui.distinctionBody}</p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">{ui.tracks}</h2>
        <div className="mt-7 space-y-4">
          {localizedTopics.map((topic, index) => (
            <details id={topic.id} key={topic.id} className="group scroll-mt-24 rounded-md border border-line bg-elev">
              <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:hidden sm:p-7">
                <span className="mt-1 font-mono text-sm text-subtle">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold leading-snug">{topic.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted">{topic.why_it_matters.slice(0, 260)}…</span>
                </span>
                <span className="text-xl text-subtle transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="space-y-8 border-t border-line px-5 py-7 sm:px-7">
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.why}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{topic.why_it_matters}</p>
                </section>
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.mechanism}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{topic.definition_and_mechanism}</p>
                </section>
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.developments}</h3>
                  <ul className="mt-3 space-y-3">
                    {topic.recent_developments.map((item, itemIndex) => <li key={itemIndex} className="border-l-2 border-[var(--teal)] pl-4 text-sm leading-7 text-muted">{item}</li>)}
                  </ul>
                </section>
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.maturity}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{topic.maturity}</p>
                </section>
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.tradeoffs}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-muted">
                    {topic.tradeoffs.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
                  </ul>
                </section>
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.experiment}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{topic.portfolio_experiment}</p>
                </section>
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.sources}</h3>
                  <ol className="mt-3 grid gap-3 md:grid-cols-2">
                    {topic.sources.map((source, sourceIndex) => (
                      <li key={source.url} className="rounded border border-line p-4">
                        <a className="text-sm font-semibold leading-6 text-[var(--teal)] underline-offset-4 hover:underline" href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>
                        <p className="mt-2 text-xs leading-5 text-muted">{source.publisher} · {source.date}</p>
                        <p className="mt-2 text-xs leading-5 text-subtle">{source.supports}</p>
                      </li>
                    ))}
                  </ol>
                </section>
                <section className="border-t border-line pt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[.17em] text-subtle">{ui.confidence}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{topic.confidence}</p>
                </section>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-8">
        <h2 className="text-xl font-semibold">{ui.confidence}</h2>
        <p className="mt-3 max-w-4xl text-sm leading-7 text-muted">{ui.editorialNote}</p>
      </section>
    </PortfolioInteriorLayout>
  );
}

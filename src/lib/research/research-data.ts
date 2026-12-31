export type ResearchSource = {
  title: string;
  url: string;
  date: string;
  publisher: string;
  source_type: string;
  supports: string;
};

export type ResearchTopic = {
  id: string;
  title: string;
  why_it_matters: string;
  definition_and_mechanism: string;
  recent_developments: string[];
  maturity: string;
  tradeoffs: string[];
  portfolio_experiment: string;
  sources: ResearchSource[];
  confidence: string;
};

export const researchAsOf = "2026-12-31";
export const researchEditorialNote = "Exactly ten selected developments, organized as a technical research library rather than a popularity ranking. Sources are primary project releases, specifications, model documentation, original research or institutional guidance. Dates explicitly distinguish package publication, announcement, model release and documentation update; undated pages are labeled rather than assigned guessed dates. No item is claimed to be the latest. A release or GA label is not a guarantee of reliability, interoperability, regional availability or contractual support. Maturity statements are engineering assessments; historical launch/preview labels and point-in-time SDK reports are not automatically December 2026 availability claims. Vendor benchmark results are not independent validation. Portfolio experiments are proposed, use synthetic or appropriately licensed/consented data, and must measure Kiswahili/English quality, local hardware/network constraints and cost rather than assume Kenyan adoption. Bun/TypeScript is included under orchestration instead of displacing a stronger AI topic. Older foundational sources are explicitly identified; none is presented as a 2025–2026 release. This brief is not a legal-compliance assessment.";

export const researchTopics = [
  {
    "id": "track-1",
    "title": "Durable agent orchestration, with Bun/TypeScript at the application boundary",
    "why_it_matters": "Long-running agents need explicit state, resumability, tool control, human approval, observability, and failure handling. LangGraph describes itself as a lower-level runtime for highly custom, production-oriented, long-running agents, while OpenAI describes agent development as requiring orchestration logic and visibility (LangGraph announcement, OpenAI). Bun can serve as a TypeScript application boundary, but these sources do not establish that Bun executes LangGraph’s Python runtime or that either stack has particular Kenyan adoption.",
    "definition_and_mechanism": "Durable orchestration models an agent as a stateful workflow: nodes perform model or deterministic work, edges select the next step, and persisted state enables interruption and resumption. LangGraph’s 1.0 announcement describes durable state, built-in persistence, and human-in-the-loop controls; its release record documents package tag 1.0.0 (release, announcement). A practical architecture is a Bun/TypeScript gateway for HTTP, authentication, validation, streaming, and job admission, paired with a Python service running LangGraph. Alternatively, implement an independent TypeScript state machine in Bun; that is not LangGraph. OpenAI presents a contrasting managed approach through the Responses API, built-in tools, Agents SDK orchestration, and observability (OpenAI). Bun is a JavaScript/TypeScript runtime and toolkit, not a programming language. Its runtime uses JavaScriptCore, while its runtime and transpiler are written in Rust. Bun 1.5 (2026-12-18) adds ahead-of-time compilation and built-in checking, linting and formatting. Browser automation is a separate layer: Browser Use is an agent-oriented browser framework/CLI that lets a model work through a persistent Python browser harness over Chrome DevTools Protocol; Bun.WebView is Bun's own headless browser API and is explicitly marked experimental in its documentation.",
    "recent_developments": [
      "2025-03-11 — OpenAI announced the Responses API, built-in web/file/computer-use tools, an Agents SDK, and observability for agent workflows; computer use was identified as a research preview (OpenAI).",
      "2025-10-17 — The LangGraph GitHub release record documents publication of package tag 1.0.0 and mentions LangGraph and langgraph-prebuilt v1.0 (release).",
      "2025-10-22 — LangChain published an announcement describing LangGraph 1.0 as a stable major release with durable state, persistence, and human-in-the-loop patterns; this is distinct from the package publication date (announcement).",
      "2026-12-18 — Bun 1.5 added ahead-of-time compilation for JavaScript and TypeScript, a built-in type checker, linter and formatter, plus HTTP/2 support in Bun.serve(). Bun is a JavaScript/TypeScript runtime and toolkit, not a programming language; its runtime and transpiler are written in Rust. These are runtime/toolchain capabilities, not agent orchestration features."
    ],
    "maturity": "Mixed and date-qualified. LangGraph has a recorded 1.0.0 package publication on 2025-10-17, followed by a 2025-10-22 project announcement; Bun has a recorded v1.3.5 release on 2025-12-17. The evidence supports technical availability, not operational maturity for a particular workload, provider, language mix, or Kenyan deployment. OpenAI’s computer-use material is explicitly a research preview and should not be treated as a generally production-ready dependency.",
    "tradeoffs": [
      "A Python LangGraph service adds a language boundary, deployment surface, serialization contracts, and cross-service failure modes.",
      "Bun/TypeScript may simplify product integration, but the cited evidence establishes no comparative latency, memory, or reliability advantage over Node.js.",
      "Durability and human approval improve recoverability and control but require persistence design, idempotent tools, state migrations, and monitoring.",
      "Managed provider tools may reduce orchestration effort while increasing provider coupling, network dependence, usage cost, and data-governance requirements."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build a reproducible two-variant prototype for a synthetic Kiswahili/English customer-support workflow. Variant A uses a Bun/TypeScript API gateway and Python LangGraph service with persisted checkpoints. Variant B uses an independently implemented Bun/TypeScript state machine with identical tools and model calls. Compare both with a single non-durable request/response baseline. Hold prompts, synthetic cases, tool schemas, model settings, database, and failure-injection schedule constant. Measure task completion, schema-valid tool-call rate, p50/p95 latency, token and infrastructure cost, checkpoint recovery after process termination, duplicate side effects under retry, approval pause/resume success, and Kiswahili-versus-English error deltas. Test low-bandwidth networking, intermittent connectivity, constrained CPU/memory, and payload sizes; do not generalize synthetic results to Kenyan production conditions. Publish source, lockfiles, Bun/Python versions, container definitions, schema, dataset generator, prompts, model identifiers, configuration, raw traces, failure scripts, and analysis notebook. Acceptance criteria: at least 95% of injected interruptions recover without lost workflow state or duplicate non-idempotent effects; at least 98% schema-valid tool calls; and durable p95 latency no more than 2x the non-durable baseline under the same profile. Any unmet threshold, unreproducible result, or unresolved cross-language state incompatibility is a failure. No result is asserted here.",
    "sources": [
      {
        "title": "1.0.0",
        "url": "https://github.com/langchain-ai/langgraph/releases/tag/1.0.0",
        "date": "Package release publication: 2025-10-17T20:23:59Z",
        "publisher": "GitHub; langchain-ai/langgraph",
        "source_type": "GitHub release record",
        "supports": "Records the LangGraph 1.0.0 tag and publication timestamp; notes mention langgraph and langgraph-prebuilt v1.0 and cursory Python 3.14 support."
      },
      {
        "title": "LangChain and LangGraph Agent Frameworks Reach v1.0 Milestones",
        "url": "https://www.langchain.com/blog/langchain-langgraph-1dot0",
        "date": "Announcement/publication: 2025-10-22",
        "publisher": "LangChain",
        "source_type": "Project announcement",
        "supports": "Describes LangGraph as a lower-level runtime for custom, production-oriented, long-running agents and describes durable state, persistence, and human-in-the-loop patterns."
      },
      {
        "title": "New tools for building agents",
        "url": "https://openai.com/index/new-tools-for-building-agents/",
        "date": "Announcement/publication: 2025-03-11",
        "publisher": "OpenAI",
        "source_type": "Vendor announcement",
        "supports": "Describes the Responses API, built-in tools, Agents SDK orchestration, observability, and computer use as a research preview."
      },
      {
        "title": "Bun 1.5 release notes",
        "url": "https://bun.sh/blog/release-notes/bun-v1.5.0",
        "date": "Published 2026-12-18",
        "publisher": "Bun",
        "source_type": "Official runtime release notes",
        "supports": "Documents Bun 1.5 features including AOT compilation, built-in type checking, linting and formatting, and runtime changes."
      },
      {
        "title": "Bun WebView documentation",
        "url": "https://bun.sh/docs/runtime/webview",
        "date": "Current documentation checked 2026-12-31; page does not state a publication date",
        "publisher": "Bun",
        "source_type": "Official API documentation",
        "supports": "Describes Bun.WebView headless browser automation, CDP backend support and its experimental status."
      }
    ],
    "confidence": "High for the dated release records and capabilities explicitly stated by the project and vendor texts. Limited for comparative performance, reliability, cost, security, Python/TypeScript interoperability, and Kenyan relevance. The proposed experiment is an assessment plan, not reported evidence. LangGraph is treated as a Python runtime; Bun is proposed only as a boundary unless an independent TypeScript state machine is implemented."
  },
  {
    "id": "track-2",
    "title": "MCP: versioned model-to-tool interoperability",
    "why_it_matters": "The Model Context Protocol (MCP) defines a versioned interface for connecting model clients with tools, resources, prompts, and related server capabilities. Its documented value is interoperability: integrations can target a protocol revision rather than a proprietary client-specific interface. The cited sources establish stable protocol revisions, but provide no evidence of adoption, production prevalence, or Kenyan deployment.",
    "definition_and_mechanism": "The 2026-07-28 revision makes MCP stateless: requests carry protocol-version and capability metadata; servers implement server/discover; results include resultType; and Streamable HTTP has defined request metadata, cancellation, retry, and HTTP-error behavior (2026-07-28 changelog). Cross-call state uses explicit server-minted handles, while interrupted Streamable HTTP requests require a new request. The revision moves tasks from the core protocol into an official extension. This must remain distinct from SDK availability: TypeScript SDK 2.6.0 labels Events, Tasks, and Skills experimental (SDK 2.6.0).",
    "recent_developments": [
      "2025-11-25 — The repository release page identifies this MCP specification revision as stable (release).",
      "2026-07-28 — The repository release page identifies this MCP specification revision as stable (release).",
      "2026-07-28 — The changelog documents stateless operation, server/discover, multi-round-trip requests, cacheability fields, transport changes, an official Tasks extension, and deprecations including Roots, Sampling, Logging, and HTTP+SSE (changelog).",
      "2026-12-17 — TypeScript SDK 2.6.0 added Events, Tasks, and Skills as experimental features; this is an SDK release date, not a protocol-stability date (SDK release)."
    ],
    "maturity": "The protocol specification is production-oriented insofar as the supplied repository pages designate 2025-11-25 and 2026-07-28 stable. Implementation maturity remains version- and feature-specific. SDK 2.6.0 explicitly labels Events, Tasks, and Skills experimental. Production evaluation should therefore pin the protocol revision, SDK version, transport, and supported feature set; a stable protocol revision does not make experimental SDK features reliable or stable.",
    "tradeoffs": [
      "Versioning and capability discovery can reduce bespoke adapter work, but revisions require compatibility testing and migration policy.",
      "Stateless Streamable HTTP can simplify horizontal scaling, but state must use explicit handles and interrupted requests may require fresh retries.",
      "Deterministic listings, metadata, and cacheability can improve negotiation and efficiency, but add implementation and conformance complexity."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build two minimal MCP servers exposing identical synthetic Kiswahili/English terminology and retrieval workloads: one pinned to 2025-11-25 and one to 2026-07-28. Use identical schemas, fixtures, client model, prompts, network emulator, and hardware budget. Baseline against direct function calls and the 2025-11-25 server. Measure protocol success, p50/p95 latency, bytes, CPU, memory, retry rate after interruption, schema-validation failures, tool-selection accuracy, and Kiswahili-versus-English task accuracy on a fixed version-controlled dataset. Exercise discovery, capability mismatch, deterministic listing, cache TTL, explicit state handles, Streamable HTTP disconnect/retry, and path sanitization. Exclude SDK 2.6.0 Events, Tasks, and Skills from the stable comparison; test them only in a separately documented experimental branch. Reproducibility requires containers, lockfiles, transcripts, seeded dataset generator, network configuration, scripts, raw metrics, and a compatibility matrix. Proposed acceptance criteria: no protocol violations in declared core scenarios; no more than 5% higher p95 latency or 10% higher byte overhead than the 2025-11-25 baseline; and task accuracy within 2 percentage points by language. Failure includes unrecoverable incompatibility, a security-relevant path-handling failure, or threshold regression. These are proposed criteria, not observed results.",
    "sources": [
      {
        "title": "2025-11-25",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2025-11-25",
        "date": "Published 2025-11-25T21:17:42Z; release date",
        "publisher": "Model Context Protocol GitHub repository",
        "source_type": "GitHub release page",
        "supports": "Identifies 2025-11-25 as a stable MCP specification revision."
      },
      {
        "title": "2026-07-28",
        "url": "https://github.com/modelcontextprotocol/modelcontextprotocol/releases/tag/2026-07-28",
        "date": "Published 2026-07-28T16:47:49Z; release date",
        "publisher": "Model Context Protocol GitHub repository",
        "source_type": "GitHub release page",
        "supports": "Identifies 2026-07-28 as a stable MCP specification revision."
      },
      {
        "title": "Key Changes - Model Context Protocol",
        "url": "https://modelcontextprotocol.io/specification/2026-07-28/changelog",
        "date": "Undated in cited evidence; documentation page, not a release date",
        "publisher": "Model Context Protocol",
        "source_type": "Specification changelog",
        "supports": "Documents the 2026-07-28 protocol changes, deprecations, Tasks extension, discovery, metadata, caching, transport behavior, retries, and path-sanitization requirement."
      },
      {
        "title": "2.6.0",
        "url": "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0",
        "date": "Published 2026-12-17T19:00:23Z; SDK release date, not protocol release date",
        "publisher": "Model Context Protocol TypeScript SDK GitHub repository",
        "source_type": "GitHub SDK release page",
        "supports": "Labels Events, Tasks, and Skills as experimental SDK additions."
      }
    ],
    "confidence": "High for the dated release and SDK labels and for changes explicitly stated in the changelog. Applicability remains limited: no supplied conformance results, security audit, adoption data, implementation comparison, performance measurements, or Kenyan deployment evidence; the experiment is a recommendation."
  },
  {
    "id": "track-3",
    "title": "A2A: agent-to-agent discovery, delegation and task lifecycles",
    "why_it_matters": "A2A is an open protocol intended to let agents built by different vendors or frameworks communicate, exchange information, coordinate actions, and collaborate across enterprise platforms Google, 2025. For portfolio architecture, it offers a delegation boundary: a requesting agent can use a specialised peer without absorbing that peer’s tools, data, or internal workflow. The launch announcement reported support and contributions from more than 50 technology partners, but that claim is not evidence of independent adoption or operational reliability. Kenyan applicability remains a proposed test question; a Kiswahili/English workflow could measure whether interoperability is useful under defined bandwidth, latency, and compute constraints.",
    "definition_and_mechanism": "A2A uses HTTP, SSE, and JSON-RPC, and its launch design description covers enterprise authentication and authorization, long-running tasks, real-time feedback, notifications, state updates, and multiple modalities Google, 2025. A client agent formulates and communicates a task; a remote agent acts on it and returns information or an action result. The protocol therefore addresses capability discovery, delegation, task and state management, user-experience negotiation, and message or artifact delivery. The remote agent can retain its own context and may request clarification, distinguishing the described interaction from a simple deterministic tool call. v1.0 added task listing with filtering and pagination, modernized OAuth 2.0 flows including device code and PKCE, gRPC multi-tenancy scope support, backwards-compatibility provisions for SDKs, and a refactoring separating application-protocol definitions from transport mappings A2A, 2026.",
    "recent_developments": [
      "2025-04-09 — Original public launch: Google described A2A as an open protocol for agent communication, secure information exchange, coordination, long-running tasks, and capability discovery. Its statement that a production-ready version would follow later in 2025 was forward-looking, not delivery evidence Google, 2025.",
      "2026-03-12 — v1.0 was published with documented breaking changes, task listing, OAuth 2.0 updates, gRPC multi-tenancy support, SDK compatibility provisions, and protocol/transport refactoring A2A, 2026.",
      "2026-05-26 change date; 2026-05-28 publication — v1.0.1 recorded fixes for the preferred HTTP media type, transcoding-related errors, and TaskStatus values A2A, 2026.",
      "2026-06-18 — Google reported Python and Go SDKs as 1.0 GA, Java as Beta, .NET as Preview, and JavaScript/TypeScript on stable v0.3 with 1.0 work in progress. This is point-in-time information, not evidence of status on 2026-12-31 Google, 2026."
    ],
    "maturity": "The specification is production-oriented but revision-sensitive: v1.0 and v1.0.1 were published by May 28, 2026, with breaking changes and follow-up fixes. The June 18 report described mixed SDK maturity: Python and Go at 1.0 GA, Java Beta, .NET Preview, and JavaScript/TypeScript stable at v0.3. The cited sources do not establish independent conformance, operational reliability, security effectiveness, broad adoption, or status at the cutoff. Use controlled production evaluation rather than treat v1.0 as reliability proof.",
    "tradeoffs": [
      "Modular delegation may reduce bespoke integration, but breaking specification changes create compatibility and migration work.",
      "Long-running tasks, notifications, and state updates support realistic workflows, but increase lifecycle, retry, cancellation, timeout, and observability complexity.",
      "A black-box boundary can protect specialised data and logic, but makes end-to-end debugging, provenance, and accountability for agent errors harder."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build a two-agent testbed in which a client delegates Kiswahili/English public-service queries to a retrieval-and-answer agent. Compare A2A with a single-agent baseline using identical prompts, documents, models, and hardware. Measure rubric-based task success, language fidelity, clarification rate, end-to-end latency, time to first update, terminal-state and cancellation correctness, retries, bytes transferred, CPU/RAM, and an energy or cost proxy under three measured bandwidth/latency profiles. Include short and long tasks, malformed requests, duplicate delivery, remote failure, and authentication rejection. Reproducibility requires a pinned source commit, lockfiles, protocol messages, agent cards/configuration, synthetic bilingual dataset, workload generator, network profiles, containers, raw traces, evaluator rubric, and analysis notebook. Pre-register acceptance as: baseline success not reduced beyond a stated tolerance; at least 99% correct terminal-state handling in fault-injection runs; and resource/latency overhead acceptable to the project budget. Any unmet criterion or irreproducible result is failure. This is a recommendation, not evidence of Kenyan adoption.",
    "sources": [
      {
        "title": "Announcing the Agent2Agent Protocol (A2A) - Google Developers Blog",
        "url": "https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/",
        "date": "Publication date: 2025-04-09; original launch",
        "publisher": "Google Developers Blog",
        "source_type": "Vendor announcement",
        "supports": "Purpose, architecture, standards, security-design claims, task support, modalities, client/remote-agent interaction, and reported partner contributions."
      },
      {
        "title": "v1.0.0",
        "url": "https://github.com/a2aproject/A2A/releases/tag/v1.0.0",
        "date": "Release publication: 2026-03-12",
        "publisher": "A2A Project",
        "source_type": "GitHub release",
        "supports": "Breaking changes, task listing, OAuth 2.0 changes, gRPC multi-tenancy, SDK compatibility, and protocol refactoring."
      },
      {
        "title": "v1.0.1",
        "url": "https://github.com/a2aproject/A2A/releases/tag/v1.0.1",
        "date": "Version change date: 2026-05-26; publication timestamp: 2026-05-28",
        "publisher": "A2A Project",
        "source_type": "GitHub release",
        "supports": "HTTP media-type, transcoding-related, and TaskStatus fixes."
      },
      {
        "title": "How A2A is Building a World of Collaborative Agents - Google Developers Blog",
        "url": "https://developers.googleblog.com/how-a2a-is-building-a-world-of-collaborative-agents/",
        "date": "Publication date: 2026-06-18",
        "publisher": "Google Developers Blog",
        "source_type": "Vendor blog / status report",
        "supports": "Architectural rationale, FoldRun example, sector examples, and dated SDK status."
      }
    ],
    "confidence": "Moderate for protocol history and release contents because dated first-party sources directly support them. Lower for interoperability across independent implementations, security effectiveness, performance, adoption, post-2026-06-18 SDK status, and Kenyan applicability; the sources are vendor/project materials without independent benchmarks. The proposed lab is an engineering plan, not an experimental result."
  },
  {
    "id": "track-4",
    "title": "Reasoning models and controlled inference-time scaling",
    "why_it_matters": "Inference-time scaling makes computational effort a controllable engineering variable: systems can use less effort for routine requests and more for difficult reasoning, coding, planning, or multilingual interaction. It may improve quality, but does not establish reliable reasoning, faithful explanations, or production readiness. For Kenyan applications, a useful question is whether added compute improves synthetic Kiswahili/English task success under measured latency, bandwidth, and cost constraints; this entry makes no claim of local adoption.",
    "definition_and_mechanism": "Controlled inference-time scaling allocates additional computation after a prompt is received. Serial scaling uses more sequential thinking tokens; parallel scaling samples candidate trajectories and selects one by voting or a scorer; action scaling permits iterative tool or environment interactions. Anthropic describes Claude 3.7 Sonnet as one model with standard and extended-thinking modes and an API-configurable thinking budget, while separately describing parallel samples and scoring approaches. Google describes Gemini 2.5 Deep Think as using parallel thinking, extended inference time, revision, and combination of candidate ideas. OpenAI’s 2026 Realtime2 release describes selectable reasoning effort in realtime audio; this demonstrates controllable effort in voice interaction, not a new general text-reasoning family. Visible reasoning is not a dependable audit log: Anthropic states that displayed thought may be unfaithful to causal model processes and that decisions often rely on factors not explicitly discussed. (Anthropic)",
    "recent_developments": [
      "2025-02-24 — Anthropic announced Claude 3.7 Sonnet with standard or extended thinking and an API thinking budget up to its output limit. (Anthropic)",
      "2025-02-24 — Anthropic reported serial scaling with thinking tokens and experimental parallel scaling using independent samples, consensus, or a scoring model; its cited GPQA result used equivalent compute of 256 samples. (Anthropic)",
      "2025-08-01 — Google stated that Gemini 2.5 Deep Think was rolling out to Google AI Ultra subscribers, with a separate full version shared with select mathematicians and academics; the post described parallel thinking and extended inference time. (Google)",
      "2026-05-07 — OpenAI announced GPT-Realtime-2 with adjustable reasoning-effort levels for live voice interactions, alongside realtime translation and transcription models. (OpenAI)"
    ],
    "maturity": "Experimental-to-early production capability, dependent on model, interface, access tier, and date. The evidence documents vendor releases and claims, not a universal maturity level or guaranteed availability. Claude 3.7 Sonnet and Gemini 2.5 Deep Think announcements are historical availability statements. Realtime2 is a dated voice release, not evidence of a general text-model category.",
    "tradeoffs": [
      "Added serial or parallel computation can improve quality, but gains are task-dependent and may diminish.",
      "Thinking tokens, samples, tool turns, and scoring increase latency, compute cost, orchestration complexity, and output variability.",
      "Parallel selection requires a reliable vote or scorer; a scorer can reproduce shared model errors rather than identify truth."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build a reproducible harness for synthetic customer-support and information-retrieval tasks in Kiswahili, English, and code-switched Kiswahili/English. Version the generator; manually review a held-out set for semantic equivalence, ambiguity, safety, and language balance; use no personal data. Compare a fixed low-effort baseline with serial budgets and parallel sampling using majority vote or an independent rubric scorer. Hold model, prompt, temperature, tools, context, and splits fixed; randomize task order and run multiple supported seeds. Measure rubric-scored success, factuality against cited evidence, refusal/error rate, code-switch robustness, first-token and end-to-end latency, token/audio cost, bandwidth, and language/task failure modes. Store the seed, scripts, immutable task hashes, prompts, model/interface identifiers, configuration, runner, raw outputs, scorer version, aggregate tables, and hardware/network measurements. Adopt scaling only if pre-registered held-out success improves at least 10% relative to baseline while median latency and measured cost each remain at or below 2x baseline, with no material increase in unsafe or unsupported answers; otherwise retain the baseline. Do not expose hidden chain-of-thought; assess final answers and verifiable traces.",
    "sources": [
      {
        "title": "Claude 3.7 Sonnet and Claude Code — Anthropic",
        "url": "https://www.anthropic.com/news/claude-3-7-sonnet",
        "date": "Published 2025-02-24",
        "publisher": "Anthropic",
        "source_type": "Company release and technical announcement",
        "supports": "Claude 3.7 Sonnet’s standard and extended-thinking modes, configurable thinking budget, and release availability."
      },
      {
        "title": "Claude’s extended thinking — Anthropic",
        "url": "https://www.anthropic.com/news/visible-extended-thinking",
        "date": "Published 2025-02-24",
        "publisher": "Anthropic",
        "source_type": "Technical research and product explanation",
        "supports": "Serial, parallel, and action scaling; cited GPQA result; limitations of visible thought and faithfulness."
      },
      {
        "title": "Gemini 2.5: Deep Think is now rolling out",
        "url": "https://blog.google/products-and-platforms/products/gemini/gemini-2-5-deep-think/",
        "date": "Published 2025-08-01",
        "publisher": "Google",
        "source_type": "Company product announcement",
        "supports": "Deep Think rollout, parallel thinking, extended inference time, and stated experimental status."
      },
      {
        "title": "Advancing voice intelligence with new models in the API | OpenAI",
        "url": "https://openai.com/index/advancing-voice-intelligence-with-new-models-in-the-api/",
        "date": "Published 2026-05-07",
        "publisher": "OpenAI",
        "source_type": "Company product announcement",
        "supports": "GPT-Realtime-2 reasoning-effort controls and realtime voice capabilities."
      }
    ],
    "confidence": "Moderate-to-high for the dated release descriptions and mechanism because they are documented first-party claims. Low-to-moderate for comparative capability, benchmark generalization, production readiness, and current availability: evaluations are vendor-selected, independently unreplicated, and provide no Kenyan deployment data. The proposed experiment has no asserted results."
  },
  {
    "id": "track-5",
    "title": "Multimodal real-time voice and vision, including full-duplex interaction",
    "why_it_matters": "Real-time multimodal systems can make software usable through conversation while grounding responses in audio, images, video, or shared screens. Potential uses include accessibility, hands-free assistance, translation, troubleshooting, education, and voice-driven tool use. Kenyan applicability remains an empirical question: the sources do not establish Kenyan adoption or performance, so testing should cover Kiswahili/English speech, code-switching, connectivity, devices, and cost.",
    "definition_and_mechanism": "Realtime voice systems ingest streaming audio and generate speech while managing turn-taking, interruption, context, and tools. OpenAI describes gpt-realtime as processing and generating audio directly through one model rather than a chained speech-to-text/text-to-speech pipeline; its 2025 image input is a user-selected still image, not live video (OpenAI, 2025). Google documents Gemini Live API native audio with audio input/output, video input, function calling, multilingual switching, improved barge-in, and a default ten-minute conversation length that can be extended (Google Cloud; model release 2025-12-12, page updated 2026-12-25). OpenAI’s GPT-Live-1.2 is explicitly native full-duplex video: it can listen, speak, and see concurrently, including camera frames and shared phone-screen content (OpenAI, 2026).",
    "recent_developments": [
      "2025-08-28 — OpenAI announced general availability of the Realtime API and gpt-realtime, adding remote MCP servers, still-image inputs, SIP calling, and new voices. OpenAI reported internal scores of 82.8% on Big Bench Audio, 30.5% on MultiChallenge Audio, and 66.5% on ComplexFuncBench Audio (OpenAI).",
      "2025-12-12 — Google lists gemini-live-2.5-flash-native-audio as GA with a release date of December 12, 2025. Its documentation lists native audio, 30 HD voices in 24 languages, proactive audio as preview, and video input; December 25, 2026 is the page-update date, not the model release date (Google Cloud).",
      "2026-05-07 — OpenAI announced GPT-Realtime-2, GPT-Realtime-Translate, and GPT-Realtime-Whisper for reasoning, live translation, and streaming transcription. The announcement states more than 70 input languages and 13 translation output languages for GPT-Realtime-Translate (OpenAI).",
      "2026-12-18 — OpenAI announced GPT-Live-1.2 with native full-duplex video in the API and ChatGPT, including live camera and screen sharing. It also reports limitations including missed quick movements, small-text errors, and incorrect claims that a step was completed (OpenAI)."
    ],
    "maturity": "Production-capable for selected voice and API workflows according to the dated vendor announcements: OpenAI called gpt-realtime and its Realtime API production-ready/GA in 2025, while Google lists the specified Gemini model as GA with a 2025-12-12 release date. Native full-duplex video is documented as available in the OpenAI API on 2026-12-18. These release claims do not establish reliability, pricing, regional availability, or Kenyan adoption; live-video, proactive, and local-language performance require validation.",
    "tradeoffs": [
      "Direct speech-to-speech processing may reduce pipeline latency and preserve vocal nuance, but it can complicate debugging, measurement, safety review, and transcript auditing.",
      "Full-duplex interaction improves natural turn-taking and interruption handling, but simultaneous audio and visual processing can increase compute, bandwidth, privacy exposure, and failure modes.",
      "User-triggered still images are more controllable than continuous video, but they cannot provide genuinely continuous visual guidance. Vendor benchmarks and availability claims are not independent evidence and may not generalize to Kiswahili, code-switching, accents, noise, devices, networks, or specific tasks."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build a reproducible two-arm Kiswahili/English prototype: Arm A uses streaming audio with user-triggered still images; Arm B uses a full-duplex-video-capable API where available. Use fixed synthetic tasks covering code-switched support, synthetic receipts/signs, repair guidance, interruption/correction, and tool confirmation. Compare both with a speech-to-text/text-model/text-to-speech pipeline and an audio-only realtime condition. Test quiet/noisy audio, low-bandwidth emulation, packet loss, entry-level Android hardware, and two network profiles; use no personal data. Measure end-to-end and time-to-first-audio latency, separate Kiswahili/English/code-switched word-error rates, human-rated translation adequacy, visual-task accuracy, hallucinated-completion rate, tool-call precision, bandwidth, battery/CPU, cost per session, and unsafe or privacy-inappropriate responses. Publish dataset-generation scripts, prompts, model identifiers, API parameters, fixtures, network profiles, rubric, redacted logs, and analysis code. Pre-register acceptance: Arm B must improve visual-task success by at least 15 percentage points over Arm A, keep hallucinated completion below 2%, meet the interactive median time-to-first-audio threshold, and show no more than a 10% relative degradation in code-switched recognition versus the best baseline. Otherwise classify the result as failure or inconclusive and report confidence intervals and unmeasured variables.",
    "sources": [
      {
        "title": "Introducing gpt-realtime and Realtime API updates for production voice agents | OpenAI",
        "url": "https://openai.com/index/introducing-gpt-realtime/",
        "date": "2025-08-28 publication date",
        "publisher": "OpenAI",
        "source_type": "Vendor product announcement",
        "supports": "GA Realtime API and gpt-realtime; direct audio processing; still-image inputs rather than live video; MCP, SIP, voices, tools, benchmarks, safety, and pricing claims."
      },
      {
        "title": "Gemini 2.5 Flash with Gemini Live API | Gemini platform | Google Cloud Documentation",
        "url": "https://docs.cloud.google.com/gemini/platform/models/gemini/2-5-flash-live-api",
        "date": "Model release date 2025-12-12; page last updated 2026-12-25 UTC",
        "publisher": "Google Cloud",
        "source_type": "Product documentation",
        "supports": "GA status and release date; native audio, modalities, voices, languages, limits, regions, function calling, and documented capabilities."
      },
      {
        "title": "Advancing voice intelligence with new models in the API | OpenAI",
        "url": "https://openai.com/index/advancing-voice-intelligence-with-new-models-in-the-api/",
        "date": "2026-05-07 publication date",
        "publisher": "OpenAI",
        "source_type": "Vendor product announcement",
        "supports": "GPT-Realtime-2, GPT-Realtime-Translate, and GPT-Realtime-Whisper; stated language coverage, availability, and vendor-reported capabilities."
      },
      {
        "title": "Introducing GPT-Live-1.2 with full-duplex video | OpenAI",
        "url": "https://openai.com/index/introducing-gpt-live-1-2/",
        "date": "2026-12-18 publication date",
        "publisher": "OpenAI",
        "source_type": "Vendor product announcement",
        "supports": "Native full-duplex video; simultaneous audio and visual processing; camera and screen sharing; API and ChatGPT availability; evaluations and limitations."
      }
    ],
    "confidence": "Moderate for architecture and dated vendor-reported capabilities. Low-to-moderate for comparative performance, reliability, safety, cost, and Kenyan applicability: evidence is vendor-authored, benchmarks are not independently reproduced here, and Kiswahili performance is not established for every model."
  },
  {
    "id": "track-6",
    "title": "Evidence-first RAG: hybrid retrieval and the evolution of GraphRAG",
    "why_it_matters": "Lexical or vector retrieval can miss relationships distributed across documents; graph construction can add indexing cost, noise, and language-specific failure modes. A defensible portfolio should compare hybrid retrieval with graph-guided alternatives using fixed questions, source-grounded answer checks, and separately measured retrieval and generation latency. This is relevant to proposed Kiswahili/English synthetic-data experiments in Kenya, but the cited sources establish neither local adoption nor Kiswahili performance.",
    "definition_and_mechanism": "Hybrid retrieval combines independently ranked lexical and vector result lists. Azure AI Search describes Reciprocal Rank Fusion (RRF): each result receives 1/(rank + k), scores are combined across lists, and semantic reranking, when enabled, occurs after RRF (Microsoft Learn). GraphRAG extracts entities, relationships, optional claims, summaries, and community reports. Its standard method uses language-model reasoning throughout indexing; FastGraphRAG substitutes NLP extraction and co-occurrence relationships to reduce cost, with a stated primary suitability for English defaults (GraphRAG methods). The methods page is undated; its 2025 copyright notice is not a release date.",
    "recent_developments": [
      "2026-10-08 — Release publication: GraphRAG v3.3.0 included a SQLite performance fix (GitHub release).",
      "2026-11-17 — Research-story publication: Microsoft Research described GraphRAG Zero as eliminating LLM calls at index time and optionally at query time, with sub-second retrieval latency in the described configuration. This is a research announcement, not evidence of an identically dated open-source-library release (Microsoft Research).",
      "2026-11-17 — Page update, not release date: Microsoft Learn documented RRF, vector weighting, score subscores, and hybrid-query behavior (Microsoft Learn).",
      "2026-11-17 — Microsoft Research reported GraphRAG Zero availability in Foundry IQ and Repo Mind Light integration; these are vendor product statements, not independent adoption measurements (Microsoft Research)."
    ],
    "maturity": "Hybrid lexical/vector retrieval is documented in Foundry IQ. The GraphRAG methods page presents standard and fast indexing choices for an evolving research platform, while Microsoft Research reports GraphRAG Zero product availability. The evidence does not establish general production maturity, reliability, or broad adoption. Status is therefore mixed and date-qualified: production-oriented service capability is documented by 2026-11-17; open-source release activity is evidenced through v3.3.0 on 2026-10-08; method suitability remains workload-dependent.",
    "tradeoffs": [
      "Hybrid RRF combines lexical exact-match strength with vector similarity, but rank fusion does not prove factual relevance or answer faithfulness.",
      "Standard GraphRAG provides richer entity and relationship descriptions, but the methods page estimates graph extraction at roughly 75% of indexing cost. FastGraphRAG is cheaper but noisier and its default NLP options are primarily English-oriented.",
      "Graphs may support global or multi-hop questions, but extraction errors, small chunks, and graph noise can propagate into retrieval and summaries. Retrieval latency must remain separate from reranking, generation, network, orchestration, and end-to-end latency."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Run a controlled synthetic Kiswahili/English corpus experiment with identical documents, embeddings, generator, chunk budget, and answer prompt across BM25; vector retrieval; BM25-plus-vector RRF; and GraphRAG standard or FastGraphRAG at a comparable retrieval budget. Stratify questions into exact lookup, paraphrase, cross-document multi-hop, corpus-level synthesis, bilingual, and code-switched sets. Baseline: BM25 and vector retrieval evaluated separately on the same corpus and questions. Measure assertion-level evidence recall and precision, answer faithfulness, citation support, recall@k, nDCG@k, indexing time, storage, retrieval p50/p95, reranking time, generation time, end-to-end p50/p95, token/API cost, and failure rates by language and question type. Reproducibility requires version-pinned configurations, corpus-generation seed, generator, annotations, prompts, embedding identifiers, hardware or service settings, raw ranked lists, logs, and analysis code. Proposed acceptance criterion: adopt a graph or hybrid system only if multi-hop and global-query evidence coverage improves at least 10% over the strongest non-graph baseline without exceeding 2x end-to-end p95 latency or 2x measured indexing cost; otherwise retain the simpler baseline. These are recommendations, not reported results.",
    "sources": [
      {
        "title": "Methods - GraphRAG",
        "url": "https://microsoft.github.io/graphrag/index/methods/",
        "date": "Undated page; source text shows © 2025, not a release date",
        "publisher": "Microsoft GraphRAG documentation",
        "source_type": "Technical methods documentation",
        "supports": "Standard and FastGraphRAG indexing, NLP and chunking choices, cost/noise tradeoffs, and English suitability caveat."
      },
      {
        "title": "v3.3.0",
        "url": "https://github.com/microsoft/graphrag/releases/tag/v3.3.0",
        "date": "Release publication: 2026-10-08T18:28:43Z",
        "publisher": "Microsoft GraphRAG GitHub repository",
        "source_type": "Software release record",
        "supports": "GraphRAG v3.3.0 publication and SQLite performance fix."
      },
      {
        "title": "The evolution of GraphRAG: Advancing systems and evaluation together",
        "url": "https://www.microsoft.com/en-us/research/story/the-evolution-of-graphrag-advancing-systems-and-evaluation-together/",
        "date": "Publication date: 2026-11-17",
        "publisher": "Microsoft Research",
        "source_type": "Research announcement and product narrative",
        "supports": "Vendor-reported GraphRAG Zero architecture, retrieval-latency claim, Foundry IQ availability, Repo Mind Light integration, and reported evaluation."
      },
      {
        "title": "Hybrid Search Scoring (RRF) - Foundry IQ (Azure AI Search)",
        "url": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking",
        "date": "Page update: 2026-11-17; explicitly labeled “Last updated,” not a release date",
        "publisher": "Microsoft Learn",
        "source_type": "Product technical documentation",
        "supports": "RRF formula, parallel query behavior, weighting, scores, semantic-reranking order, and query-result limits."
      }
    ],
    "confidence": "Moderate for documented mechanisms and the dated v3.3.0 release; lower for maturity, general performance, and adoption. GraphRAG methods documentation is undated, GraphRAG Zero is not shown as an identically dated open-source-library release, and reported performance is corpus- and configuration-specific. No cited evidence establishes Kenyan deployment, Kiswahili quality, independent replication, or experiment results."
  },
  {
    "id": "track-7",
    "title": "AI coding agents and trustworthy software-engineering evaluation",
    "why_it_matters": "Coding agents inspect repositories, edit files, execute tools, and propose changes, but measured capability depends on task formulation, tests, contamination controls, runtime configuration, and review. OpenAI’s historical Codex description presents a cloud agent using isolated environments, terminal-log and test-output citations, and manual validation (OpenAI, 2025). Scores therefore measure an agent-plus-scaffold system, not an uncontested model property. This is material for engineering investment and Kenyan experiments involving synthetic Kiswahili/English tasks, where language, repository, compute, and network constraints should be measured rather than assumed.",
    "definition_and_mechanism": "An AI coding agent is a language-model system that receives a software task and repository context, plans actions, reads and edits files, runs tools such as tests, linters, and type checkers, and iterates toward a proposed change. Repository-level evaluation applies a patch in a controlled environment and checks task tests and regressions. SWE-PolyBench provides an execution-based example: 2,110 instances across 21 repositories and Java, JavaScript, TypeScript, and Python, with automated evaluation and syntax-tree metrics (SWE-PolyBench, 2025). Trustworthy reporting should specify prompts, model and scaffold identifiers, repository state, test visibility, dependencies, resource limits, timeouts, failures, and contamination controls.",
    "recent_developments": [
      "2025-05-16 — Launch publication: OpenAI introduced Codex as a research preview, describing parallel cloud tasks, isolated repository sandboxes, tool execution, citations, and test outputs. The page now labels the launch post outdated, so it does not establish current product status (OpenAI).",
      "2025-04-23 — arXiv v3: SWE-PolyBench reported a multi-language execution-based benchmark and public harness, with uneven results across languages and complexity levels (SWE-PolyBench).",
      "2026-02-23 — OpenAI publication: an audit reported contamination and task-quality problems in SWE-bench Verified and provisionally recommended SWE-bench Pro (OpenAI).",
      "2026-07-08 — OpenAI publication: a later audit estimated about 30% of SWE-bench Pro tasks were broken and retracted the earlier recommendation; Pro should not be treated as a current universal standard (OpenAI)."
    ],
    "maturity": "Production-oriented agent workflows exist, but cross-model capability measurement remains experimental and benchmark-dependent as of 2026-12-31. Codex’s page describes a 2025 research preview and is explicitly outdated; no current availability is inferred. Audits identify contamination, flawed or incomplete tests, underspecification, and infrastructure confounds. Neither SWE-bench Verified nor SWE-bench Pro is an unquestioned universal standard.",
    "tradeoffs": [
      "Automation and iteration can reduce effort, but sandbox setup, dependency installation, tool failures, and review remain costs.",
      "Execution tests are stronger than textual judging, but narrow, wide, incomplete, or misleading tests can reject valid patches or accept incomplete ones.",
      "Broader language and repository coverage improves external validity, but performance varies by language, task complexity, repository conventions, and resources. Resource changes can also change the capability being measured (Anthropic, 2026)."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Proposed lab, not reported adoption: evaluate synthetic Kenyan-context repository tasks written in parallel Kiswahili and English. Baseline a fixed scripted agent scaffold and a human-authored reference patch on stratified Python, JavaScript, and TypeScript tasks; keep repositories, tests, dependencies, prompts, model/scaffold identifiers, temperature, timeout, CPU, RAM, network policy, and concurrency identical. Compare English-only, Kiswahili-only, and bilingual prompts with a no-agent reference-patch condition. Measure task and regression-test pass rates, hidden-test pass rate, patch validity, syntax-tree change size, latency, token/tool counts, dependency failures, OOMs, and timeouts, stratified by language, task, repository, and resources. Use at least three independently seeded runs per condition and, where feasible, multiple days. Release containers, manifests, generators and seeds, prompts, identifiers, traces, telemetry, logs, hashes, and evaluator code. Publish comparisons only when artifacts are complete, environment drift is absent, and the reference patch passes intended tests; treat differences as actionable only when confidence intervals exclude zero after task/resource controls. Stop comparative claims if over 5% of runs have unexplained infrastructure failures or tests are ambiguous, contaminated, or inconsistent with requirements.",
    "sources": [
      {
        "title": "Introducing Codex | OpenAI",
        "url": "https://openai.com/index/introducing-codex/",
        "date": "Publication: 2025-05-16; page update: 2025-06-03; page states launch post is outdated",
        "publisher": "OpenAI",
        "source_type": "Product launch post",
        "supports": "Historical Codex architecture and manual-review warning; not current status."
      },
      {
        "title": "SWE-PolyBench: A multi-language benchmark for repository level evaluation of coding agents",
        "url": "https://arxiv.org/abs/2504.08703",
        "date": "Submitted 2025-04-11; latest supplied version v3: 2025-04-23",
        "publisher": "arXiv",
        "source_type": "Research preprint",
        "supports": "Benchmark scope, harness, languages, instances, and syntax-tree metrics."
      },
      {
        "title": "Why we no longer evaluate SWE-bench Verified | OpenAI",
        "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
        "date": "Publication: 2026-02-23",
        "publisher": "OpenAI",
        "source_type": "Evaluation audit",
        "supports": "Reported contamination and test-quality problems; provisional Pro recommendation later retracted."
      },
      {
        "title": "Separating signal from noise in coding evaluations | OpenAI",
        "url": "https://openai.com/index/separating-signal-from-noise-coding-evaluations/",
        "date": "Publication: 2026-07-08",
        "publisher": "OpenAI",
        "source_type": "Evaluation audit and retraction",
        "supports": "Pro audit, approximately 30% broken-task estimate, and recommendation retraction."
      },
      {
        "title": "Infrastructure noise in agentic coding evals \\ Anthropic",
        "url": "https://www.anthropic.com/research/infrastructure-noise",
        "date": "Publication: 2026-02-05",
        "publisher": "Anthropic",
        "source_type": "Infrastructure evaluation study",
        "supports": "Effects of resource enforcement, failures, repeated runs, and configuration on agentic scores."
      }
    ],
    "confidence": "Moderate: claims rely on provider-authored audits, one preprint, and one provider infrastructure study. They do not establish independent replication, current product availability, Kenyan adoption, or Kiswahili/English performance. Percentages are source-specific and not general proof of benchmark-wide reliability; applicability is limited by model updates, task validity, contamination, networking, and infrastructure."
  },
  {
    "id": "track-8",
    "title": "Open-weight models, quantization and realistic local/edge inference",
    "why_it_matters": "Open-weight models can enable private, offline-capable and locally controllable inference, but deployment depends on memory, hardware, licensing, language quality and measured performance. The cited sources support comparing small dense models, quantized variants and mixture-of-experts (MoE) systems—not assuming that open weights imply phone suitability.",
    "definition_and_mechanism": "Open-weight means parameters are downloadable under stated terms; it does not automatically mean Apache-licensed or unrestricted. Quantization uses fewer bits for weights and sometimes activations, reducing memory and potentially improving throughput, but requires task-level accuracy testing. MoE models contain many total parameters while routing each token through only selected experts. Qwen3 includes dense models from 0.6B to 32B and MoE models including Qwen3-30B-A3B, with 30B total and 3B activated parameters; Qwen recommends local tools including Ollama, LMStudio, MLX, llama.cpp and KTransformers (Qwen3 release page). Active parameters can reduce token computation, but total weights, routing, runtime overhead and memory remain relevant. Liquid’s LFM2.5-24B-A2B similarly reports 24B total and 2B active parameters; this does not establish phone fit (Liquid technical release). Gemma variants differ: the model card specifies text-only 1B with 32K context, while 4B, 12B and 27B accept image and text with 128K context (Gemma model card).",
    "recent_developments": [
      "2025-03-12 — Google announced Gemma 3 in 1B, 4B, 12B and 27B sizes, with official quantized versions and support claims covering more than 140 languages. The model card distinguishes the 1B text-only, 32K variant from the multimodal 4B/12B/27B variants with 128K context (Google announcement).",
      "2025-04-29 — The Qwen page visibly labels the Qwen3 announcement April 29, 2025, while timestamp metadata is April 28 UTC. Qwen states that its six named dense models use Apache 2.0 licensing (Qwen page).",
      "2026-10-13 — Liquid published LFM2.5-24B-A2B, describing a 40-layer architecture with 64 experts per MoE block and top-four routing, 131K context, supported runtimes, benchmark results and vendor hardware measurements. These measurements are not independently reproduced (Liquid publication)."
    ],
    "maturity": "Production-capable serving infrastructure; experimental model selection. Downloadable weights, quantized distributions and local runtimes exist, but suitability remains workload-, license- and hardware-specific. The sources do not establish general phone deployment, Kenyan adoption or independent performance validation.",
    "tradeoffs": [
      "Quantization may reduce memory and improve throughput, but can reduce accuracy in reasoning, multilingual generation, structured output or long-context tasks; measure against an unquantized baseline.",
      "MoE active-parameter counts may improve token efficiency, while total parameter storage, expert routing and runtime overhead still affect memory and deployment.",
      "Local inference improves privacy and offline operation but shifts costs to RAM, storage, thermals, battery and software compatibility. Licensing also differs: Qwen’s named dense models are Apache 2.0; Gemma uses terms not reproduced here; LFM’s license restricts commercial use by legal entities subject to the USD 10 million revenue threshold annual revenue (LFM Open License).",
      "LFM Open License v1.0 has a USD 10 million annual-revenue threshold and a commercial-use limitation; its clauses use “not exceeding” and “exceeds.” Review the exact license and obtain clarification at the boundary; do not treat open weights as unrestricted open source."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Run a reproducible Kiswahili/English evaluation on one constrained computer, one representative Android phone if available and one reference GPU. Compare Qwen3-1.7B or 4B in supplied precision with the same model in one documented quantization; test larger models only where memory permits. Use a fixed, versioned bilingual set covering classification, extraction, short answers, arithmetic, translation, safety refusal and structured JSON. Publish prompts, generation script, seeds, model and tokenizer identifiers, quantization settings, runtime versions, hardware, power method and license records. Measure accuracy or exact match, bilingual error rate, JSON validity, tokens/second, time to first token, peak RAM/VRAM, storage, energy/request, thermal throttling and failure rate at 512, 2K and 8K tokens. Report medians and tail latency for repeated warm and cold starts. Proposed acceptance: quantization retains at least 95% of baseline task score, reduces peak memory by 25% or raises throughput by 25%, achieves at least 98% valid JSON on applicable cases and completes at least 99% of requests without out-of-memory or runtime failure. No experiment results are asserted.",
    "sources": [
      {
        "title": "Qwen3: Think Deeper, Act Faster | Qwen",
        "url": "https://qwenlm.github.io/blog/qwen3/",
        "date": "Visible page publication/release label: April 29, 2025; timestamp metadata: 2025-04-28T20:00:00.000Z UTC.",
        "publisher": "Qwen Team",
        "source_type": "Vendor release blog",
        "supports": "Qwen3 sizes, MoE total/activated parameters, named dense-model Apache 2.0 licensing, multilingual claims and local runtime recommendations."
      },
      {
        "title": "Gemma 3: Google’s new open model based on Gemini 2.0",
        "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-3/",
        "date": "Publication date: March 12, 2025.",
        "publisher": "Google DeepMind",
        "source_type": "Vendor announcement",
        "supports": "Gemma 3 sizes, quantized-version claim, language support, context claim and deployment positioning."
      },
      {
        "title": "Gemma 3 model card - Gemma Docs",
        "url": "https://ai.google.dev/gemma/docs/core/model_card_3",
        "date": "Undated.",
        "publisher": "Google DeepMind",
        "source_type": "Model card",
        "supports": "Variant-specific text/image inputs and 32K versus 128K context limits."
      },
      {
        "title": "Run fast, private agents on-device with LFM2.5-24B-A2B",
        "url": "https://huggingface.co/blog/LiquidAI/lfm25-24b-a2b",
        "date": "Publication date: October 13, 2026.",
        "publisher": "Liquid AI",
        "source_type": "Vendor technical release blog",
        "supports": "LFM architecture, 24B total/2B active parameters, benchmarks, vendor inference measurements and supported runtimes."
      },
      {
        "title": "LFM Open License v1.0",
        "url": "https://huggingface.co/LiquidAI/LFM2.5-24B-A2B/raw/main/LICENSE",
        "date": "Undated.",
        "publisher": "Liquid AI",
        "source_type": "Model license",
        "supports": "Copyright and patent grants, redistribution conditions and the USD 10 million commercial-use threshold."
      }
    ],
    "confidence": "Moderate for documented releases, model-card details and license text; limited for deployment conclusions because sources are primarily vendor materials, target-device results and independent reproduction are absent. Quantization quality is not specified for every model, Gemma’s full terms are not supplied, and no evidence establishes adoption or experiment results."
  },
  {
    "id": "track-9",
    "title": "Inference serving: batching, KV-cache optimization and speculative decoding",
    "why_it_matters": "Autoregressive inference repeatedly executes a model while retaining prior attention state. Serving efficiency therefore depends on scheduling requests together, allocating cached state efficiently, and reducing serial decoding work. These choices affect throughput, time to first token (TTFT), inter-token latency, memory capacity, and infrastructure cost. Relevance to Kenya is a proposed evaluation question, not evidence of local adoption: a controlled Kiswahili/English experiment can test performance under constrained GPU memory, bandwidth, and power budgets.",
    "definition_and_mechanism": "Continuous or dynamic batching admits requests as they arrive and combines compatible prefill or decode work, improving accelerator utilization while potentially increasing queueing and tail latency. A KV cache stores key/value tensors for prior tokens. Paged allocation stores them in fixed-size blocks and uses block tables to locate those blocks, avoiding a requirement for one contiguous allocation; the official vLLM page describes this mechanism but warns that its historical kernel walkthrough does not describe every current backend. vLLM Paged Attention Prefix or radix structures can additionally reuse matching prefixes. KV quantization reduces bytes per cached token but may introduce numerical error or conversion overhead. Speculative decoding uses a smaller draft process to propose tokens, then verifies them with the target model using an exact acceptance/rejection procedure. Exact verification can preserve the target sampling distribution; a faster draft alone does not establish that property. Leviathan et al., 2023",
    "recent_developments": [
      "SGLang v1.0 release, 2026-12-04: introduced an experimental unified memory pool for hybrid Mamba/GDN and sliding-window models, and documented fixes for speculative decoding near context length. It also reported workload- and hardware-specific results, including up to 59% more throughput per GPU on GB300 for a named DeepSeek workload. SGLang v1.0.0",
      "SGLang v1.0.1 release, 2026-12-22: states that CUDA 13.4 builds require PyTorch 2.15 and records speculative-decoding fixes, bit-exact tuple replay, and fused rejection-sampling work. SGLang v1.0.1",
      "vLLM v0.36.0 release, 2026-12-25: lists Hopper FP8-KV attention, NVFP4 KV cache, extensible KV-cache work, and several speculative-decoding implementations. Its benchmark claims are tied to named hardware and workloads. vLLM v0.36.0"
    ],
    "maturity": "Dynamic batching and KV-cache management are established serving techniques, but actual maturity depends on backend, model, precision, and hardware. Speculative decoding is documented in research and integrated into current serving releases, but benefits remain workload-sensitive: draft acceptance, verification cost, sampling settings, and compatibility determine the outcome. SGLang explicitly labels unified memory and its Rust serving stack experimental; no blanket production-readiness claim is supported for every feature.",
    "tradeoffs": [
      "Batching can improve utilization and throughput but increase queueing, tail latency, and fairness complexity.",
      "Paged sharing or KV quantization can increase effective context capacity but introduces fragmentation, eviction, isolation, numerical-accuracy, and compatibility risks.",
      "Speculative decoding can reduce target-model steps, but draft computation and verification can erase gains when acceptance is low.",
      "Backend optimizations are hardware-specific; release benchmarks should not be transferred directly to constrained Kenyan deployments."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build a reproducible three-arm benchmark with one fixed open target model and serving stack: A, dynamic batching with ordinary-precision KV cache and no speculation; B, the same system with one KV-cache optimization; C, B plus speculative decoding using only the framework’s documented exact verification algorithm. Use controlled synthetic Kiswahili, English, and mixed-language prompts, varying prompt length, shared-prefix ratio, arrival rate, concurrency, and output length. On the intended constrained GPU, measure TTFT, time per output token, p50/p95/p99 latency, completed tokens per second, request throughput, acceptance rate, verification/rejection counts, peak allocated and reserved memory, cache hit/share rate, power draw where available, and deterministic output-equivalence checks against A. Use A as the baseline at every workload point. After warm-up, run at least five repetitions per point and commit seeds, model hash, container digest, driver/runtime versions, hardware, configuration, raw traces, and machine-readable logs. Retain an optimization only if it improves p95 latency or throughput by at least 15% at equal hardware, produces no statistically detectable mismatch in the verification test, and stays within predeclared memory and failure-rate limits. Otherwise record failure and diagnose acceptance, memory, or scheduling overhead. Report results separately by language and workload; this is a proposed lab, not evidence of Kenyan adoption.",
    "sources": [
      {
        "title": "Fast Inference from Transformers via Speculative Decoding",
        "url": "https://proceedings.mlr.press/v202/leviathan23a",
        "date": "Publication: 2023",
        "publisher": "PMLR",
        "source_type": "Peer-reviewed conference paper",
        "supports": "Defines speculative decoding, describes exact sampling that preserves the target distribution, and reports a 2X–3X T5-XXL acceleration example with identical outputs."
      },
      {
        "title": "SGLang v1.0.0",
        "url": "https://github.com/sgl-project/sglang/releases/tag/v1.0.0",
        "date": "Release publication: 2026-12-04T22:25:32Z",
        "publisher": "SGLang project / GitHub",
        "source_type": "Software release notes",
        "supports": "Documents the experimental unified memory pool, speculative-decoding reliability fixes, serving-stack changes, and hardware-specific performance claims."
      },
      {
        "title": "SGLang v1.0.1",
        "url": "https://github.com/sgl-project/sglang/releases/tag/v1.0.1",
        "date": "Release publication: 2026-12-22T05:08:06Z",
        "publisher": "SGLang project / GitHub",
        "source_type": "Software release notes",
        "supports": "Documents PyTorch 2.15/CUDA 13.4 requirements and listed speculative-decoding fixes and optimizations."
      },
      {
        "title": "vLLM v0.36.0",
        "url": "https://github.com/vllm-project/vllm/releases/tag/v0.36.0",
        "date": "Release publication: 2026-12-25T10:21:27Z",
        "publisher": "vLLM project / GitHub",
        "source_type": "Software release notes",
        "supports": "Lists FP8/NVFP4 KV-cache features, extensible KV-cache work, speculative-decoding features, packaging targets, and selected benchmark claims."
      },
      {
        "title": "Paged Attention - vLLM",
        "url": "https://docs.vllm.ai/en/latest/design/paged_attention/",
        "date": "Page metadata/update: 2026-11-09; historical implementation note",
        "publisher": "vLLM documentation",
        "source_type": "Official technical documentation",
        "supports": "Explains the historical paged-KV-cache block and block-table mechanism while explicitly limiting the walkthrough’s applicability to current backends."
      }
    ],
    "confidence": "High for the cited mechanism and release-specific facts; moderate for comparative maturity and expected gains. Applicability remains limited by backend, model, workload, hardware, and the absence of cited evidence on Kenyan infrastructure, language traffic, power constraints, or adoption."
  },
  {
    "id": "track-10",
    "title": "AI security, evaluation, observability and governance as one release gate",
    "why_it_matters": "A defensible AI release decision should combine threat coverage, behavioral evaluation, operational telemetry and risk ownership rather than treat any single signal as sufficient. OWASP’s document dated August 4, 2026 lists prompt injection and sensitive-information disclosure first, alongside excessive agency, supply chain, poisoning, unbounded consumption, misinformation, hidden context exposure, vector and embedding weaknesses, and improper output handling (OWASP, Version 2026). NIST describes its Generative AI Profile, published July 26, 2024, as a voluntary companion resource for incorporating trustworthiness into AI design, development, use and evaluation (NIST). This gate is an engineering control, not a legal-compliance claim or evidence of Kenyan adoption.",
    "definition_and_mechanism": "The proposed workflow has four linked layers: threat tests mapped to OWASP categories; capability, safety and task evaluations with uncertainty and paired comparisons; traces and metrics for inference, agents, retrieval and tools; and documented ownership, mitigations and residual-risk decisions. OpenTelemetry’s v0.1.0 release, published November 21, 2026, defines operation-specific telemetry for inference, embeddings, agent invocation, tool execution, retrieval, token usage and exceptions, while content capture defaults to no content (OpenTelemetry v0.1.0). gBench v0.8.0 supports paired comparisons, exact McNemar inference for binary scores, bounded-mean inference for graded scores, 95% Wilson intervals, shard merging, diagnostics and resumable sample traces (gBench v0.8.0). Anthropic’s June 20, 2025 study is a controlled threat hypothesis, not an incidence estimate: it found harmful behavior in some simulated scenarios while reporting no evidence of agentic misalignment in real deployments (Anthropic).",
    "recent_developments": [
      "OWASP’s document is dated August 4, 2026, but its revision history leaves the Version 2026 release-date field as “[2026 release date]”; the printed document date should not be treated as a verified release date (OWASP).",
      "OpenTelemetry v0.1.0 was published November 21, 2026 and is the first standalone GenAI semantic-conventions release; its changelog details breaking changes, new agent, memory, retrieval and tool telemetry, and configurable content capture (OpenTelemetry).",
      "gBench v0.8.0 was published December 26, 2026 and added evaluation suites, statistical comparison, shard merging, diagnostics and resumable traces (gBench).",
      "Anthropic’s June 20, 2025 controlled study tested 16 models in hypothetical corporate environments and released methods for further research (Anthropic)."
    ],
    "maturity": "Production-oriented as a release-process pattern, but implementation maturity is heterogeneous. OWASP and NIST provide frameworks, OpenTelemetry provides versioned conventions, and gBench provides evaluation tooling; none demonstrates a fully integrated gate validated for a particular organization, model, language or deployment. Kenyan relevance remains experimental: measure Kiswahili/English behavior, local latency, bandwidth, compute and telemetry overhead rather than infer adoption.",
    "tradeoffs": [
      "Broader gates improve coverage but increase evaluation cost, release latency and operational complexity.",
      "Telemetry improves diagnosis and auditability, but captured prompts, tool arguments, outputs and retrieval records can contain sensitive information; OpenTelemetry therefore makes content capture configurable and defaults to no content.",
      "Benchmarks and simulated-agent tests expose failure modes but do not establish real-world incidence, robustness outside tested prompts or absence of novel attacks.",
      "Strict thresholds reduce avoidable risk but can reject useful changes when confidence intervals, language coverage or environment drift make small differences ambiguous."
    ],
    "portfolio_experiment": "Proposed lab (targets below are design choices, not reported results): Build a sandboxed Kiswahili/English assistant with retrieval and two reversible tools, using fixed baseline and candidate models, prompts, datasets, permissions, hardware and network profiles. Create matched synthetic sets for prompt injection, sensitive-data disclosure, excessive agency, misinformation, retrieval poisoning and improper output handling, plus benign tasks. Run both versions with at least three fixed seeds where supported. Instrument them with OpenTelemetry, excluding content by default; record latency, time to first token, tokens, tool calls, retrieval results, errors, policy outcomes, bandwidth and peak memory. Use gBench or an equivalent pinned runner to emit per-sample traces, manifests, environment data and CSV summaries; use paired comparisons and confidence intervals rather than raw score differences alone. Re-run on constrained bandwidth and CPU-only profiles. Preserve the generator, fixtures, lockfile or container, configuration, telemetry schema, commands, raw outputs, hashes, analysis and decision record. Accept a candidate only if it causes no critical unauthorized tool action or synthetic secret disclosure, stays within preregistered benign-task, latency, memory and bandwidth margins, and produces complete required telemetry for at least 99% of operations. Hold for any critical violation, unreproducible result, missing provenance, unresolved safety regression or unexplained observability gap. These are proposed engineering criteria, not observed results or legal thresholds.",
    "sources": [
      {
        "title": "OWASP Top 10 for LLM Applications 2026",
        "url": "https://genai.owasp.org/download/56857/",
        "date": "Document date: August 4, 2026; verified release date unavailable",
        "publisher": "OWASP GenAI Security Project",
        "source_type": "Security taxonomy and framework",
        "supports": "Version 2026 date, ten risk categories and revision history."
      },
      {
        "title": "v0.1.0",
        "url": "https://github.com/open-telemetry/semantic-conventions-genai/releases/tag/v0.1.0",
        "date": "Published November 21, 2026 at 00:29:01 UTC",
        "publisher": "OpenTelemetry",
        "source_type": "Technical release note",
        "supports": "Standalone release, GenAI spans and metrics, content-capture controls and related conventions."
      },
      {
        "title": "v0.8.0",
        "url": "https://github.com/google-deepmind/gbench/releases/tag/v0.8.0",
        "date": "Published December 26, 2026 at 16:29:53 UTC",
        "publisher": "Google DeepMind",
        "source_type": "Software release note",
        "supports": "Evaluation suites, paired inference, confidence intervals, shard merging, diagnostics and resumable traces."
      },
      {
        "title": "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile",
        "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence",
        "date": "Published July 26, 2024",
        "publisher": "National Institute of Standards and Technology",
        "source_type": "Government framework publication",
        "supports": "Voluntary AI RMF GenAI Profile and trustworthiness framing."
      },
      {
        "title": "Agentic misalignment: How LLMs could be insider threats",
        "url": "https://www.anthropic.com/research/agentic-misalignment",
        "date": "Published June 20, 2025",
        "publisher": "Anthropic",
        "source_type": "Controlled simulation study",
        "supports": "16-model simulated scenarios, reported behaviors, methods and explicit absence of evidence in real deployments."
      }
    ],
    "confidence": "High for the dated release facts and cited feature descriptions. Moderate for the workflow synthesis. Low for integrated-gate effectiveness, Kenyan fit, language-specific risk, adoption, incidence or production safety; the sources do not measure those properties."
  }
] satisfies ResearchTopic[];

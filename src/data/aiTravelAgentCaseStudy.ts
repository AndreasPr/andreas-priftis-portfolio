export interface TravelAgentDiagramNode {
  id: string;
  label: string;
  layer:
    | 'Frontend'
    | 'API & SSE'
    | 'Agent'
    | 'Tools & RAG'
    | 'Persistence'
    | 'Observability';
  summary: string;
  mechanism: string;
  failureBehavior: string;
}

export interface TravelAgentDiagramEdge {
  from: string;
  to: string;
  protocol: string;
}

export interface TravelAgentArchitectureFlow {
  id:
    | 'system-topology'
    | 'sse-orchestration'
    | 'rag-pipeline'
    | 'tools-validation'
    | 'persistence-observability';
  title: string;
  subtitle: string;
  description: string;
  nodes: TravelAgentDiagramNode[];
  edges: TravelAgentDiagramEdge[];
}

export interface TravelAgentRetrievalRow {
  mode: string;
  label: string;
  recallAt1: number;
  recallAt3: number;
  recallAt5: number;
  recallAt10: number;
  mrr: number;
  mrrCi: string;
  ndcgAt10: number;
  ndcgCi: string;
  definition: string;
}

export interface TravelAgentModelEvalRow {
  model: string;
  n: number;
  repeats: number;
  checkPassPct: string;
  citationSupportPct: string;
  judgeMean: string;
  latencyMs: string;
  tokensMean: string;
  costConvention: string;
}

export interface TravelAgentInvestigation {
  topic: string;
  status: 'Implemented Safeguard' | 'Open Weakness' | 'Measured Trade-Off';
  summary: string;
  evidence: string;
}

export interface TravelAgentTradeOff {
  question: string;
  decision: string;
  tradeOff: string;
}

export const aiTravelAgentCaseStudy = {
  title: 'AI Travel Agent',
  subtitle: 'Building a grounded, budget-aware conversational AI system.',
  repoUrl: 'https://github.com/AndreasPr/AI-Travel-Agent',
  demoUrl: 'https://ai-travel-agent-black.vercel.app/',
  docsLinks: {
    retrievalJson:
      'https://github.com/AndreasPr/AI-Travel-Agent/blob/master/eval/results/retrieval.json',
    retrievalMd:
      'https://github.com/AndreasPr/AI-Travel-Agent/blob/master/eval/results/retrieval.md',
    resultsMd:
      'https://github.com/AndreasPr/AI-Travel-Agent/blob/master/eval/results/RESULTS.md',
    designMd:
      'https://github.com/AndreasPr/AI-Travel-Agent/blob/master/docs/design.md',
    architectureMd:
      'https://github.com/AndreasPr/AI-Travel-Agent/blob/master/docs/architecture.md',
    observabilityMd:
      'https://github.com/AndreasPr/AI-Travel-Agent/blob/master/docs/observability.md',
  },
  metadata: [
    { label: 'Role', value: 'Independent Software Engineer' },
    { label: 'Category', value: 'Applied AI, Agentic Systems, Full-Stack Engineering' },
    { label: 'Project Type', value: 'Personal engineering product' },
    {
      label: 'Status',
      value: 'Independently developed with a lightweight Vercel/Render/Neon demo and reproducible local stack',
    },
  ],
  stackGroups: [
    {
      label: 'Frontend & Mapping',
      items: ['Next.js', 'React', 'Tailwind CSS', 'Leaflet + OpenStreetMap', 'SSE Client'],
    },
    {
      label: 'Backend & Storage',
      items: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Alembic'],
    },
    {
      label: 'Agent & Retrieval',
      items: ['Gemini', 'Ollama', 'BM25 + Full-Text Search', 'Cross-Encoder Reranking', 'Tool Runtime'],
    },
    {
      label: 'Observability & QA',
      items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Jaeger', 'Docker', 'pytest', 'Playwright'],
    },
  ],
  overview:
    'AI Travel Agent is an independently developed conversational trip planner focused on epistemic honesty: grounding activity suggestions in cited Wikivoyage passages, separating tool-backed quotes from unpriced activities, verifying coordinates before mapping, and subjecting retrieval and agent passes to offline evaluation.',
  problemStatement: [
    'General-purpose conversational planners routinely invent venue prices, hallucinate coordinates, fabricate hotel availability, and silently overwrite user preferences when modifying multi-day itineraries.',
    'Without deterministic validation, typed evidence tracking, and transparent uncertainty states, a smooth chat response hides unverified claims behind plausible prose. Making uncertainty, source attribution, and failure boundaries explicit requires treating the LLM as an untrusted proposer inside a strict backend architecture.',
  ],
  productGoals: [
    {
      title: 'Cited, Grounded Recommendations',
      detail:
        'Anchor destination suggestions to ingested Wikivoyage chunks retaining original source URLs, excerpts, and CC BY-SA 4.0 attribution.',
    },
    {
      title: 'Explicit Cost & Inventory Boundaries',
      detail:
        'Keep unknown activity prices strictly unknown (leaving budget_met=null rather than zero) and label flights and hotels explicitly as synthetic inventory.',
    },
    {
      title: 'Safe Conversational Edits & Undo',
      detail:
        'Apply day-scoped JSON patches that verify untouched days stay byte-identical, backed by optimistic revision checks and immutable version history.',
    },
    {
      title: 'Reproducible Free-Tier Operation',
      detail:
        'Constrain inference via persistent Pacific-time daily quotas, process-local minute token buckets, and replayable synthetic CI fixtures.',
    },
  ],
  uxFeatures: [
    {
      title: 'Streaming SSE Progress & Cooperative Stop',
      description:
        'Live event stream emitting call-correlated tool_start and tool_end updates, 15-second heartbeats, validated itinerary cards, citations, and clean mid-turn abort.',
    },
    {
      title: 'Verified Citation Modal & License Attribution',
      description:
        'Accessible native modal dialog (Escape dismissal and focus restoration) exposing retrieved passage excerpts, validated HTTP(S) source URLs, and CC BY-SA 4.0 attribution.',
    },
    {
      title: 'Coordinate-Verified Map Visualization',
      description:
        'Client-rendered Leaflet map on OpenStreetMap tiles displaying only markers backed by a geocoding coord_tool_result_id; unverified places remain explicitly unmapped.',
    },
    {
      title: 'Explicit Preference Confirmation, Undo & Export',
      description:
        'Proposed preference updates stage cleanly for user confirmation before persistence; every edit creates an immutable itinerary version supporting instant Undo, Print/PDF, and ICS calendar export.',
    },
  ],
  agentOrchestration: {
    summary:
      'Every turn flows through a configuration-driven, quota-admitted FastAPI pipeline supporting both JSON and Server-Sent Event streaming from the same bounded Agent.chat loop.',
    steps: [
      {
        title: 'Quota Admission & Owner-Scoped Context Assembly',
        detail:
          'FastAPI authenticates the caller, reserves Pacific-time PostgreSQL daily quota (llm_usage_daily) and process-local minute capacity, classifies intent via the extract role, and builds context from a byte-identical system/tool prefix, confirmed preferences, active itinerary, recent turns, and bounded running summaries.',
      },
      {
        title: 'Provider-Independent Routing (Gemini / Ollama / Replay)',
        detail:
          'backend/llm routes by configured role chains in config/models.yaml without hardcoding model IDs in code. Retries apply exponential backoff on 429/5xx, falling back across configured providers only before the first streamed byte.',
      },
      {
        title: 'Bounded Plan/Act & Parallel Execution',
        detail:
          'At most 8 planning turns execute up to 8 independent concrete tool calls concurrently via asyncio.gather under per-tool deadlines, optional parallel day planning for multi-day trips, and full turn deadlines (900s default).',
      },
      {
        title: 'Structured Output & Bounded Schema Repairs',
        detail:
          'Full plans request an Itinerary JSON schema and edits request a single-day DayPatch schema (using ASCII wall-clock datetimes). Invalid candidates receive issue feedback for at most 2 bounded repairs before preserving prior state.',
      },
    ],
  },
  ragPipeline: {
    summary:
      'Because travel planning blends conceptual intent ("quiet literary cafes") with literal place names, the retrieval subsystem compares dense semantic search, SQL full-text search, BM25, reciprocal-rank fusion (RRF), and cross-encoder reranking over Wikivoyage chunks.',
    stages: [
      {
        title: 'Attributed Chunk Ingestion',
        detail:
          'Wikivoyage articles are split into chunks stored in PostgreSQL with document metadata preserving canonical URLs, section titles, and CC BY-SA 4.0 licensing.',
      },
      {
        title: 'Multi-Path Candidate Generation',
        detail:
          'Supports pgvector similarity search, PostgreSQL ts_rank_cd full-text search (fts), cached in-process BM25Okapi (bm25), and Reciprocal Rank Fusion (hybrid and hybrid(bm25)).',
      },
      {
        title: 'Cross-Encoder Reranking & Textual Provenance',
        detail:
          'Optional cross-encoder reranking rescores up to 30 fused candidates before returning the top 10 chunks. For explicit city/date trips, an extract check verifies proposed venue names appear literally in cited passages.',
      },
      {
        title: 'Hosted Lightweight Footprint Profile',
        detail:
          'Because local PyTorch embeddings and cross-encoder weights consume significant RAM, the public Render deployment runs lightweight PostgreSQL full-text search (fts) without local embedding inference.',
      },
    ],
  },
  toolsAndEvidence: {
    summary:
      'All real-world facts, quotes, weather context, currency conversions, and map coordinates must enter through Pydantic-typed tools governed by ToolRuntime and recorded in an application evidence ledger (tool_results).',
    providers: [
      {
        name: 'Weather (Open-Meteo)',
        role: 'Forecast or historical typical climate context, explicitly distinguishing historical averages from live forecasts.',
      },
      {
        name: 'Currency (Frankfurter)',
        role: 'Reference exchange rates stamped with provider timestamp and marked non-executable.',
      },
      {
        name: 'Geocoding (OpenStreetMap / Nominatim)',
        role: 'Resolves coordinates bound via coord_tool_result_id; missing coordinates trigger warnings and remain unmapped.',
      },
      {
        name: 'Synthetic Inventory & Expiring HTTP Cache',
        role: 'Flights and hotels query local synthetic PostgreSQL tables; external HTTP lookups cache cleanly in tool_http_cache with TTL expiry.',
      },
    ],
  },
  validationAndGuardrails: [
    'Deterministic validate_itinerary gate enforces schema integrity, date ranges, zero schedule overlaps, currency/quote traceability within 0.01 against tool_results, and safe HTTP(S) URL allowlists.',
    'Unknown activity costs remain null rather than $0, leaving budget_met=null; when all other checks pass except budget, the planner returns the cheapest valid candidate with budget_met=false rather than hallucinating compliance.',
    'Conversational edits validate edit_locality by comparing deep-copied byte serializations of untouched days and reject no-op metadata mutations with edit_no_change.',
    'Security defense in depth: Argon2 password hashing, rotating refresh tokens, owner-scoped trip/result ID validation, escaped <DATA> observation delimiters, intent/step tool allowlists, and lexical sensitive-content filtering (26/26 synthetic prompt-injection test cases passing; bounded synthetic coverage).',
  ],
  retrievalBenchmark: {
    datasetSize: 29,
    avgRelevantChunks: 1.8,
    headlineNote:
      'Saved repository retrieval benchmark on 29 labeled queries (~1.8 relevant chunks per query). Evaluates retrieval ranking quality only—not end-to-end itinerary accuracy or live hosted latency.',
    methodologyNote:
      'Labels were assigned by a single reviewer from a pooled top-k candidate set. Confidence intervals (95%) come from 1,000 fixed-seed bootstrap resamples. Differences under ~0.05 fall within noise at n=29.',
    rows: [
      {
        mode: 'vector',
        label: 'Vector',
        recallAt1: 0.53,
        recallAt3: 0.7,
        recallAt5: 0.73,
        recallAt10: 0.86,
        mrr: 0.88,
        mrrCi: '[0.76, 0.97]',
        ndcgAt10: 0.78,
        ndcgCi: '[0.68, 0.87]',
        definition: 'Dense pgvector similarity search using local embeddings.',
      },
      {
        mode: 'vector+rerank',
        label: 'Vector + reranking',
        recallAt1: 0.45,
        recallAt3: 0.73,
        recallAt5: 0.83,
        recallAt10: 0.84,
        mrr: 0.8,
        mrrCi: '[0.67, 0.91]',
        ndcgAt10: 0.76,
        ndcgCi: '[0.64, 0.86]',
        definition: 'Dense vector search followed by cross-encoder reranking (<=30 candidates).',
      },
      {
        mode: 'fts',
        label: 'PostgreSQL full-text search',
        recallAt1: 0.06,
        recallAt3: 0.14,
        recallAt5: 0.28,
        recallAt10: 0.34,
        mrr: 0.21,
        mrrCi: '[0.11, 0.34]',
        ndcgAt10: 0.22,
        ndcgCi: '[0.13, 0.32]',
        definition: 'Postgres native full-text search ranked with ts_rank_cd.',
      },
      {
        mode: 'bm25',
        label: 'BM25',
        recallAt1: 0.21,
        recallAt3: 0.4,
        recallAt5: 0.43,
        recallAt10: 0.47,
        mrr: 0.42,
        mrrCi: '[0.28, 0.58]',
        ndcgAt10: 0.4,
        ndcgCi: '[0.26, 0.54]',
        definition: 'rank_bm25 BM25Okapi over cached chunk snapshots.',
      },
      {
        mode: 'hybrid',
        label: 'Hybrid',
        recallAt1: 0.25,
        recallAt3: 0.43,
        recallAt5: 0.65,
        recallAt10: 0.86,
        mrr: 0.53,
        mrrCi: '[0.40, 0.68]',
        ndcgAt10: 0.59,
        ndcgCi: '[0.48, 0.70]',
        definition: 'Vector + PostgreSQL FTS fused via Reciprocal Rank Fusion (RRF).',
      },
      {
        mode: 'hybrid(bm25)',
        label: 'Hybrid BM25',
        recallAt1: 0.32,
        recallAt3: 0.53,
        recallAt5: 0.61,
        recallAt10: 0.79,
        mrr: 0.64,
        mrrCi: '[0.49, 0.78]',
        ndcgAt10: 0.61,
        ndcgCi: '[0.49, 0.73]',
        definition: 'Vector + rank_bm25 fused via Reciprocal Rank Fusion (RRF).',
      },
      {
        mode: 'hybrid+rerank',
        label: 'Hybrid + reranking',
        recallAt1: 0.45,
        recallAt3: 0.76,
        recallAt5: 0.84,
        recallAt10: 0.87,
        mrr: 0.8,
        mrrCi: '[0.68, 0.92]',
        ndcgAt10: 0.77,
        ndcgCi: '[0.66, 0.88]',
        definition: 'RRF hybrid candidates followed by cross-encoder reranking.',
      },
      {
        mode: 'hybrid+rerank+filters',
        label: 'Hybrid + reranking + filters',
        recallAt1: 0.47,
        recallAt3: 0.69,
        recallAt5: 0.76,
        recallAt10: 0.76,
        mrr: 0.8,
        mrrCi: '[0.66, 0.91]',
        ndcgAt10: 0.72,
        ndcgCi: '[0.60, 0.83]',
        definition: 'Hybrid + reranking with hard city/country filters and query expansion.',
      },
    ] as TravelAgentRetrievalRow[],
  },
  modelEvalEvidence: {
    note:
      'Historical saved offline runs from eval/results/RESULTS.md across unequal sample sizes (n=2 vs n=52). Not live production telemetry; citation support and planning reliability remain open areas for improvement.',
    rows: [
      {
        model: 'gemini-3.5-flash-lite',
        n: 2,
        repeats: 1,
        checkPassPct: '43.75%',
        citationSupportPct: '0.0%',
        judgeMean: '3.33 / 5',
        latencyMs: '26,434 / 37,741 ms',
        tokensMean: '3,894 in / 762 out',
        costConvention: '$0 (free tier)',
      },
      {
        model: 'llama3.2:3b',
        n: 2,
        repeats: 1,
        checkPassPct: '75.0%',
        citationSupportPct: '0.0%',
        judgeMean: '4.00 / 5',
        latencyMs: '51,877 / 74,782 ms',
        tokensMean: '17,082 in / 1,489 out',
        costConvention: '$0 (free tier)',
      },
      {
        model: 'qwen2.5:3b',
        n: 52,
        repeats: 1,
        checkPassPct: '49.71%',
        citationSupportPct: '20.0%',
        judgeMean: '3.55 / 5',
        latencyMs: '41,878 / 113,226 ms',
        tokensMean: '20,798 in / 1,438 out',
        costConvention: '$0 (free tier)',
      },
    ] as TravelAgentModelEvalRow[],
  },
  testingAndObservability: {
    testing: [
      'Deterministic offline pytest suite mocking outbound HTTP via respx with live-socket guards, schema snapshot assertions, and synthetic ReplayProvider unit fixtures.',
      'Disposable pgvector Testcontainers integration runs verifying Alembic migrations, synthetic vector/FTS SQL queries, ownership guards, and quota rejection.',
      'Isolated Chromium Playwright end-to-end smoke checks (compose.test.yaml with LLM_STUB=1) testing auth, SSE progress events, day cards, and accessible citation dialogs.',
      '26 synthetic prompt-injection checks passing (explicitly documented as bounded synthetic coverage rather than proof of immunity).',
    ],
    observability: [
      'OpenTelemetry Collector + Jaeger distributed tracing recording agent.chat, agent.context_build, gen_ai.chat, tool.*, retrieval.* (vector/fts/bm25/fusion/rerank), agent.validate_itinerary, and agent.repair.',
      'Prometheus + Pushgateway + Grafana dashboards tracking model check pass rates (source labeled synthetic vs recorded), daily quota fractions, p50/p95 latency, token counts, and labeled shadow-cost estimates.',
      'Verified 2026-11-03 local Ollama/Postgres streaming trace capturing validated 5-day planning, day-2 removal edit, preference confirmation, fresh-store reload, undo, and clean disconnect rollback.',
    ],
    screenshots: [
      {
        title: 'Eval Scores by Source & Model',
        src: '/assets/ai-travel-agent/eval-scores.png',
        width: 698,
        height: 309,
        alt: 'Grafana panel showing source-labeled evaluation check pass scores across models',
        caption: 'Saved repository capture from docs/images/eval-scores.png (source-labeled evaluation check breakdown).',
      },
      {
        title: 'p50 & p95 Model Latency',
        src: '/assets/ai-travel-agent/p50-and-p95-latency.png',
        width: 1398,
        height: 309,
        alt: 'Grafana panel showing p50 and p95 latency by model',
        caption: 'Saved repository capture from docs/images/p50-and-p95-latency.png.',
      },
      {
        title: 'Daily Quota Utilization Fraction',
        src: '/assets/ai-travel-agent/daily-quota-usage.png',
        width: 698,
        height: 309,
        alt: 'Grafana panel tracking daily free-tier provider quota utilization fraction',
        caption: 'Saved repository capture from docs/images/daily-quota-usage.png.',
      },
      {
        title: 'Tokens per Turn & Shadow Cost Estimate',
        src: '/assets/ai-travel-agent/tokens-per-trip-and-shadow-cost-estimate.png',
        width: 1398,
        height: 309,
        alt: 'Grafana panels showing cached, input, and output tokens alongside labeled shadow cost estimate ($0 actual spend)',
        caption: 'Saved repository capture from docs/images/tokens-per-trip-and-shadow-cost-estimate.png.',
      },
    ],
  },
  investigations: [
    {
      topic: 'Retrieval Quality vs. Latency & Memory Footprint',
      status: 'Measured Trade-Off',
      summary:
        'Unreranked RRF fusion (hybrid MRR 0.53, nDCG@10 0.59) actually underperformed pure vector search (MRR 0.88, nDCG@10 0.78) at ranking the first relevant chunk, because low-precision SQL FTS (MRR 0.21) pulled weaker lexical hits upward before reranking.',
      evidence:
        'Cross-encoder reranking recovered top-5 recall to 0.84 (hybrid+rerank) at the cost of extra CPU inference and PyTorch weight memory—making the hosted Render tier fall back to lightweight FTS without reranking.',
    },
    {
      topic: 'Restrictive Query Semantics & Filter Over-Pruning',
      status: 'Open Weakness',
      summary:
        'Enabling automatic metadata filtering and query expansion (hybrid+rerank+filters) raised Recall@1 slightly (0.45 → 0.47) but dropped Recall@5 from 0.84 down to 0.76 and Recall@10 from 0.87 down to 0.76.',
      evidence:
        'Hard city/country predicates excluded relevant chunks whose Wikivoyage hierarchy or metadata tags mismatched normalized filter strings; kept configurable rather than forced globally.',
    },
    {
      topic: 'Citation-Support Verification Remains an Open Gap',
      status: 'Open Weakness',
      summary:
        'Even when models produced schema-valid itineraries, citations_supported passed 0% on the small gemini-3.5-flash-lite / llama3.2:3b runs and only 20.0% across 40 evaluated cases on qwen2.5:3b (with CitationVerifier(use_nli=False) acting as a lexical overlap check rather than semantic entailment).',
      evidence:
        'Documented candidly in eval/results/RESULTS.md and README.md as an active weakness requiring better prompting, retrieval grounding, and judge calibration (inter-judge kappa recorded as 0.0 on n=20 due to score skew).',
    },
    {
      topic: 'Distinguishing Retrieved Evidence from Generated Claims',
      status: 'Implemented Safeguard',
      summary:
        'Unconstrained LLMs easily weave unverified prices or invented places into narrative fields. The planner requires priced items to trace back to a stored tool_results quote ID and enforces a literal substring check against retrieved excerpts for place names.',
      evidence:
        'Place/category text also passes a lexical guard rejecting fabricated monetary or availability claims, while unknown activity fees stay null instead of $0.',
    },
    {
      topic: 'Deterministic Validation & Local Datetime Schema Alignment',
      status: 'Implemented Safeguard',
      summary:
        'Small local structured decoders rejected JSON Schema date-time offset expectations and \\d shorthand regexes, while non-trivial itinerary constraints (overlap, total budget, edit locality) exceed JSON Schema expressiveness.',
      evidence:
        'Switched schema patterns to explicit ASCII digit classes for timezone-free local destination wall-clock strings and treated validate_itinerary as the strict post-schema acceptance gate.',
    },
    {
      topic: 'Bounded Retries, Pre-Byte Fallback & Separate Failure Channels',
      status: 'Implemented Safeguard',
      summary:
        'Transport 429/5xx errors, quota exhaustion, and semantic schema failures need distinct handling so provider outages do not burn bounded schema-repair loops.',
      evidence:
        'ManagedProvider limits transport backoff and allows provider fallback only prior to the first emitted SSE chunk; Agent.chat caps planning turns at 8 and repair feedback at 2 iterations, rejecting no-op edits with edit_no_change.',
    },
    {
      topic: 'Explicit User Confirmation Before Preference Persistence',
      status: 'Implemented Safeguard',
      summary:
        'Ambiguous conversational phrases ("maybe skip museums next time") should never silently mutate stored user defaults across future trips.',
      evidence:
        'Only explicit preference/remember intents populate a preference_proposal object returned in the turn response; confirmed preferences persist only after explicit user confirmation.',
    },
  ] as TravelAgentInvestigation[],
  tradeOffs: [
    {
      question: 'Why keep pgvector inside PostgreSQL instead of adopting a dedicated vector DB?',
      decision: 'Single PostgreSQL + pgvector database storing auth, quotas, versions, tool cache, and embeddings.',
      tradeOff:
        'Eliminates cross-service sync bugs and simplifies transactional owner checks, while coupling heavy vector/FTS scans to OLTP tables at higher scale.',
    },
    {
      question: 'Why stream server-validated text chunks instead of raw LLM tokens?',
      decision: 'Emit live tool_start/tool_end progress during reasoning, then stream validated final prose.',
      tradeOff:
        'Slightly delays initial prose appearance compared to raw token pass-through, but guarantees unvalidated prices or broken schemas never flash in the user interface.',
    },
    {
      question: 'Why validate JSON itineraries in Python instead of normalizing every item into SQL columns?',
      decision: 'Store immutable JSON versions (agent_itinerary_versions) checked by Pydantic + validate_itinerary.',
      tradeOff:
        'Makes evolving itinerary schemas and diff comparisons ergonomic, while requiring application-tier enforcement of quote ID and coordinate foreign references.',
    },
    {
      question: 'Why deploy PostgreSQL FTS on the free hosted demo instead of the top-scoring hybrid + reranker?',
      decision: 'Select lightweight SQL FTS for the memory-constrained Render deployment while preserving full local hybrid + rerank.',
      tradeOff:
        'Avoids paid GPU/RAM hosting ($0 constraint) at the documented accuracy gap between FTS (0.28 Recall@5) and local hybrid + rerank (0.84 Recall@5).',
    },
  ] as TravelAgentTradeOff[],
  knownLimitations: [
    'Synthetic flight and hotel inventory records are local test fixtures and must never be represented as real booking availability or live fares.',
    'Unknown activity costs stay explicitly unknown (budget_met=null); an itinerary with unpriced activities never claims its budget is satisfied.',
    'The public lightweight Vercel / Render / Neon deployment uses PostgreSQL full-text search without local embedding or reranking models, and hosted itinerary generation has seen upstream free-tier provider request rejections rather than verified end-to-end completion.',
    'Saved retrieval (29 queries) and offline model evaluation metrics (RESULTS.md) are historical local benchmarks, not live hosted performance guarantees.',
    'Citation support (0%–20% on tested runs), multi-step planning reliability, and repeated-place regressions remain documented areas for improvement.',
    'Validated AWS Terraform infrastructure and the Step Functions deep-plan definition are checked in CI (VALIDATION.md) only and have never been deployed to a live AWS account.',
    'Supported experience is English-only; missing OpenStreetMap/Nominatim coordinates leave items unmapped rather than guessed, and travel estimates are not turn-by-turn transit routing.',
  ],
  lessonsLearned: [
    'Measuring retrieval overturned intuition: naive reciprocal-rank fusion without reranking degraded MRR compared to pure dense vector search because weak SQL FTS candidates diluted rank 1.',
    'Structured outputs alone do not make an agent reliable—explicit evidence ledgers, post-generation deterministic validation, and pre-emission gating are required to prevent unverified claims.',
    'Keeping negative measurements visible—low FTS scores, 0%–20% citation support rates, filter over-pruning drops, and unverified hosted runs—makes iteration priorities objective and verifiable.',
  ],
  futureRoadmap: [
    'Resolve upstream hosted free-tier provider rejections and complete full end-to-end M16 manual verification in the deployed environment.',
    'Improve citation support and multi-step planning pass rates (including fixing the strict expected-failure repeated-place regressions).',
    'Expand retrieval evaluation beyond 29 single-reviewer queries with multi-annotator relevance labels and temporal holdouts.',
    'Introduce distributed Redis/Postgres minute quota buckets when scaling beyond single-worker processes, and benchmark read replicas before separating vector storage.',
  ],
  architectureFlows: [
    {
      id: 'system-topology',
      title: 'High-Level Platform & Persistence Topology',
      subtitle: 'Next.js UI, FastAPI auth/SSE layer, agent runtime, RAG/tools, and unified Postgres + pgvector.',
      description:
        'Requests flow from the Next.js chat/map client into FastAPI with Argon2 auth, rotating refresh cookies, and Postgres quota enforcement before branching into bounded agent orchestration, optional parallel day workers, retrieval/tools, and OpenTelemetry export.',
      nodes: [
        {
          id: 'next-ui',
          label: 'Next.js Chat, Citations & Map',
          layer: 'Frontend',
          summary: 'SSE chat workspace, day cards, accessible citation dialog, and Leaflet map',
          mechanism: 'Renders server-validated itineraries and coord_tool_result_id-backed map pins only.',
          failureBehavior: 'Disconnects abort streams cleanly; preserves last saved version on error.',
        },
        {
          id: 'fastapi-gw',
          label: 'FastAPI Auth & SSE Gateway',
          layer: 'API & SSE',
          summary: 'Bearer auth, rate limits, Pacific-time daily quota guard, and SSE streaming',
          mechanism: 'Emits X-Request-ID, tool progress events, 15s heartbeats, and terminal done/error.',
          failureBehavior: 'Maps pre-stream errors to HTTP codes and mid-stream failures to SSE error.',
        },
        {
          id: 'agent-core',
          label: 'Bounded Agent & Deep Planner',
          layer: 'Agent',
          summary: 'Intent classification, context budgeting, plan/act loop, and parallel day workers',
          mechanism: 'Enforces 8 plan/act steps, 2 repair turns, and optional parallel day planning.',
          failureBehavior: 'Falls back cleanly or preserves previous itinerary on unrecoverable repair failure.',
        },
        {
          id: 'tool-rag',
          label: 'Tool Runtime, RAG & External Providers',
          layer: 'Tools & RAG',
          summary: 'Hybrid pgvector/BM25 retrieval, Open-Meteo, Frankfurter, Nominatim, synthetic quotes',
          mechanism: 'Runs concurrent batches via asyncio.gather; logs evidence into tool_results.',
          failureBehavior: 'Tool timeouts and no-data results turn into explicit structured observations.',
        },
        {
          id: 'pg-unified',
          label: 'PostgreSQL + pgvector Store',
          layer: 'Persistence',
          summary: 'Owner-scoped trips, immutable versions, tool ledger, cache, quotas, and chunks',
          mechanism: 'Optimistic revision checks prevent concurrent overwrite conflicts (HTTP 409).',
          failureBehavior: 'Atomic transactions leave prior itinerary versions intact on failure.',
        },
        {
          id: 'obs-stack',
          label: 'OTel, Prometheus, Grafana & Jaeger',
          layer: 'Observability',
          summary: 'End-to-end request spans, token/shadow-cost telemetry, and eval snapshots',
          mechanism: 'Propagates trace context across async tasks and thread workers.',
          failureBehavior: 'Disabled cleanly when OTEL_EXPORTER_OTLP_ENDPOINT is unset.',
        },
      ],
      edges: [
        { from: 'next-ui', to: 'fastapi-gw', protocol: 'HTTPS / POST SSE' },
        { from: 'fastapi-gw', to: 'agent-core', protocol: 'Quota-Admitted Loop' },
        { from: 'agent-core', to: 'tool-rag', protocol: 'Bounded Typed Calls' },
        { from: 'tool-rag', to: 'pg-unified', protocol: 'Ledger + pgvector SQL' },
        { from: 'fastapi-gw', to: 'obs-stack', protocol: 'OTLP + /metrics' },
      ],
    },
    {
      id: 'sse-orchestration',
      title: 'SSE Streaming & Cooperative Cancellation',
      subtitle: 'Real-time progress events without leaking unvalidated intermediate model tokens.',
      description:
        'Both /api/chat and /api/chat/stream share Agent.chat. Streaming uses a 32-event queue emitting call-correlated tool progress and 15-second heartbeats while buffering prose until deterministic validation passes.',
      nodes: [
        {
          id: 'sse-start',
          label: 'message_start + : heartbeat',
          layer: 'API & SSE',
          summary: 'Opens text/event-stream with X-Request-ID and 15s keep-alive comments',
          mechanism: 'Disables proxy buffering and correlates stream lifetime to http.disconnect.',
          failureBehavior: 'Pre-stream validation failures return standard JSON HTTP 4xx errors.',
        },
        {
          id: 'tool-events',
          label: 'tool_start / tool_end Stream',
          layer: 'Tools & RAG',
          summary: 'Publishes call ID, tool name, field names only, status, and duration',
          mechanism: 'Exposes real execution progress while redacting argument values and raw URLs.',
          failureBehavior: 'Parallel interleaved calls stay correlated by unique call ID.',
        },
        {
          id: 'cancel-guard',
          label: 'Disconnect & Timeout Guard',
          layer: 'Agent',
          summary: 'Cooperative cancellation on client abort or 900s request ceiling',
          mechanism: 'Closes owned httpx/Gemini async clients and stops retries immediately.',
          failureBehavior: 'Refunds uncommitted minute reservations; retains committed daily usage.',
        },
        {
          id: 'post-val-emit',
          label: 'Validated token → citations → done',
          layer: 'Frontend',
          summary: 'Streams server-authored chunks only after validate_itinerary & DB commit',
          mechanism: 'Emits validated itinerary_update, citations, budget_met, and preference_proposal.',
          failureBehavior: 'Terminal stream ends in exactly one done or typed error event.',
        },
      ],
      edges: [
        { from: 'sse-start', to: 'tool-events', protocol: 'Event Sink (cap 32)' },
        { from: 'tool-events', to: 'cancel-guard', protocol: 'Disconnect Watch' },
        { from: 'cancel-guard', to: 'post-val-emit', protocol: 'Post-Validation Gate' },
      ],
    },
    {
      id: 'rag-pipeline',
      title: 'Hybrid Retrieval, Fusion & Cross-Encoder Reranking',
      subtitle: 'Wikivoyage chunk retrieval combining dense vectors, lexical signals, RRF, and reranking.',
      description:
        'Travel queries mix semantic concepts with exact entity names. Candidate lists from pgvector and FTS/BM25 fuse via Reciprocal Rank Fusion before optional cross-encoder reranking scores up to 30 candidates.',
      nodes: [
        {
          id: 'wiki-corpus',
          label: 'Wikivoyage Corpus & Attribution',
          layer: 'Persistence',
          summary: 'Chunked travel articles preserving source URLs and CC BY-SA 4.0 licenses',
          mechanism: 'Ingested into documents & document_chunks tables with vector embeddings.',
          failureBehavior: 'Incomplete regional coverage triggers explicit gaps rather than fabrication.',
        },
        {
          id: 'dense-lex',
          label: 'Vector (pgvector) + FTS / BM25',
          layer: 'Tools & RAG',
          summary: 'Dual candidate retrieval capturing both semantic similarity and exact terms',
          mechanism: 'pgvector similarity paired with Postgres ts_rank_cd or cached BM25Okapi.',
          failureBehavior: 'Lightweight hosted mode uses FTS directly without local embedding weights.',
        },
        {
          id: 'rrf-rerank',
          label: 'RRF Fusion + Cross-Encoder Rerank',
          layer: 'Agent',
          summary: 'Reciprocal Rank Fusion feeding cross-encoder rescoring of up to 30 chunks',
          mechanism: 'Raises Recall@5 to 0.84 on 29 labeled queries (hybrid+rerank).',
          failureBehavior: 'Serializes access to shared local embedding/reranker models cleanly.',
        },
        {
          id: 'literal-ground',
          label: 'Literal Excerpt Grounding',
          layer: 'Tools & RAG',
          summary: 'Verifies proposed activity names appear literally in cited passages',
          mechanism: 'Admits grounded place names before structured itinerary generation.',
          failureBehavior: 'Prevents invented venue names on explicit city/date trips.',
        },
      ],
      edges: [
        { from: 'wiki-corpus', to: 'dense-lex', protocol: 'Chunk Embeddings + Index' },
        { from: 'dense-lex', to: 'rrf-rerank', protocol: 'Top-K Candidate Lists' },
        { from: 'rrf-rerank', to: 'literal-ground', protocol: 'Top-10 Passages' },
      ],
    },
    {
      id: 'tools-validation',
      title: 'Typed Tool Runtime, Evidence Ledger & Deterministic Validation',
      subtitle: 'Provider routing, external/synthetic tools, tool_results ledger, and repair loop.',
      description:
        'Every quote, weather check, currency rate, and map coordinate enters through Pydantic-validated tools stored in tool_results. The deterministic validate_itinerary gate audits the final JSON before any version saves.',
      nodes: [
        {
          id: 'llm-router',
          label: 'ManagedProvider & Routing',
          layer: 'Agent',
          summary: 'Config-driven Gemini, Ollama, and Replay routing with quota tracking',
          mechanism: 'Separates extract vs planning roles and handles 429/5xx backoff.',
          failureBehavior: 'Claude/Bedrock remain replay-only until verified recordings exist.',
        },
        {
          id: 'ext-tools',
          label: 'External APIs & Synthetic Inventory',
          layer: 'Tools & RAG',
          summary: 'Open-Meteo, Frankfurter, Nominatim, plus synthetic flights & hotels',
          mechanism: 'Caches HTTP responses in tool_http_cache; enforces strict per-tool deadlines.',
          failureBehavior: 'Missing geocodes warn and leave map pins unmapped.',
        },
        {
          id: 'ledger',
          label: 'tool_results Evidence Ledger',
          layer: 'Persistence',
          summary: 'Server-owned evidence store binding quote IDs, amounts, and coordinates',
          mechanism: 'Validates conversation ownership of every referenced evidence ID.',
          failureBehavior: 'Cross-conversation or forged evidence IDs fail validation.',
        },
        {
          id: 'det-val',
          label: 'validate_itinerary + Repair Gate',
          layer: 'Agent',
          summary: 'Deterministic schema, overlap, budget, citation, and edit-locality checks',
          mechanism: 'Matches prices within 0.01; keeps unknown fees null; allows 2 repair turns.',
          failureBehavior: 'Budget-only overruns return cheapest valid plan with budget_met=false.',
        },
      ],
      edges: [
        { from: 'llm-router', to: 'ext-tools', protocol: 'Schema Tool Calls' },
        { from: 'ext-tools', to: 'ledger', protocol: 'Evidence Envelope' },
        { from: 'ledger', to: 'det-val', protocol: 'Deterministic Audit' },
      ],
    },
    {
      id: 'persistence-observability',
      title: 'Owner-Scoped Versioning & Observability Pipeline',
      subtitle: 'Immutable itinerary versions, optimistic locking, OpenTelemetry spans, and Grafana.',
      description:
        'Accepted itineraries and edits append immutable versions in PostgreSQL using optimistic revision checks while exporting fine-grained trace spans, quota metrics, and offline evaluation snapshots.',
      nodes: [
        {
          id: 'trip-store',
          label: 'PostgresTripStore & Versions',
          layer: 'Persistence',
          summary: 'agent_conversations, agent_messages, agent_trips, and agent_itinerary_versions',
          mechanism: 'Optimistic revision checks reject concurrent overwrites with HTTP 409.',
          failureBehavior: 'Undo appends a new restored version without erasing audit history.',
        },
        {
          id: 'pref-gate',
          label: 'Preference Proposal Staging',
          layer: 'Agent',
          summary: 'Separates inferred conversation suggestions from persisted confirmed preferences',
          mechanism: 'Explicit confirmation merges valid closed-vocabulary fields atomically.',
          failureBehavior: 'Sensitive PII/health heuristics block invalid preference persistence.',
        },
        {
          id: 'otel-jaeger',
          label: 'OTel Collector & Jaeger Traces',
          layer: 'Observability',
          summary: 'Correlates agent.chat, retrieval.*, tool.*, and repair spans',
          mechanism: 'Follows OTel GenAI semantic conventions with safe error-type attributes.',
          failureBehavior: 'Omits raw prompt text and secrets from trace telemetry.',
        },
        {
          id: 'prom-grafana',
          label: 'Prometheus, Pushgateway & Grafana',
          layer: 'Observability',
          summary: 'Visualizes model p50/p95 latency, quota fraction, tokens, and labeled evals',
          mechanism: 'Separates synthetic harness runs from recorded evaluation snapshots.',
          failureBehavior: 'Shadow cost stays explicitly marked as an estimate ($0 free-tier spend).',
        },
      ],
      edges: [
        { from: 'pref-gate', to: 'trip-store', protocol: 'Atomic Revision Write' },
        { from: 'trip-store', to: 'otel-jaeger', protocol: 'OTLP Span Context' },
        { from: 'otel-jaeger', to: 'prom-grafana', protocol: 'Metrics + Snapshots' },
      ],
    },
  ] as TravelAgentArchitectureFlow[],
};

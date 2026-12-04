export interface RelaymarkDiagramNode {
  id: string;
  label: string;
  layer: 'Client' | 'API' | 'Cache & Bus' | 'Persistence' | 'Worker / AI' | 'Control';
  summary: string;
  mechanism: string;
  failureBehavior: string;
}

export interface RelaymarkDiagramEdge {
  from: string;
  to: string;
  protocol: string;
}

export interface RelaymarkArchitectureFlow {
  id:
    | 'high-level'
    | 'link-creation'
    | 'redirect-cache'
    | 'async-analytics'
    | 'abuse-detection'
    | 'mcp-boundary';
  title: string;
  subtitle: string;
  description: string;
  nodes: RelaymarkDiagramNode[];
  edges: RelaymarkDiagramEdge[];
}

export interface RelaymarkTradeOff {
  question: string;
  decision: string;
  tradeOff: string;
}

export interface RelaymarkPerfRow {
  profile: string;
  dataset: number;
  achievedRps: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  errorFraction: number;
  cacheHitRatio: number;
}

export interface RelaymarkEvalRow {
  variant: string;
  precision: string;
  recall: string;
  f1: string;
  fpr: string;
  notes: string;
}

export const relaymarkCaseStudy = {
  title: 'Relaymark',
  subtitle: 'Engineering a reliable, intelligent link management platform.',
  repoUrl: 'https://github.com/AndreasPr/Distributed-URL-Shortener',
  demoUrl: 'https://distributed-url-shortener-two.vercel.app/',
  metadata: [
    { label: 'Role', value: 'Independent Software Engineer' },
    { label: 'Category', value: 'Full-Stack Engineering, Distributed Systems, Applied AI' },
    { label: 'Project Type', value: 'Personal engineering product' },
    {
      label: 'Status',
      value: 'Independently developed with a public frontend demo and reproducible local stack',
    },
  ],
  stackGroups: [
    { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
    { label: 'Backend', items: ['Python', 'FastAPI', 'PostgreSQL', 'Redis'] },
    {
      label: 'Async & Events',
      items: ['Kafka', 'Redis Streams', 'Analytics Workers', 'Abuse Classification Workers'],
    },
    {
      label: 'Applied AI & MCP',
      items: ['Heuristic Scoring', 'Schema-Validated LLM Classification', 'Human Review', 'MCP Tools'],
    },
    {
      label: 'Observability & Infra',
      items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    },
  ],
  overview:
    'Relaymark is an independently developed, API-first link management platform built to work through the real engineering challenges behind reliable distributed systems. Rather than stopping at simple URL shortening, it models multi-tenant workspaces, scoped role-based access, cache-aside redirect resolution with lifecycle enforcement, asynchronous event processing for analytics and abuse review, and a read-only-by-default Model Context Protocol (MCP) boundary for AI agents.',
  problem: [
    'URL shortening looks trivial in a single-table CRUD demo, yet real link platforms combine asymmetric read/write workloads, strict lifecycle correctness, and untrusted destination risk.',
    'Redirects sit on the latency-sensitive critical path, while click analytics, destination risk triage, and operational observability must avoid slowing down or breaking resolution. At the same time, exposing workspace actions to AI agents introduces authorization and mutation-safety risks if tools bypass API boundaries.',
  ],
  requirements: [
    {
      title: 'API-First Multi-Tenancy & Access Boundaries',
      detail:
        'Isolate links, analytics, and review queues across workspaces with read/write/admin API-key scopes and verified human JWT guards for platform-level moderation.',
    },
    {
      title: 'Fast, Correct Redirect Resolution',
      detail:
        'Keep hot redirects in Redis while enforcing deletion, expiration, and abuse-block lifecycle states without returning stale blocked links.',
    },
    {
      title: 'Decoupled Analytics & Safety Pipelines',
      detail:
        'Publish click and moderation events asynchronously with idempotent database writes so duplicate deliveries do not inflate counts.',
    },
    {
      title: 'Constrained AI & Agent Integration',
      detail:
        'Combine deterministic URL heuristics with optional schema-validated LLM classification for human review, and restrict MCP tools to API calls that default to read-only.',
    },
  ],
  userFeatures: [
    {
      title: 'Multi-Tenant Workspaces & Scoped Keys',
      description:
        'Separate workspaces with role-based permissions separating public redirects, read analytics, write link creation/deletion, and human-verified moderation.',
    },
    {
      title: 'Link Lifecycle & Bulk Operations',
      description:
        'Random short-code generation backed by PostgreSQL uniqueness constraints and bounded retries, custom aliases, expiration/deletion controls, and bulk creation workflows.',
    },
    {
      title: 'Workspace Analytics Views',
      description:
        'Time-windowed click telemetry aggregated asynchronously by idempotent workers rather than synchronous write amplification on the redirect path.',
    },
    {
      title: 'Abuse Review Queue',
      description:
        'Links flagged by deterministic heuristics and optional LLM classification enter a review workflow with explainable signals rather than silent opaque mutating.',
    },
    {
      title: 'MCP Interface for AI Agents',
      description:
        'Typed on-demand tools allowing AI assistants to inspect workspace links, summarize analytics, and list flagged items through the authenticated API.',
    },
  ],
  engineeringDecisions: [
    {
      title: 'Random short codes with DB uniqueness + bounded retries',
      detail:
        'Generating random short codes backed by PostgreSQL uniqueness and bounded retries avoids distributed sequence coordination across replicas while keeping collision recovery deterministic.',
    },
    {
      title: 'Cache-aside with single-flight, negative caching, and circuit breaker',
      detail:
        'Redis absorbs repeated reads using short leases/single-flight to curb stampedes, caches missing keys briefly (negative caching), and trips a circuit breaker back to PostgreSQL on Redis degradation.',
    },
    {
      title: 'Swappable event bus adapter (Kafka / Redis Streams)',
      detail:
        'Abstracting the event interface lets local development run lightly on Redis Streams while supporting Kafka consumer groups for partitioned asynchronous workers.',
    },
    {
      title: 'Durable abuse outbox vs bounded in-memory click queue',
      detail:
        'Abuse classification uses a separate durable outbox on creation, whereas click telemetry uses a bounded in-memory publisher with retries so redirect latency stays isolated from broker stalls.',
    },
  ],
  aiIntegration: {
    summary:
      'AI is applied conservatively in two bounded places: asynchronous abuse classification to assist human moderators, and an MCP server exposing workspace context to external AI agents.',
    pillars: [
      {
        title: 'Deterministic Heuristic Gate Before Inference',
        detail:
          'Lexical features inspect homoglyphs, IDN/Punycode, IP literals, path depth, hex/high-entropy hostnames, nested shortener patterns, and long base64 queries—never fetching destination HTML.',
      },
      {
        title: 'Schema-Validated LLM Classification',
        detail:
          'Only ambiguous mid-band scores (gray_low=0.15 to gray_high=0.65) escalate to LLM providers, returning structured verdicts (allow, suspicious, malicious) validated against a strict schema.',
      },
      {
        title: 'Human-in-the-Loop Moderation',
        detail:
          'LLM output informs a human review queue; platform-admin moderation endpoints reject API keys and require verified human JWT authentication.',
      },
      {
        title: 'Typed, Read-Only-by-Default MCP Boundary',
        detail:
          'The MCP server calls FastAPI endpoints with explicit workspace scopes, logs tool invocations, and exposes read operations by default with no direct database access.',
      },
    ],
  },
  securityAndReliability: [
    'Rate limiting on public redirects and write endpoints to throttle abusive traffic spikes.',
    'Database fallback when the Redis cache breaker opens, keeping link resolution available during cache outages.',
    'Lifecycle validation verifying active status, expiration, and moderation state before issuing HTTP redirects.',
    'Scoped API-key isolation per workspace plus human JWT and email-verification guards on global moderation.',
    'No destination crawling or HTML fetching during abuse scoring, eliminating SSRF exposure from untrusted URLs.',
  ],
  testingAndObservability: {
    testing: [
      'Unit and integration suite (make check, make test-integration) running 443 tests with 93.67% backend coverage against disposable PostgreSQL and Redis Testcontainers.',
      'Frontend quality gates (make frontend-check, ESLint, unit tests, and Playwright E2E specs) plus dedicated MCP lint, type, and test checks (make mcp-test).',
      'Chaos disruption scripts (make chaos) exercising Redis/worker failures in Docker Compose and local kind Kubernetes clusters.',
      'Terraform formatting, validation, TFLint, and Checkov security checks (make tf-fmt, tf-validate, tf-lint, tf-sec) runnable without AWS credentials.',
    ],
    observability: [
      'OpenTelemetry distributed tracing exported to Jaeger for end-to-end inspection across API, cache, and worker spans.',
      'Prometheus metrics and alert rules paired with provisioned Grafana dashboards (metrics restricted to internal access in Kubernetes overlays).',
      'Dedicated /health dependency-readiness and /livez dependency-independent Kubernetes probes.',
    ],
  },
  tradeOffs: [
    {
      question: 'Why is Redis used alongside PostgreSQL?',
      decision: 'Cache-aside hot reads with PostgreSQL as the source of truth.',
      tradeOff:
        'Redis serves repeated short-code lookups in single-digit milliseconds and supports negative caching, while PostgreSQL remains authoritative for durability, uniqueness, and relational workspace state.',
    },
    {
      question: 'Why are analytics processed asynchronously?',
      decision: 'Decouple click ingestion from the HTTP redirect critical path.',
      tradeOff:
        'Writing synchronous click rows on every redirect adds lock contention and latency. Queuing events to Kafka or Redis Streams keeps redirects responsive at the cost of eventual analytics consistency and potential drops under extreme queue overflow.',
    },
    {
      question: 'How do lifecycle checks affect redirect performance?',
      decision: 'Verify lifecycle and moderation state on PostgreSQL even after positive cache hits.',
      tradeOff:
        'Consulting PostgreSQL for lifecycle/abuse status prevents serving deleted or newly blocked links, but means a PostgreSQL outage still affects redirects even when Redis is healthy.',
    },
    {
      question: 'Why does idempotency matter for event processing?',
      decision: 'Stable event IDs paired with idempotent database writes in analytics workers.',
      tradeOff:
        'At-least-once delivery and retry of timed-out publications can replay the same click event; deduplicating on stable event IDs preserves accurate analytics effects without claiming exactly-once transport.',
    },
    {
      question: 'Why combine LLM classification with deterministic heuristics?',
      decision: 'Gate LLM inference behind explainable lexical scoring (0.15–0.65 gray band).',
      tradeOff:
        'Heuristics filter obvious low-risk and clear lexical flags cheaply with sub-millisecond overhead, reserving costly LLM calls for ambiguous cases—though low-score evasion can bypass the LLM.',
    },
    {
      question: 'Why is human review important in the abuse pipeline?',
      decision: 'Treat model verdicts as triage signals, not autonomous irreversible bans.',
      tradeOff:
        'Both heuristics and LLMs exhibit false positives (e.g., legitimate auth URLs with long tokens) and missed detections; human review prevents silent breakage of valid workspace links.',
    },
    {
      question: 'Why do MCP tools have restricted access by default?',
      decision: 'API-only transport, read-only default tools, and audited invocations.',
      tradeOff:
        'Preventing direct database queries and restricting destructive or global moderation tools reduces the blast radius of prompt injection or misconfigured agent loops.',
    },
  ] as RelaymarkTradeOff[],
  performanceEvidence: {
    hardwareContext:
      'Measured locally on Apple M2 Pro (12 cores), 32 GB RAM, Docker Desktop limits (12 cores / 8 GB RAM), k6 v2.0.0, against a 10,000-URL dataset. Runs shorter than 1 minute include warmup.',
    rows: [
      {
        profile: 'Load',
        dataset: 10000,
        achievedRps: 100,
        p50Ms: 4.128,
        p95Ms: 8.868,
        p99Ms: 34.169,
        errorFraction: 0,
        cacheHitRatio: 0.793,
      },
      {
        profile: 'Stress',
        dataset: 10000,
        achievedRps: 240,
        p50Ms: 254.439,
        p95Ms: 840.454,
        p99Ms: 1044.62,
        errorFraction: 0,
        cacheHitRatio: 0.889,
      },
      {
        profile: 'Spike',
        dataset: 10000,
        achievedRps: 245,
        p50Ms: 130.262,
        p95Ms: 602.694,
        p99Ms: 690.378,
        errorFraction: 0,
        cacheHitRatio: 0.775,
      },
    ] as RelaymarkPerfRow[],
    kindGateNote:
      'Controlled local kind Kubernetes load gate passed 151 iterations with 0 drops/errors and 23.64 ms redirect p95.',
  },
  evalEvidence: {
    methodology:
      'Evaluated locally (2026-10-29) on a sanitized 200-URL snapshot (100 Tranco benign, 100 OpenPhish malicious) split into 96 train / 40 dev / 64 domain-separated held-out test examples (29 benign, 35 malicious), with gray_low=0.15 and gray_high=0.65. No target pages were fetched.',
    rows: [
      {
        variant: 'Original 61 / Frozen Old Scorer',
        precision: '100%',
        recall: '9.38% (3/32)',
        f1: '17.14%',
        fpr: '0%',
        notes: 'Baseline before lexical feature update; missed 29 malicious URLs.',
      },
      {
        variant: 'Domain-Separated 64 / New Heuristics (No LLM)',
        precision: '100%',
        recall: '37.14% (13/35)',
        f1: '54.17%',
        fpr: '0%',
        notes: 'All 13 positives marked suspicious (0 automatic blocks); 22 malicious missed.',
      },
      {
        variant: 'Synthetic Prompt-Injection Challenge (16 cases)',
        precision: '100%',
        recall: '16/16 correct',
        f1: '—',
        fpr: '0%',
        notes: 'Verified across heuristics, llama3.2:3b, and gemini-3.1-flash-lite; synthetic only.',
      },
    ] as RelaymarkEvalRow[],
  },
  knownLimitations: [
    'The public Vercel frontend demo uses bundled sample data and simulated client interactions; it is not backed by a live hosted production API.',
    'AWS infrastructure (VPC, RDS, ElastiCache, MSK/ECS/EKS patterns) and Terraform modules are validated only (terraform validate / Checkov) and have never been deployed to live AWS to avoid paid infrastructure costs.',
    'Single-region local Compose and kind deployments do not prove multi-region scalability, multi-AZ failover, or sustained 10,000 req/s / 100M URL capacity.',
    'Click telemetry uses a bounded in-memory publisher with retries rather than a durable outbox, so abrupt API crashes or prolonged broker outages can lose click events.',
    'Positive Redis cache hits still query PostgreSQL for lifecycle/abuse checks, meaning PostgreSQL availability remains required on the redirect path.',
    'Abuse heuristics do not crawl destination pages; held-out recall of 37.14% leaves 22/35 malicious examples unflagged, and reused-holdout evaluation cannot establish real-world production phishing accuracy.',
    'Workspace scoping is enforced in the application tier; database Row-Level Security (RLS) policies remain future work.',
  ],
  lessonsLearned: [
    'Separating synchronous redirect correctness from asynchronous telemetry forces explicit choices about failure modes: bounded queues protect tail latency at the price of eventual consistency and explicit loss boundaries.',
    'Combining deterministic lexical features with schema-validated LLMs makes AI behavior inspectable and testable, whereas ungrounded end-to-end LLM gating hides recall gaps.',
    'Documenting negative results, failed chaos runs, and exact sample sizes alongside passing benchmarks builds far stronger engineering credibility than cherry-picking best-case numbers.',
  ],
  futureImprovements: [
    'Enforce PostgreSQL Row-Level Security (RLS) policies in addition to application-level workspace scoping.',
    'Move click-event publication to a transactional/durable outbox if strict lossless click accounting is required.',
    'Evaluate abuse classifiers on fresh, temporally separated campaign holdouts to measure generalization beyond the 200-URL snapshot.',
    'Add external synthetic availability probes and cache-cohort freshness SLIs over sustained multi-day runs.',
  ],
  architectureFlows: [
    {
      id: 'high-level',
      title: 'High-Level System Architecture',
      subtitle: 'API-first core serving Next.js workspaces, HTTP redirects, async workers, and MCP agents.',
      description:
        'Requests enter through the FastAPI gateway with rate limiting and OpenTelemetry tracing. PostgreSQL stores authoritative workspace, link, and verdict state; Redis accelerates hot lookups; Kafka or Redis Streams decouples analytics and abuse workers.',
      nodes: [
        {
          id: 'clients',
          label: 'Next.js UI & API Clients',
          layer: 'Client',
          summary: 'Human workspace dashboard and scoped REST API consumers',
          mechanism: 'Authenticated via human JWT or workspace-scoped X-API-Key headers.',
          failureBehavior: 'Public demo falls back to bundled sample data when no backend is attached.',
        },
        {
          id: 'mcp-srv',
          label: 'MCP Server',
          layer: 'Control',
          summary: 'On-demand typed tools for AI agents (read-only by default)',
          mechanism: 'Proxies validated tool calls to FastAPI endpoints; no direct DB access.',
          failureBehavior: 'Rejects admin moderation tools when operating on workspace API keys.',
        },
        {
          id: 'fastapi-core',
          label: 'FastAPI Service',
          layer: 'API',
          summary: 'Rate-limited REST API, redirect engine, and lifecycle validation',
          mechanism: 'Exports OpenTelemetry spans and Prometheus metrics; exposes /health and /livez.',
          failureBehavior: 'Degrades gracefully when Redis fails via circuit breaker to PostgreSQL.',
        },
        {
          id: 'redis',
          label: 'Redis Cache',
          layer: 'Cache & Bus',
          summary: 'Cache-aside short-code store with single-flight and negative caching',
          mechanism: 'Short leases curb cache stampedes; negative TTLs shield DB from 404 bursts.',
          failureBehavior: 'Circuit breaker bypasses Redis cleanly on repeated connection errors.',
        },
        {
          id: 'postgres',
          label: 'PostgreSQL',
          layer: 'Persistence',
          summary: 'Authoritative relational store for workspaces, links, analytics, and outbox',
          mechanism: 'Unique short-code constraints, lifecycle flags, and idempotent click tables.',
          failureBehavior: 'Required for writes and lifecycle validation; outages return 5xx.',
        },
        {
          id: 'workers',
          label: 'Kafka / Redis Streams Workers',
          layer: 'Worker / AI',
          summary: 'Asynchronous click aggregation and heuristic + LLM abuse triage',
          mechanism: 'Idempotent click consumers and schema-validated LLM classification workers.',
          failureBehavior: 'DLQ capture and bounded retry backoff protect downstream storage.',
        },
      ],
      edges: [
        { from: 'clients', to: 'fastapi-core', protocol: 'HTTPS / REST' },
        { from: 'mcp-srv', to: 'fastapi-core', protocol: 'Scoped API Calls' },
        { from: 'fastapi-core', to: 'redis', protocol: 'Cache-Aside Lookup' },
        { from: 'fastapi-core', to: 'postgres', protocol: 'SQL + Lifecycle Check' },
        { from: 'fastapi-core', to: 'workers', protocol: 'Async Event Bus' },
      ],
    },
    {
      id: 'link-creation',
      title: 'Link Creation Flow',
      subtitle: 'Authenticated link registration with collision handling and durable abuse queuing.',
      description:
        'Write-scoped requests validate destination URLs, assign or generate unique short codes with bounded retries, persist the record alongside a durable abuse outbox entry, and prime cache state.',
      nodes: [
        {
          id: 'write-req',
          label: 'POST /links Request',
          layer: 'Client',
          summary: 'Workspace-scoped create request with destination URL and optional alias',
          mechanism: 'Validates X-API-Key write scope or verified human JWT and rate limits.',
          failureBehavior: 'Returns 401/403 on missing scope or 429 on rate-limit breach.',
        },
        {
          id: 'url-val',
          label: 'URL & Code Generator',
          layer: 'API',
          summary: 'Normalizes target URL and generates random short code',
          mechanism: 'Avoids sequence coordination across replicas via random base62 codes.',
          failureBehavior: 'Rejects malformed URLs with 422 before hitting persistence.',
        },
        {
          id: 'pg-tx',
          label: 'PostgreSQL Transaction',
          layer: 'Persistence',
          summary: 'Atomic insert of link record + durable abuse outbox row',
          mechanism: 'Unique index catches rare code collisions and triggers bounded retry.',
          failureBehavior: 'Exhausting retry budget returns deterministic conflict error.',
        },
        {
          id: 'abuse-outbox',
          label: 'Abuse Outbox Relay',
          layer: 'Worker / AI',
          summary: 'Dispatches newly created link for asynchronous heuristic/LLM evaluation',
          mechanism: 'Separate durable outbox prevents silent loss of newly created URL checks.',
          failureBehavior: 'Link remains inspectable; pending verdict updates asynchronously.',
        },
      ],
      edges: [
        { from: 'write-req', to: 'url-val', protocol: 'Authz + Validation' },
        { from: 'url-val', to: 'pg-tx', protocol: 'Bounded Collision Retry' },
        { from: 'pg-tx', to: 'abuse-outbox', protocol: 'Durable Outbox Trigger' },
      ],
    },
    {
      id: 'redirect-cache',
      title: 'Redirect & Cache-Resolution Flow',
      subtitle: 'Single-flight Redis caching paired with authoritative lifecycle verification.',
      description:
        'Hot short codes resolve through Redis single-flight leases and negative caching, while PostgreSQL lifecycle checks enforce expiration, deletion, and blocked moderation verdicts before issuing a redirect.',
      nodes: [
        {
          id: 'get-code',
          label: 'GET /{short_code}',
          layer: 'Client',
          summary: 'Public latency-sensitive HTTP redirect lookup',
          mechanism: 'Rate-limited at ingress; emits OpenTelemetry trace context.',
          failureBehavior: 'Excess burst requests receive 429.',
        },
        {
          id: 'redis-sf',
          label: 'Redis Single-Flight & Negative Cache',
          layer: 'Cache & Bus',
          summary: 'Coalesces concurrent cache misses and caches known 404s briefly',
          mechanism: 'Circuit breaker skips Redis automatically if error threshold trips.',
          failureBehavior: 'Timeout fallback queries PostgreSQL directly.',
        },
        {
          id: 'lifecycle-pg',
          label: 'PostgreSQL Lifecycle Guard',
          layer: 'Persistence',
          summary: 'Checks active status, expiry, deletion, and abuse block verdict',
          mechanism: 'Authoritative check runs even on positive cache hits.',
          failureBehavior: 'Returns 404/410 for deleted/expired or blocked notice for malicious links.',
        },
        {
          id: 'click-emit',
          label: 'Bounded Click Queue',
          layer: 'API',
          summary: 'Non-blocking enqueue of click event with stable UUID',
          mechanism: 'Bounded retries keep slow brokers from stalling HTTP 307/302 response.',
          failureBehavior: 'Drops oldest/excess events if queue saturates rather than timing out redirect.',
        },
      ],
      edges: [
        { from: 'get-code', to: 'redis-sf', protocol: 'Cache-Aside Lookup' },
        { from: 'redis-sf', to: 'lifecycle-pg', protocol: 'Miss / Lifecycle Verify' },
        { from: 'lifecycle-pg', to: 'click-emit', protocol: '307 Redirect + Async Emit' },
      ],
    },
    {
      id: 'async-analytics',
      title: 'Asynchronous Analytics Pipeline',
      subtitle: 'Idempotent click aggregation across Kafka or Redis Streams adapters.',
      description:
        'Click events carrying stable event IDs traverse the configured event bus adapter into worker consumers that deduplicate retries and update workspace rollups safely.',
      nodes: [
        {
          id: 'event-pub',
          label: 'Event Bus Adapter',
          layer: 'API',
          summary: 'Unified publisher interface over Kafka or Redis Streams',
          mechanism: 'Assigns stable event_id before publish; retries ambiguous timeouts.',
          failureBehavior: 'Logs bounded drop metrics if in-memory buffer saturates.',
        },
        {
          id: 'stream-bus',
          label: 'Kafka / Redis Streams',
          layer: 'Cache & Bus',
          summary: 'Partitioned event transport decoupling API pods from worker throughput',
          mechanism: 'Consumer groups distribute click bursts across worker replicas.',
          failureBehavior: 'Dead-letter queue (DLQ) retains malformed or poison payloads.',
        },
        {
          id: 'analytics-worker',
          label: 'Analytics Consumer Worker',
          layer: 'Worker / AI',
          summary: 'Consumes click batches and updates aggregate counters',
          mechanism: 'Uses PostgreSQL conflict-safe idempotent inserts keyed by event_id.',
          failureBehavior: 'Retries transient DB locks; routes unrecoverable errors to DLQ.',
        },
        {
          id: 'analytics-pg',
          label: 'Analytics Tables & Grafana',
          layer: 'Persistence',
          summary: 'Workspace queryable click history and Prometheus worker lag metrics',
          mechanism: 'Served via read-scoped API endpoints and workspace UI.',
          failureBehavior: 'Eventual consistency lag visible via consumer-lag metrics.',
        },
      ],
      edges: [
        { from: 'event-pub', to: 'stream-bus', protocol: 'Stable Event ID' },
        { from: 'stream-bus', to: 'analytics-worker', protocol: 'Consumer Batch' },
        { from: 'analytics-worker', to: 'analytics-pg', protocol: 'Idempotent Upsert' },
      ],
    },
    {
      id: 'abuse-detection',
      title: 'AI-Assisted Abuse Detection Pipeline',
      subtitle: 'Deterministic lexical gating paired with schema-validated LLM triage and human review.',
      description:
        'Destination URLs are evaluated purely lexically—never crawled—using deterministic heuristics. Only gray-band scores escalate to LLM classification, and human operators adjudicate flagged links.',
      nodes: [
        {
          id: 'heuristics',
          label: 'Deterministic Heuristic Scorer',
          layer: 'Worker / AI',
          summary: 'Fast lexical scoring without fetching target pages',
          mechanism: 'Checks homoglyphs, Punycode/IDN, IP literals, entropy, nested shorteners, base64.',
          failureBehavior: 'Zero external network calls eliminate SSRF surface.',
        },
        {
          id: 'gray-gate',
          label: 'Gray-Band Gate (0.15 – 0.65)',
          layer: 'Control',
          summary: 'Routes unambiguous URLs cheaply and escalates uncertain cases',
          mechanism: 'Threshold grid tuned on dev split (96/40/64 held-out protocol).',
          failureBehavior: 'Low-score evasion (<0.15) bypasses LLM inference unless manually reported.',
        },
        {
          id: 'llm-classifier',
          label: 'Schema-Validated LLM Provider',
          layer: 'Worker / AI',
          summary: 'Structured classification for ambiguous links (Gemini / Ollama / FakeProvider)',
          mechanism: 'Validates JSON schema strictly; strips query sensitivity precautions documented.',
          failureBehavior: 'Provider timeout falls back cleanly to heuristic verdict without crashing worker.',
        },
        {
          id: 'human-queue',
          label: 'Human Review Workflow',
          layer: 'API',
          summary: 'Moderation queue requiring verified human JWT authentication',
          mechanism: 'Operators confirm allow or block; API keys are rejected on global moderation.',
          failureBehavior: 'Flagged items default to reviewable suspicious state rather than blind blocks.',
        },
      ],
      edges: [
        { from: 'heuristics', to: 'gray-gate', protocol: 'Score ∈ [0, 1]' },
        { from: 'gray-gate', to: 'llm-classifier', protocol: 'Ambiguous Only' },
        { from: 'llm-classifier', to: 'human-queue', protocol: 'Structured Verdict' },
      ],
    },
    {
      id: 'mcp-boundary',
      title: 'MCP Integration & API Boundary',
      subtitle: 'Scoped, audited, read-only-by-default agent tooling over the FastAPI layer.',
      description:
        'AI agents connect to the MCP server using workspace-scoped credentials. Every tool executes via typed FastAPI REST endpoints with strict schema validation and zero direct SQL access.',
      nodes: [
        {
          id: 'agent-client',
          label: 'AI Agent / MCP Client',
          layer: 'Client',
          summary: 'LLM assistant requesting workspace link or analytics context',
          mechanism: 'Invokes on-demand MCP tools instead of continuous background polling.',
          failureBehavior: 'Blocked from mutating links unless write tools are explicitly opted in.',
        },
        {
          id: 'mcp-tools',
          label: 'Typed MCP Tool Boundary',
          layer: 'Control',
          summary: 'Read-only default tools with structured input/output validation',
          mechanism: 'Audits every tool call; injects workspace X-API-Key header on upstream requests.',
          failureBehavior: 'Returns explicit authorization failure on human-only admin moderation calls.',
        },
        {
          id: 'api-authz',
          label: 'FastAPI Authz & Rate Limiter',
          layer: 'API',
          summary: 'Enforces identical tenant isolation and scope checks as web/REST clients',
          mechanism: 'Workspace queries isolate tenants; global moderation rejects API keys.',
          failureBehavior: '403 Forbidden returned for cross-tenant or elevated scope attempts.',
        },
        {
          id: 'pg-isolated',
          label: 'Workspace-Scoped Data',
          layer: 'Persistence',
          summary: 'Links, analytics summaries, and flagged items scoped to tenant ID',
          mechanism: 'Application-tier tenant filtering (DB RLS noted as future hardening).',
          failureBehavior: 'No raw SQL exposure to MCP server process.',
        },
      ],
      edges: [
        { from: 'agent-client', to: 'mcp-tools', protocol: 'MCP JSON-RPC' },
        { from: 'mcp-tools', to: 'api-authz', protocol: 'HTTPS + X-API-Key' },
        { from: 'api-authz', to: 'pg-isolated', protocol: 'Tenant-Scoped Query' },
      ],
    },
  ] as RelaymarkArchitectureFlow[],
};

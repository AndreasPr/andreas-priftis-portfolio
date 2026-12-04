import type { ProjectCaseStudy } from './types';

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: 'relaymark',
    title: 'Relaymark',
    subtitle: 'Multi-Tenant Link Management Platform & Agentic MCP Server',
    tagline:
      'Multi-tenant workspaces, role-based access control, asynchronous analytics, LLM-assisted abuse classification, and an MCP interface for AI agents.',
    category: 'Distributed Systems · Applied AI',
    timeframe: 'Independent Engineering',
    repoUrl: 'https://github.com/AndreasPr/Distributed-URL-Shortener',
    demoUrl: 'https://distributed-url-shortener-two.vercel.app/',
    route: '/projects/relaymark',
    stack: ['Python', 'Next.js', 'PostgreSQL', 'Redis', 'Kafka', 'Kubernetes', 'MCP'],
    summary:
      'Built a multi-tenant link management product with workspaces, role-based access, analytics, and an abuse review workflow; integrated an MCP interface for AI agents with LLM-assisted abuse classification, cache fallback, asynchronous processing, and automated quality checks.',
    highlights: [
      'Built a multi-tenant link management product with workspaces, role-based access, analytics, and an abuse review workflow.',
      'Integrated a Model Context Protocol (MCP) interface enabling AI agents to interact cleanly with workspace link operations.',
      'Implemented LLM-assisted abuse classification backed by an explicit human review workflow.',
      'Engineered Redis cache fallback and Kafka-driven asynchronous event processing for resilient redirect and analytics throughput.',
      'Enforced automated quality checks across backend, frontend, and MCP components deployed on Kubernetes.',
    ],
    architectureSummary:
      'Requests flow through a Next.js workspace interface and an MCP agent server into Python backend services backed by PostgreSQL for tenant-scoped state, Redis for low-latency redirect caching with graceful fallback, and Kafka for asynchronous analytics and LLM-assisted abuse classification.',
    architectureNodes: [
      {
        id: 'nextjs-ui',
        label: 'Next.js Workspace UI',
        layer: 'client',
        detail: 'Workspaces, RBAC controls, analytics views, and abuse review queue',
      },
      {
        id: 'mcp-interface',
        label: 'MCP Server Interface',
        layer: 'ai',
        detail: 'Structured tool interface exposing scoped link actions to AI agents',
      },
      {
        id: 'python-api',
        label: 'Python Service Layer',
        layer: 'api',
        detail: 'Multi-tenant authz, link resolution, and review workflow orchestration',
      },
      {
        id: 'redis-cache',
        label: 'Redis Cache + Fallback',
        layer: 'data',
        detail: 'Fast key lookup with deterministic fallback to primary storage',
      },
      {
        id: 'postgres-db',
        label: 'PostgreSQL',
        layer: 'data',
        detail: 'Tenant workspaces, RBAC roles, link metadata, and audit state',
      },
      {
        id: 'kafka-workers',
        label: 'Kafka Async Workers',
        layer: 'infra',
        detail: 'Event ingestion, analytics aggregation, and LLM abuse classification',
      },
    ],
    architectureEdges: [
      { from: 'nextjs-ui', to: 'python-api', label: 'REST / RBAC' },
      { from: 'mcp-interface', to: 'python-api', label: 'Scoped Agent Calls' },
      { from: 'python-api', to: 'redis-cache', label: 'Cache Lookup / Fallback' },
      { from: 'python-api', to: 'postgres-db', label: 'Tenant State' },
      { from: 'python-api', to: 'kafka-workers', label: 'Async Events & Abuse Triage' },
    ],
    verifiedMetrics: [
      {
        label: 'Core Capabilities',
        value: 'Workspaces · RBAC · Analytics',
        context: 'Multi-tenant isolation and role-scoped administration',
      },
      {
        label: 'Agent Integration',
        value: 'MCP Interface',
        context: 'Dedicated Model Context Protocol surface for AI agents',
      },
      {
        label: 'Safety & Moderation',
        value: 'LLM Abuse Review',
        context: 'LLM-assisted classification feeding an explicit review workflow',
      },
      {
        label: 'Reliability & Quality',
        value: 'Cache Fallback + CI',
        context: 'Asynchronous Kafka processing and automated checks across backend, frontend, and MCP',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Cache fallback over hard Redis dependency',
        rationale:
          'Redirect resolution prioritizes Redis for speed while falling back cleanly to PostgreSQL if cache keys miss or cache availability degrades.',
      },
      {
        title: 'Asynchronous abuse classification via Kafka',
        rationale:
          'Decoupling LLM-assisted abuse scoring from the synchronous link creation path prevents inference latency from impacting user workflows while preserving human review.',
      },
      {
        title: 'Unified quality gates across three surfaces',
        rationale:
          'Automated checks span backend services, frontend views, and MCP tool schemas so agent-facing contracts remain synchronized with core API behavior.',
      },
    ],
  },
  {
    slug: 'ai-travel-agent',
    title: 'AI Travel Agent',
    subtitle: 'Budget-Aware Conversational Planner with Grounded Hybrid Retrieval',
    tagline:
      'Grounded RAG planner featuring bounded tool calls, itinerary validation, preference confirmation, versioning, and benchmarked hybrid retrieval with reranking.',
    category: 'Applied AI · Agentic Systems',
    timeframe: 'Independent Engineering',
    repoUrl: 'https://github.com/AndreasPr/AI-Travel-Agent',
    demoUrl: 'https://ai-travel-agent-black.vercel.app/',
    route: '/projects/ai-travel-agent',
    stack: ['Python', 'Next.js', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG'],
    summary:
      'Developed a budget-aware conversational planner with grounded retrieval, bounded tool calls, itinerary validation, and versioning; benchmarked 8 retrieval modes on 29 labeled queries where hybrid retrieval with reranking achieved 84% Recall@5.',
    highlights: [
      'Developed a budget-aware conversational planner with grounded retrieval, bounded tool calls, itinerary validation, and versioning.',
      'Added explicit confirmation for user preferences before committing itinerary changes.',
      'Benchmarked 8 retrieval modes on 29 labeled queries; hybrid retrieval with reranking achieved 84% Recall@5.',
      'Evaluated agent checks, citation support, and end-to-end latency across retrieval configurations.',
    ],
    architectureSummary:
      'A Next.js conversational interface communicates with a FastAPI orchestration layer that enforces bounded tool execution, budget constraints, preference confirmation gates, and itinerary versioning atop PostgreSQL and pgvector.',
    architectureNodes: [
      {
        id: 'planner-ui',
        label: 'Next.js Planner UI',
        layer: 'client',
        detail: 'Conversational planning, explicit preference confirmation, and itinerary versions',
      },
      {
        id: 'fastapi-orchestrator',
        label: 'FastAPI Agent Runtime',
        layer: 'api',
        detail: 'Bounded tool-call loop, budget enforcement, and itinerary validation',
      },
      {
        id: 'hybrid-retriever',
        label: 'Hybrid Retriever + Reranker',
        layer: 'ai',
        detail: 'Vector + lexical retrieval fused with reranking (84% Recall@5 benchmarked)',
      },
      {
        id: 'pgvector-store',
        label: 'PostgreSQL + pgvector',
        layer: 'data',
        detail: 'Grounded travel corpus embeddings, itinerary versions, and user state',
      },
      {
        id: 'eval-harness',
        label: 'Evaluation Harness',
        layer: 'infra',
        detail: '29 labeled queries across 8 modes measuring Recall@5, citations, checks, and latency',
      },
    ],
    architectureEdges: [
      { from: 'planner-ui', to: 'fastapi-orchestrator', label: 'Turns & Confirmations' },
      { from: 'fastapi-orchestrator', to: 'hybrid-retriever', label: 'Grounded Queries' },
      { from: 'hybrid-retriever', to: 'pgvector-store', label: 'Vector + SQL Search' },
      { from: 'fastapi-orchestrator', to: 'pgvector-store', label: 'Versioned Itineraries' },
      { from: 'eval-harness', to: 'hybrid-retriever', label: '8-Mode Benchmark' },
    ],
    verifiedMetrics: [
      {
        label: 'Best Retrieval Accuracy',
        value: '84% Recall@5',
        numericValue: 84,
        unit: '%',
        context: 'Hybrid retrieval with reranking on the 29-query benchmark',
      },
      {
        label: 'Retrieval Modes Evaluated',
        value: '8 Modes',
        numericValue: 8,
        unit: 'modes',
        context: 'Comparative benchmark across retrieval and reranking strategies',
      },
      {
        label: 'Evaluation Dataset',
        value: '29 Labeled Queries',
        numericValue: 29,
        unit: 'queries',
        context: 'Measured alongside agent checks, citation support, and latency',
      },
      {
        label: 'Safety Guardrails',
        value: 'Bounded + Confirmed',
        context: 'Bounded tool calls, itinerary validation, versioning, and explicit user confirmation',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Bounded tool calls & explicit preference confirmation',
        rationale:
          'Preventing unbounded agent loops keeps latency and token spend predictable, while explicit confirmation guarantees inferred preferences are verified before altering itineraries.',
      },
      {
        title: 'Hybrid retrieval + reranking inside PostgreSQL/pgvector',
        rationale:
          'Combining lexical and dense vector signals with a reranking pass lifted benchmark Recall@5 to 84% on 29 labeled queries while keeping relational itinerary versioning in one database.',
      },
      {
        title: 'Itinerary validation & versioning',
        rationale:
          'Every revision is validated against budget and schedule constraints and stored as an immutable version, supporting deterministic rollback and citation inspection.',
      },
    ],
  },
];

export const getProjectBySlug = (slug: string): ProjectCaseStudy | undefined =>
  projectsData.find((project) => project.slug === slug);

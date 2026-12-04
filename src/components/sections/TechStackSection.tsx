import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { Reveal } from '@/src/components/animations/Reveal';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { TechIcon, type TechIconKey } from '@/src/components/icons/TechIcons';

interface ToolItem {
  label: string;
  icon: TechIconKey;
  icons?: string[];
  tooltip: string;
}

interface ToolCategory {
  title: string;
  items: ToolItem[];
}

const curatedToolCategories: ToolCategory[] = [
  {
    title: 'Frontend',
    items: [
      { label: 'React', icon: 'react', tooltip: 'Component architecture & interactive UI state' },
      { label: 'Next.js', icon: 'nextjs', tooltip: 'App Router interfaces in Relaymark & AI Travel Agent' },
      { label: 'TypeScript', icon: 'typescript', tooltip: 'Strict-mode type safety across frontend & tooling' },
      { label: 'JavaScript', icon: 'javascript', tooltip: 'Browser runtime, DOM APIs, and async workflows' },
      { label: 'Tailwind CSS', icon: 'tailwind', tooltip: 'Design-token utility styling and responsive grids' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { label: 'Python', icon: 'python', tooltip: 'Primary backend language for AI, APIs, and workers' },
      { label: 'Go', icon: 'go', tooltip: 'Concurrent backend services and systems tooling' },
      { label: 'FastAPI', icon: 'fastapi', tooltip: 'Typed async REST runtime powering AI Travel Agent' },
      { label: 'Flask', icon: 'flask', tooltip: 'Lightweight Python web services and API prototypes' },
      { label: 'REST APIs', icon: 'rest', tooltip: 'Multi-tenant contracts, validation, and pagination' },
    ],
  },
  {
    title: 'AI',
    items: [
      { label: 'RAG & Hybrid Search', icon: 'rag', tooltip: 'Dense + lexical retrieval evaluated on 29 queries' },
      { label: 'Embeddings & Reranking', icon: 'embeddings', tooltip: 'Reranked hybrid retrieval achieving 84% Recall@5' },
      { label: 'Agentic Systems', icon: 'agents', tooltip: 'Bounded tool execution and itinerary validation' },
      { label: 'Model Context Protocol', icon: 'mcp', tooltip: 'Agent-facing MCP server integrated in Relaymark' },
      { label: 'Evaluation & Guardrails', icon: 'evals', tooltip: 'Agent checks, citation support, and latency benchmarks' },
    ],
  },
  {
    title: 'Data',
    items: [
      { label: 'PostgreSQL', icon: 'postgresql', tooltip: 'Relational persistence, RBAC, and versioned state' },
      { label: 'pgvector', icon: 'pgvector', tooltip: 'In-database vector similarity search with SQL filters' },
      { label: 'SQL', icon: 'sql', tooltip: 'Query optimization and relational schema design' },
      { label: 'Redis', icon: 'redis', tooltip: 'Distributed caching with deterministic DB fallback' },
      { label: 'Kafka', icon: 'kafka', tooltip: 'Asynchronous analytics and abuse classification streams' },
    ],
  },
  {
    title: 'Infrastructure',
    items: [
      { label: 'AWS', icon: 'aws', tooltip: 'Certified Solutions Architect (Pro & Associate) & CloudOps' },
      { label: 'Docker', icon: 'docker', tooltip: 'Reproducible multi-service container builds' },
      { label: 'Kubernetes', icon: 'kubernetes', tooltip: 'Container orchestration for Relaymark services' },
      { label: 'Terraform', icon: 'terraform', tooltip: 'Infrastructure as code modules validated with TFLint & Checkov' },
      { label: 'GitHub Actions', icon: 'github-actions', tooltip: 'Automated CI checks across backend, UI, and MCP' },
    ],
  },
  {
    title: 'Engineering Tools',
    items: [
      { label: 'pytest', icon: 'pytest', tooltip: 'Automated Python unit and integration test suites' },
      { label: 'OpenTelemetry', icon: 'opentelemetry', tooltip: 'Distributed tracing and instrumentation' },
      { label: 'Prometheus', icon: 'prometheus', tooltip: 'Metrics collection and reliability alerting' },
      { label: 'Grafana', icon: 'grafana', tooltip: 'Operational dashboards and performance analysis' },
      {
        label: 'Codex · Claude Code · Copilot',
        icon: 'ai-tools',
        icons: ['OpenAI', 'Claude', 'GitHub Copilot'],
        tooltip: 'AI-assisted development and code review workflows',
      },
    ],
  },
];

function TechToolRow({ item }: { item: ToolItem }) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const prefersReduced = useReducedMotion();

  return (
    <li className="relative py-2 first:pt-0 last:pb-0">
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            e.preventDefault();
            setOpen(false);
          }
        }}
        className="flex w-full min-h-[40px] items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-left text-sm text-[#E4E4E7] hover:bg-white/[0.04] focus-visible:bg-white/[0.05] transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-3 min-w-0">
          {item.icons && item.icons.length > 0 ? (
            <span className="flex items-center gap-1.5 shrink-0">
              {item.icons.map((brand) => (
                <BrandIcon key={brand} name={brand} label={brand} size={15} />
              ))}
            </span>
          ) : (
            <TechIcon name={item.icon} label={item.label} size={18} />
          )}
          <span className="truncate">{item.label}</span>
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={tooltipId}
            role="tooltip"
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 2 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute left-0 right-0 bottom-full z-30 mb-1.5 rounded-xl border border-white/[0.12] bg-[#18181D] px-3 py-2 text-xs text-[#D4D4D8] shadow-2xl"
          >
            {item.tooltip}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

export function TechStackSection() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Technology Stack"
            title="The tools behind"
            italicWord="my work."
            description="Production technologies across frontend, backend, applied AI, persistence, cloud infrastructure, and observability. Hover, focus, or tap any tool for context."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {curatedToolCategories.map((category, idx) => (
            <Reveal key={category.title} delay={idx * 0.04}>
              <SpotlightCard className="h-full rounded-2xl p-6">
                <div className="space-y-4">
                  <h3 className="font-mono text-xs text-[#8B5CF6]">{category.title}</h3>
                  <ul className="divide-y divide-white/[0.06]">
                    {category.items.map((item) => (
                      <TechToolRow key={item.label} item={item} />
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

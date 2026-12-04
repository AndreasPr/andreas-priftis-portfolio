import { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  Database,
  ExternalLink,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { aiTravelAgentCaseStudy } from '@/src/data/aiTravelAgentCaseStudy';
import { getProjectBySlug } from '@/src/data/projects';
import { blogPosts } from '@/src/lib/mdx';
import { Container } from '@/src/components/ui/Container';
import { Breadcrumbs } from '@/src/components/ui/Breadcrumbs';
import { getBreadcrumbsForRoute } from '@/src/data/seo';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { Reveal } from '@/src/components/animations/Reveal';
import { TravelAgentShowcaseGallery } from '@/src/components/projects/TravelAgentShowcaseGallery';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';
import { cn } from '@/src/lib/utils';

const TravelAgentArchitectureExplorer = lazy(() =>
  import('@/src/components/projects/TravelAgentArchitectureExplorer').then((mod) => ({
    default: mod.TravelAgentArchitectureExplorer,
  }))
);
const TravelAgentEvaluationSection = lazy(() =>
  import('@/src/components/projects/TravelAgentEvaluationSection').then((mod) => ({
    default: mod.TravelAgentEvaluationSection,
  }))
);

const caseStudySections = [
  { id: 'problem', number: '02', label: 'Problem Statement' },
  { id: 'goals', number: '03', label: 'Product Goals' },
  { id: 'ux', number: '04', label: 'User Experience' },
  { id: 'architecture', number: '05', label: 'High-Level Architecture' },
  { id: 'orchestration', number: '06', label: 'Agent Orchestration' },
  { id: 'rag', number: '07', label: 'RAG Pipeline' },
  { id: 'tools', number: '08', label: 'Tool Execution & Evidence' },
  { id: 'validation', number: '09', label: 'Validation & Guardrails' },
  { id: 'evaluation', number: '10', label: 'Retrieval Evaluation' },
  { id: 'testing', number: '11', label: 'Testing & Observability' },
  { id: 'investigations', number: '12', label: 'Failure Investigations' },
  { id: 'trade-offs', number: '13', label: 'Technical Trade-Offs' },
  { id: 'limitations', number: '14', label: 'Known Limitations' },
  { id: 'lessons', number: '15', label: 'Lessons Learned' },
  { id: 'roadmap', number: '16', label: 'Future Roadmap' },
  { id: 'links', number: '17', label: 'Repository & Demo Links' },
] as const;

export function AiTravelAgentPage() {
  const [activeSection, setActiveSection] = useState<string>('problem');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const nextProject = getProjectBySlug('relaymark');
  const relatedPosts = blogPosts.filter(
    (post) => post.relatedProjectSlug === 'ai-travel-agent'
  );

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0.01 }
    );

    caseStudySections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 1. Cinematic Project Hero */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-white/[0.08] pt-8 pb-14 sm:pt-12 sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-80 opacity-45"
          style={{
            background:
              'radial-gradient(60% 100% at 50% 0%, rgba(139, 92, 246, 0.16), rgba(99, 102, 241, 0.06) 50%, transparent 80%)',
          }}
        />

        <Container>
          <Reveal>
            <div className="space-y-8">
              <Breadcrumbs items={getBreadcrumbsForRoute('/projects/ai-travel-agent')} />

              <div className="max-w-4xl space-y-5">
                <p className="font-mono text-xs tracking-[0.16em] text-[#8B5CF6]">
                  01 · Case Study · Applied AI &amp; Agentic Systems
                </p>
                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  {aiTravelAgentCaseStudy.title}:{' '}
                  <span className="font-editorial font-normal text-[#E4E4E7]">
                    Building a grounded,
                  </span>{' '}
                  budget-aware conversational AI system.
                </h1>
                <p className="max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                  {aiTravelAgentCaseStudy.overview}
                </p>
              </div>

              {/* Primary CTA Actions */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={aiTravelAgentCaseStudy.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#F5F5F7] px-5 text-sm font-medium text-[#08080A] hover:bg-white transition-colors"
                >
                  <BrandIcon name="GitHub" size={16} surfaceMode="light" />
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={aiTravelAgentCaseStudy.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#111114] px-5 text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] hover:bg-[#18181D] transition-colors"
                >
                  <BrandIcon name="Vercel" size={14} />
                  <span>Open Public Frontend</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Structured Project Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {aiTravelAgentCaseStudy.metadata.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-4 sm:p-5 space-y-1.5"
                  >
                    <p className="font-mono text-xs text-[#8B5CF6]">{item.label}</p>
                    <p className="text-sm font-medium text-[#F5F5F7] leading-snug">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 sm:mt-12">
              <TravelAgentShowcaseGallery />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Main Body + Sticky Index */}
      <section className="py-12 sm:py-16">
        <Container>
          {/* Mobile Quick-Jump Rail */}
          <nav
            aria-label="Case study section links"
            className="mb-10 lg:hidden overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#111114] p-2"
          >
            <div className="flex items-center gap-1 min-w-max">
              {caseStudySections.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors whitespace-nowrap',
                      isActive
                        ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                    )}
                  >
                    <span className="font-mono text-[11px] text-[#8B5CF6] tabular-nums">
                      {sec.number}
                    </span>
                    <span>{sec.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Sticky Desktop Navigation Rail */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-28">
              <nav
                aria-label="Case study navigation"
                className="rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-4 space-y-3"
              >
                <p className="px-2.5 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA]">
                  Case Study Index
                </p>
                <ul className="space-y-0.5">
                  {caseStudySections.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className={cn(
                            'flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors',
                            isActive
                              ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                              : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.03]'
                          )}
                        >
                          <span
                            className={cn(
                              'font-mono text-[11px] tabular-nums',
                              isActive ? 'text-[#8B5CF6]' : 'text-[#71717A]'
                            )}
                          >
                            {sec.number}
                          </span>
                          <span className="truncate">{sec.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* Sections 02 – 17 */}
            <div className="lg:col-span-9 space-y-16 sm:space-y-20">
              {/* 02. Problem Statement */}
              <section id="problem" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      02 · Problem Statement
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Why conversational trip planners fail when treated as{' '}
                      <span className="font-editorial font-normal">unconstrained chat.</span>
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {aiTravelAgentCaseStudy.problemStatement.map((paragraph, index) => (
                      <SpotlightCard key={paragraph} className="rounded-2xl p-6 space-y-3">
                        <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                          Failure Surface 0{index + 1}
                        </p>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                          {paragraph}
                        </p>
                      </SpotlightCard>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 03. Product Goals */}
              <section id="goals" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      03 · Product Goals
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Making evidence, unknowns, and operational limits visible.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {aiTravelAgentCaseStudy.productGoals.map((goal, idx) => (
                      <SpotlightCard key={goal.title} className="rounded-2xl p-6 space-y-2.5">
                        <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                          Goal 0{idx + 1}
                        </p>
                        <h3 className="text-base font-semibold text-[#F5F5F7]">{goal.title}</h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{goal.detail}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 04. User Experience */}
              <section id="ux" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      04 · User Experience
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Streaming feedback, inspectable citations, and reversible plans.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {aiTravelAgentCaseStudy.uxFeatures.map((item, idx) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-base font-semibold text-[#F5F5F7]">{item.title}</h3>
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 05. High-Level Architecture */}
              <section id="architecture" className="scroll-mt-28 space-y-6">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      05 · High-Level Architecture
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Unified Postgres + pgvector backbone &amp;{' '}
                      <span className="font-editorial font-normal">five core runtime flows.</span>
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
                      Inspect any subsystem below—covering the Next.js/FastAPI boundary, SSE
                      cancellation, hybrid RAG with cross-encoder reranking, the typed tool ledger,
                      and owner-scoped versioning with OpenTelemetry observability.
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {aiTravelAgentCaseStudy.stackGroups.map((group) => (
                      <div
                        key={group.label}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 space-y-3"
                      >
                        <p className="font-mono text-xs text-[#8B5CF6]">{group.label}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                            >
                              <BrandIcon name={item} size={13} />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Suspense
                      fallback={
                        <div
                          aria-busy="true"
                          className="h-[420px] rounded-3xl border border-white/[0.08] bg-[#111114]"
                        />
                      }
                    >
                      <TravelAgentArchitectureExplorer />
                    </Suspense>
                  </div>
                </Reveal>
              </section>

              {/* 06. Agent Orchestration */}
              <section id="orchestration" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      06 · Agent Orchestration
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Bounded plan/act loops, parallel execution, and quota admission.
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
                      {aiTravelAgentCaseStudy.agentOrchestration.summary}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {aiTravelAgentCaseStudy.agentOrchestration.steps.map((step, idx) => (
                      <div
                        key={step.title}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            Stage 0{idx + 1}
                          </span>
                          <Bot className="h-4 w-4 text-[#8B5CF6]" />
                        </div>
                        <h3 className="text-base font-semibold text-[#F5F5F7]">{step.title}</h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{step.detail}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 07. RAG Pipeline */}
              <section id="rag" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      07 · RAG Pipeline
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Hybrid retrieval, RRF fusion, and{' '}
                      <span className="font-editorial font-normal">cross-encoder reranking.</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
                      {aiTravelAgentCaseStudy.ragPipeline.summary}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {aiTravelAgentCaseStudy.ragPipeline.stages.map((stage, idx) => (
                      <SpotlightCard key={stage.title} className="rounded-2xl p-6 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            Pipeline 0{idx + 1}
                          </span>
                          <BookOpen className="h-4 w-4 text-[#8B5CF6]" />
                        </div>
                        <h3 className="text-base font-semibold text-[#F5F5F7]">{stage.title}</h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{stage.detail}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 08. Tool Execution and Evidence */}
              <section id="tools" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      08 · Tool Execution &amp; Evidence
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Typed tool contracts backed by a server-owned evidence ledger.
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
                      {aiTravelAgentCaseStudy.toolsAndEvidence.summary}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {aiTravelAgentCaseStudy.toolsAndEvidence.providers.map((provider) => (
                      <div
                        key={provider.name}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-[#F5F5F7]">
                            {provider.name}
                          </h3>
                          {provider.name.includes('OpenStreetMap') ? (
                            <BrandIcon name="OpenStreetMap" size={16} />
                          ) : (
                            <Wrench className="h-4 w-4 text-[#A1A1AA]" />
                          )}
                        </div>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{provider.role}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 09. Validation and Guardrails */}
              <section id="validation" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      09 · Validation &amp; Guardrails
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Deterministic itinerary checks, edit locality, and input sanitization.
                    </h2>
                  </div>

                  <div className="mt-5 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
                    <ul className="divide-y divide-white/[0.06]">
                      {aiTravelAgentCaseStudy.validationAndGuardrails.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0 text-sm sm:text-base text-[#D4D4D8] leading-relaxed"
                        >
                          <ShieldCheck className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </section>

              {/* 10. Retrieval Evaluation */}
              <section id="evaluation" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      10 · Retrieval &amp; Agent Evaluation
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      8 retrieval modes on 29 labeled queries &amp; saved{' '}
                      <span className="font-editorial font-normal">offline model runs.</span>
                    </h2>
                  </div>

                  <div className="mt-5">
                    <Suspense
                      fallback={
                        <div
                          aria-busy="true"
                          className="h-[480px] rounded-3xl border border-white/[0.08] bg-[#111114]"
                        />
                      }
                    >
                      <TravelAgentEvaluationSection />
                    </Suspense>
                  </div>
                </Reveal>
              </section>

              {/* 11. Testing & Observability */}
              <section id="testing" className="scroll-mt-28 space-y-6">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      11 · Testing &amp; Observability
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Offline CI coverage, OpenTelemetry spans, and Grafana telemetry.
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-[#8B5CF6]" />
                        <h3 className="text-base font-semibold text-[#F5F5F7]">
                          Test Suites &amp; CI Smoke Flows
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {aiTravelAgentCaseStudy.testingAndObservability.testing.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-[#D4D4D8] leading-relaxed"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-[#8B5CF6]" />
                        <h3 className="text-base font-semibold text-[#F5F5F7]">
                          OpenTelemetry, Prometheus &amp; Jaeger
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {aiTravelAgentCaseStudy.testingAndObservability.observability.map(
                          (point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-[#D4D4D8] leading-relaxed"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1" />
                              <span>{point}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Authentic Grafana captures from docs/images/ */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {aiTravelAgentCaseStudy.testingAndObservability.screenshots.map((shot) => (
                      <figure
                        key={shot.src}
                        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]"
                      >
                        <div className="bg-[#08080A] p-3">
                          {failedImages[shot.src] ? (
                            <div className="flex h-44 items-center justify-center text-xs text-[#A1A1AA]">
                              Grafana screenshot unavailable ({shot.title})
                            </div>
                          ) : (
                            <img
                              src={shot.src}
                              alt={shot.alt}
                              width={shot.width}
                              height={shot.height}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [shot.src]: true }))
                              }
                              className="w-full h-44 object-contain"
                            />
                          )}
                        </div>
                        <figcaption className="border-t border-white/[0.07] px-4 py-3 space-y-0.5">
                          <p className="text-sm font-medium text-[#F5F5F7]">{shot.title}</p>
                          <p className="text-xs text-[#A1A1AA]">{shot.caption}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 12. Failure Investigations */}
              <section id="investigations" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      12 · Failure Investigations
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Diagnostic findings across retrieval, grounding, and{' '}
                      <span className="font-editorial font-normal">agent behavior.</span>
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
                      Each investigation below separates implemented runtime safeguards from open,
                      unsolved issues documented in repository evaluation files.
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    {aiTravelAgentCaseStudy.investigations.map((item, idx) => (
                      <div
                        key={item.topic}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-3"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F7]">
                            {item.topic}
                          </h3>
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            0{idx + 1} · {item.status}
                          </span>
                        </div>
                        <p className="text-sm text-[#D4D4D8] leading-relaxed">{item.summary}</p>
                        <p className="border-t border-white/[0.07] pt-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                          <span className="font-mono text-xs text-[#E4E4E7] mr-2">Evidence:</span>
                          {item.evidence}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 13. Technical Trade-Offs */}
              <section id="trade-offs" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      13 · Technical Trade-Offs
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Storage, streaming, and free-tier deployment trade-offs.
                    </h2>
                  </div>

                  <div className="mt-5 space-y-4">
                    {aiTravelAgentCaseStudy.tradeOffs.map((item, idx) => (
                      <div
                        key={item.question}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-3"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F7]">
                            {item.question}
                          </h3>
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            Trade-Off 0{idx + 1}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-white/[0.07] pt-3 text-sm">
                          <div className="md:col-span-5 space-y-1">
                            <p className="font-mono text-xs text-[#A1A1AA]">Chosen Approach</p>
                            <p className="text-[#F5F5F7] leading-relaxed">{item.decision}</p>
                          </div>
                          <div className="md:col-span-7 space-y-1">
                            <p className="font-mono text-xs text-[#A1A1AA]">Accepted Cost</p>
                            <p className="text-[#A1A1AA] leading-relaxed">{item.tradeOff}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 14. Known Limitations */}
              <section id="limitations" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      14 · Known Limitations
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Explicit boundaries across inventory, evaluation, and deployment.
                    </h2>
                  </div>

                  <div className="mt-5 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
                    <ul className="divide-y divide-white/[0.06]">
                      {aiTravelAgentCaseStudy.knownLimitations.map((limitation) => (
                        <li
                          key={limitation}
                          className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0 text-sm text-[#D4D4D8] leading-relaxed"
                        >
                          <AlertTriangle className="h-4 w-4 text-[#A78BFA] shrink-0 mt-1" />
                          <span>{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </section>

              {/* 15. Lessons Learned */}
              <section id="lessons" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      15 · Lessons Learned
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Engineering lessons from grounded evaluation.
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4">
                    {aiTravelAgentCaseStudy.lessonsLearned.map((lesson, idx) => (
                      <div
                        key={lesson}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 flex items-start gap-4"
                      >
                        <span className="font-mono text-xs text-[#8B5CF6] tabular-nums pt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                          {lesson}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 16. Future Roadmap */}
              <section id="roadmap" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      16 · Future Roadmap
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Next milestones in citation accuracy, evaluation, and scaling.
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {aiTravelAgentCaseStudy.futureRoadmap.map((item, idx) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            Milestone 0{idx + 1}
                          </span>
                          {idx === 0 ? (
                            <Database className="h-3.5 w-3.5 text-[#A1A1AA]" />
                          ) : (
                            <Compass className="h-3.5 w-3.5 text-[#A1A1AA]" />
                          )}
                        </div>
                        <p className="text-sm text-[#D4D4D8] leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 17. Repository, Demo Links & Next Project */}
              <section id="links" className="scroll-mt-28 space-y-6">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      17 · Repository &amp; Demo Links
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Inspect the repository, evaluation results, and hosted demo.
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <a
                      href={aiTravelAgentCaseStudy.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-white/[0.08] bg-[#111114] p-6 hover:border-white/[0.2] transition-colors flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6]">
                            GitHub Repository
                          </span>
                          <BrandIcon name="GitHub" size={18} />
                        </div>
                        <h3 className="text-lg font-semibold text-[#F5F5F7]">
                          AndreasPr / AI-Travel-Agent
                        </h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          FastAPI agent core, Next.js chat &amp; Leaflet map UI, hybrid RAG &amp;
                          reranking suite, Alembic migrations, OpenTelemetry/Grafana stack, and
                          evaluation harnesses.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                        <span>Open Source on GitHub</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>

                    <a
                      href={aiTravelAgentCaseStudy.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-white/[0.08] bg-[#111114] p-6 hover:border-white/[0.2] transition-colors flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6]">
                            Public Lightweight Frontend
                          </span>
                          <div className="flex items-center gap-1.5">
                            <BrandIcon name="Vercel" size={15} />
                            <BrandIcon name="Render" size={15} />
                            <BrandIcon name="Neon" size={15} />
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold text-[#F5F5F7]">
                          Vercel + Render + Neon Deployment
                        </h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          Lightweight deployment running SQL full-text search without local embedding
                          weights; hosted generation has observed upstream free-tier provider
                          rejections rather than verified end-to-end completion.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                        <span>Open Public Frontend</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  </div>

                  {/* Direct Repository Evidence Links */}
                  <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
                    <span className="text-[#A1A1AA]">Repository Documents:</span>
                    <a
                      href={aiTravelAgentCaseStudy.docsLinks.designMd}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7]"
                    >
                      <span>docs/design.md</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={aiTravelAgentCaseStudy.docsLinks.architectureMd}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7]"
                    >
                      <span>docs/architecture.md</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={aiTravelAgentCaseStudy.docsLinks.retrievalMd}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7]"
                    >
                      <span>eval/results/retrieval.md</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={aiTravelAgentCaseStudy.docsLinks.resultsMd}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7]"
                    >
                      <span>eval/results/RESULTS.md</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={aiTravelAgentCaseStudy.docsLinks.observabilityMd}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#F5F5F7]"
                    >
                      <span>docs/observability.md</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>

                  {/* Related Engineering Writing */}
                  {relatedPosts.length > 0 ? (
                    <div className="mt-6 space-y-3">
                      <p className="font-mono text-xs text-[#A1A1AA]">Related Technical Notes</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {relatedPosts.map((post) => (
                          <Link
                            key={post.slug}
                            to={`/blog/${post.slug}`}
                            className="group rounded-2xl border border-white/[0.08] bg-[#111114] p-5 hover:border-white/[0.18] transition-colors flex items-center justify-between gap-4"
                          >
                            <div className="space-y-1 min-w-0">
                              <p className="font-mono text-xs text-[#8B5CF6]">{post.topic}</p>
                              <p className="text-sm font-semibold text-[#F5F5F7] truncate">
                                {post.title}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* Next Project Link -> Relaymark */}
                  {nextProject ? (
                    <Link
                      to={nextProject.route}
                      className="mt-6 group block rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#18181D] via-[#111114] to-[#0B0B0E] p-6 sm:p-8 hover:border-[#8B5CF6]/45 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1.5">
                          <p className="font-mono text-xs text-[#8B5CF6]">Next Case Study</p>
                          <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5F7]">
                            {nextProject.title}
                          </h3>
                          <p className="text-sm text-[#A1A1AA] max-w-2xl">
                            {nextProject.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F7] shrink-0">
                          <span>Read Case Study</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  ) : null}
                </Reveal>
              </section>
            </div>
          </div>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}

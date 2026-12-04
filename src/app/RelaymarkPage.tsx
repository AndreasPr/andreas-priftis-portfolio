import { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Compass,
  ExternalLink,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { relaymarkCaseStudy } from '@/src/data/relaymarkCaseStudy';
import { getProjectBySlug } from '@/src/data/projects';
import { blogPosts } from '@/src/lib/mdx';
import { Container } from '@/src/components/ui/Container';
import { Breadcrumbs } from '@/src/components/ui/Breadcrumbs';
import { getBreadcrumbsForRoute } from '@/src/data/seo';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { Reveal } from '@/src/components/animations/Reveal';
import { RelaymarkShowcaseGallery } from '@/src/components/projects/RelaymarkShowcaseGallery';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';
import { cn } from '@/src/lib/utils';

const RelaymarkArchitectureExplorer = lazy(() =>
  import('@/src/components/projects/RelaymarkArchitectureExplorer').then((mod) => ({
    default: mod.RelaymarkArchitectureExplorer,
  }))
);
const RelaymarkEvidenceCharts = lazy(() =>
  import('@/src/components/projects/RelaymarkEvidenceCharts').then((mod) => ({
    default: mod.RelaymarkEvidenceCharts,
  }))
);

const caseStudySections = [
  { id: 'overview', number: '02', label: 'Project Overview' },
  { id: 'problem', number: '03', label: 'The Problem' },
  { id: 'requirements', number: '04', label: 'Product Requirements' },
  { id: 'features', number: '05', label: 'User-Facing Features' },
  { id: 'architecture', number: '06', label: 'System Architecture' },
  { id: 'decisions', number: '07', label: 'Engineering Decisions' },
  { id: 'ai-integration', number: '08', label: 'AI Integration' },
  { id: 'security', number: '09', label: 'Security & Reliability' },
  { id: 'testing', number: '10', label: 'Testing & Observability' },
  { id: 'evidence', number: '11', label: 'Performance & Evaluation' },
  { id: 'trade-offs', number: '12', label: 'Challenges & Trade-Offs' },
  { id: 'limitations', number: '13', label: 'Known Limitations' },
  { id: 'lessons', number: '14', label: 'Lessons Learned' },
  { id: 'future', number: '15', label: 'Future Improvements' },
  { id: 'links', number: '16', label: 'Repository & Demo Links' },
] as const;

export function RelaymarkPage() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const nextProject = getProjectBySlug('ai-travel-agent');
  const relatedPosts = blogPosts.filter((post) => post.relatedProjectSlug === 'relaymark');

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
              <Breadcrumbs items={getBreadcrumbsForRoute('/projects/relaymark')} />

              <div className="max-w-4xl space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
                  01 · Case Study · Distributed Systems &amp; Applied AI
                </p>
                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  {relaymarkCaseStudy.title}:{' '}
                  <span className="font-editorial font-normal text-[#E4E4E7]">
                    Engineering a reliable,
                  </span>{' '}
                  intelligent link management platform.
                </h1>
                <p className="max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                  {relaymarkCaseStudy.subtitle} Multi-tenant workspaces, lifecycle-verified
                  redirects, asynchronous analytics and abuse triage, and a read-only-by-default MCP
                  boundary for AI agents.
                </p>
              </div>

              {/* Primary CTA Actions */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={relaymarkCaseStudy.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#F5F5F7] px-5 text-sm font-medium text-[#08080A] hover:bg-white transition-colors"
                >
                  <BrandIcon name="GitHub" size={16} surfaceMode="light" />
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={relaymarkCaseStudy.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#111114] px-5 text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] hover:bg-[#18181D] transition-colors"
                >
                  <BrandIcon name="Vercel" size={14} />
                  <span>Open Frontend Demo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Structured Project Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {relaymarkCaseStudy.metadata.map((item) => (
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

          {/* Interactive Product Showcase */}
          <Reveal delay={0.08}>
            <div className="mt-10 sm:mt-12">
              <RelaymarkShowcaseGallery />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Main Case Study Body + Sticky Navigation Rail */}
      <section className="py-12 sm:py-16">
        <Container>
          {/* Mobile / Tablet Quick-Jump Bar */}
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
            {/* Sticky Desktop Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-28">
              <nav
                aria-label="Case study navigation"
                className="rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-4 space-y-3"
              >
                <p className="px-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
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

            {/* Sections 02 – 16 */}
            <div className="lg:col-span-9 space-y-16 sm:space-y-20">
              {/* 02. Project Overview */}
              <section id="overview" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      02 · Project Overview
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      An API-first workspace platform built around{' '}
                      <span className="font-editorial font-normal">real systems boundaries.</span>
                    </h2>
                  </div>
                  <div className="mt-5 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-4">
                    <p className="text-base text-[#D4D4D8] leading-relaxed">
                      {relaymarkCaseStudy.overview}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.07] pt-5 text-xs">
                      <div className="space-y-1">
                        <p className="font-mono text-[#8B5CF6]">Tenant Model</p>
                        <p className="text-[#D4D4D8] leading-relaxed">
                          Scoped workspace isolation with separate read/write API keys and human JWT
                          moderation guards.
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="font-mono text-[#8B5CF6]">Critical Path</p>
                        <p className="text-[#D4D4D8] leading-relaxed">
                          Redis cache-aside reads paired with PostgreSQL lifecycle verification and
                          circuit-breaker fallback.
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="font-mono text-[#8B5CF6]">Agent Surface</p>
                        <p className="text-[#D4D4D8] leading-relaxed">
                          Typed MCP server operating strictly through authenticated FastAPI
                          endpoints, read-only by default.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </section>

              {/* 03. The Problem */}
              <section id="problem" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">03 · The Problem</p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Why link shorteners break down under real workload and safety constraints.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {relaymarkCaseStudy.problem.map((paragraph, index) => (
                      <SpotlightCard key={paragraph} className="rounded-2xl p-6 space-y-3">
                        <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                          Problem Dimension 0{index + 1}
                        </p>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                          {paragraph}
                        </p>
                      </SpotlightCard>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 04. Product Requirements */}
              <section id="requirements" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      04 · Product Requirements
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Core functional and non-functional constraints.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {relaymarkCaseStudy.requirements.map((req, idx) => (
                      <SpotlightCard key={req.title} className="rounded-2xl p-6 space-y-2.5">
                        <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                          REQ-0{idx + 1}
                        </p>
                        <h3 className="text-base font-semibold text-[#F5F5F7]">{req.title}</h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{req.detail}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 05. Key User-Facing Features */}
              <section id="features" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      05 · Key User-Facing Features
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Capabilities across workspaces, moderation, and agent tools.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relaymarkCaseStudy.userFeatures.map((feature, idx) => (
                      <div
                        key={feature.title}
                        className={cn(
                          'rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2',
                          idx === relaymarkCaseStudy.userFeatures.length - 1 && 'md:col-span-2'
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-base font-semibold text-[#F5F5F7]">{feature.title}</h3>
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 06. System Architecture */}
              <section id="architecture" className="scroll-mt-28 space-y-6">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      06 · System Architecture
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Stack layers &amp; interactive{' '}
                      <span className="font-editorial font-normal">system topologies.</span>
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
                      Inspect any of the six core runtime flows below—including link creation,
                      cache-aside redirect resolution, asynchronous analytics, abuse triage, and the
                      MCP API boundary—or expand the inspector to full-screen view.
                    </p>
                  </div>

                  {/* Stack Layer Summary Matrix */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {relaymarkCaseStudy.stackGroups.map((group) => (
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

                  {/* Interactive 6-Diagram Architecture Explorer */}
                  <div className="mt-6">
                    <Suspense
                      fallback={
                        <div
                          aria-busy="true"
                          className="h-[420px] rounded-3xl border border-white/[0.08] bg-[#111114]"
                        />
                      }
                    >
                      <RelaymarkArchitectureExplorer />
                    </Suspense>
                  </div>
                </Reveal>
              </section>

              {/* 07. Engineering Decisions */}
              <section id="decisions" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      07 · Engineering Decisions
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Architectural patterns chosen for predictable behavior.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {relaymarkCaseStudy.engineeringDecisions.map((decision, idx) => (
                      <SpotlightCard key={decision.title} className="rounded-2xl p-6 space-y-2.5">
                        <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                          ADR-0{idx + 1}
                        </p>
                        <h3 className="text-base font-semibold text-[#F5F5F7]">{decision.title}</h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{decision.detail}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 08. AI Integration */}
              <section id="ai-integration" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      08 · AI Integration
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Deterministic gating before LLM inference &amp; scoped{' '}
                      <span className="font-editorial font-normal">MCP tooling.</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
                      {relaymarkCaseStudy.aiIntegration.summary}
                    </p>
                  </div>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {relaymarkCaseStudy.aiIntegration.pillars.map((pillar, idx) => (
                      <div
                        key={pillar.title}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            0{idx + 1} · Guardrail
                          </span>
                          <Bot className="h-4 w-4 text-[#8B5CF6]" />
                        </div>
                        <h3 className="text-base font-semibold text-[#F5F5F7]">{pillar.title}</h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{pillar.detail}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 09. Security & Reliability */}
              <section id="security" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      09 · Security &amp; Reliability
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Defense in depth across tenant auth, SSRF avoidance, and cache failure.
                    </h2>
                  </div>
                  <div className="mt-5 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
                    <ul className="divide-y divide-white/[0.06]">
                      {relaymarkCaseStudy.securityAndReliability.map((item) => (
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

              {/* 10. Testing & Observability */}
              <section id="testing" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      10 · Testing &amp; Observability
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Automated verification across backend, frontend, MCP, chaos, and telemetry.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-[#8B5CF6]" />
                        <h3 className="text-base font-semibold text-[#F5F5F7]">
                          Verification &amp; Chaos Suites
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {relaymarkCaseStudy.testingAndObservability.testing.map((point) => (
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
                          Tracing, Metrics &amp; Probes
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {relaymarkCaseStudy.testingAndObservability.observability.map((point) => (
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
                  </div>
                </Reveal>
              </section>

              {/* 11. Performance & Evaluation Evidence */}
              <section id="evidence" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      11 · Performance &amp; Evaluation Evidence
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Measured local k6 profiles &amp; held-out abuse evaluation results.
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
                      All latency figures, sample sizes, and precision/recall counts below come
                      directly from repository measurement logs (
                      <code className="font-mono text-xs text-[#E4E4E7]">docs/performance.md</code>{' '}
                      and{' '}
                      <code className="font-mono text-xs text-[#E4E4E7]">
                        docs/eval-results.md
                      </code>
                      ) alongside their exact hardware and dataset boundaries.
                    </p>
                  </div>
                  <div className="mt-5">
                    <Suspense
                      fallback={
                        <div
                          aria-busy="true"
                          className="h-[460px] rounded-3xl border border-white/[0.08] bg-[#111114]"
                        />
                      }
                    >
                      <RelaymarkEvidenceCharts />
                    </Suspense>
                  </div>
                </Reveal>
              </section>

              {/* 12. Challenges & Trade-Offs */}
              <section id="trade-offs" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      12 · Challenges &amp; Trade-Offs
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Seven explicit architectural tensions resolved in design.
                    </h2>
                  </div>
                  <div className="mt-5 space-y-4">
                    {relaymarkCaseStudy.tradeOffs.map((item, idx) => (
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
                            <p className="font-mono text-xs text-[#A1A1AA]">Design Decision</p>
                            <p className="text-[#F5F5F7] leading-relaxed">{item.decision}</p>
                          </div>
                          <div className="md:col-span-7 space-y-1">
                            <p className="font-mono text-xs text-[#A1A1AA]">
                              Accepted Cost &amp; Behavior
                            </p>
                            <p className="text-[#A1A1AA] leading-relaxed">{item.tradeOff}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 13. Known Limitations */}
              <section id="limitations" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      13 · Known Limitations
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Explicit system, deployment, and evaluation boundaries.
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-3xl">
                      Documented directly from{' '}
                      <code className="font-mono text-xs text-[#E4E4E7]">docs/claims.md</code> and{' '}
                      <code className="font-mono text-xs text-[#E4E4E7]">
                        docs/known-limitations.md
                      </code>{' '}
                      so the boundaries between local verification and production readiness remain
                      unambiguous.
                    </p>
                  </div>
                  <div className="mt-5 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
                    <ul className="divide-y divide-white/[0.06]">
                      {relaymarkCaseStudy.knownLimitations.map((limitation) => (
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

              {/* 14. Lessons Learned */}
              <section id="lessons" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      14 · Lessons Learned
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Takeaways from building across storage, streams, and agents.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4">
                    {relaymarkCaseStudy.lessonsLearned.map((lesson, idx) => (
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

              {/* 15. Future Improvements */}
              <section id="future" className="scroll-mt-28 space-y-5">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      15 · Future Improvements
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Planned hardening and evaluation milestones.
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relaymarkCaseStudy.futureImprovements.map((item, idx) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            Next 0{idx + 1}
                          </span>
                          {idx === 0 ? (
                            <Lock className="h-3.5 w-3.5 text-[#A1A1AA]" />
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

              {/* 16. Repository, Demo Links & Next Project */}
              <section id="links" className="scroll-mt-28 space-y-6">
                <Reveal>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                      16 · Repository &amp; Demo Links
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      Inspect the source code, local stack, and frontend demo.
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <a
                      href={relaymarkCaseStudy.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-white/[0.08] bg-[#111114] p-6 hover:border-white/[0.2] transition-colors flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6]">GitHub Repository</span>
                          <BrandIcon name="GitHub" size={18} />
                        </div>
                        <h3 className="text-lg font-semibold text-[#F5F5F7]">
                          AndreasPr / Distributed-URL-Shortener
                        </h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          Full FastAPI backend, Next.js UI, MCP server, Docker Compose / kind
                          manifests, Terraform modules, k6 benchmarks, and evaluation scripts.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                        <span>Open Source on GitHub</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>

                    <a
                      href={relaymarkCaseStudy.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-white/[0.08] bg-[#111114] p-6 hover:border-white/[0.2] transition-colors flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#8B5CF6]">
                            Public Frontend Demo
                          </span>
                          <BrandIcon name="Vercel" size={16} />
                        </div>
                        <h3 className="text-lg font-semibold text-[#F5F5F7]">
                          Hosted Next.js UI on Vercel
                        </h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          Interactive workspace preview running on bundled sample data and simulated
                          client workflows without a live hosted backend database.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                        <span>Launch Vercel Preview</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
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

                  {/* Next Project Link */}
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
                          <p className="text-sm text-[#A1A1AA] max-w-2xl">{nextProject.subtitle}</p>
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

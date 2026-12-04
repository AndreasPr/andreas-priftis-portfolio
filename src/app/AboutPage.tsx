import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  FolderGit2,
  HeartPulse,
  Layers,
} from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { educationData } from '@/src/data/education';
import { awardsData } from '@/src/data/awards';
import { skillGroupsData } from '@/src/data/skills';
import { Container } from '@/src/components/ui/Container';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { AssetFrame } from '@/src/components/ui/AssetFrame';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { Reveal } from '@/src/components/animations/Reveal';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';
import { cn } from '@/src/lib/utils';

const engineeringPhilosophyCards = [
  {
    number: '01',
    title: 'Product thinking',
    summary:
      'Start from the human workflow and honest system boundaries rather than showcasing technology for its own sake.',
    example:
      'In AI Travel Agent, unknown activity fees remain explicitly unpriced (budget_met=null) and preference updates wait for user confirmation instead of silently mutating saved plans.',
  },
  {
    number: '02',
    title: 'Ownership',
    summary:
      'Take responsibility across the entire lifecycle—schema design, APIs, UI polish, testing, observability, and deployment.',
    example:
      'In Relaymark, ownership extends from Next.js multi-tenant workspaces and FastAPI endpoints to 443 integration tests, chaos scripts, and OpenTelemetry/Jaeger traces.',
  },
  {
    number: '03',
    title: 'Simplicity',
    summary:
      'Choose simple, predictable foundations over speculative complexity until measurements justify splitting components.',
    example:
      'AI Travel Agent stores vectors, FTS indexes, tool results, and immutable trip versions in a single PostgreSQL + pgvector instance instead of synchronizing an external vector database.',
  },
  {
    number: '04',
    title: 'Reliability',
    summary:
      'Design systems to degrade gracefully when dependencies fail, protecting core paths from cascading outages.',
    example:
      'Relaymark pairs Redis single-flight caching with an automatic circuit breaker back to PostgreSQL, while AI Travel Agent uses optimistic revision locking and cooperative SSE cancellation.',
  },
  {
    number: '05',
    title: 'Evaluation-driven development',
    summary:
      'Measure retrieval, model checks, latency, and safety heuristics continuously—and document negative findings openly.',
    example:
      'Benchmarking 8 retrieval modes across 29 queries revealed hybrid+rerank at 0.84 Recall@5 while exposing low FTS recall (0.28) and open gaps in citation support (0%–20%).',
  },
  {
    number: '06',
    title: 'Continuous learning',
    summary:
      'Pair formal computer science rigor with hands-on exploration of emerging protocols, tooling, and infrastructure.',
    example:
      'Graduate coursework in Distributed Systems and Generative AI at the University of Chicago evolved into practical MCP tool boundaries, Claude API notebooks, and Kubernetes labs.',
  },
] as const;

const buildingDomains = [
  {
    icon: Layers,
    kicker: '01 · Product Engineering & Full-Stack',
    title: 'Thoughtful interactive interfaces backed by clean APIs',
    detail:
      'TypeScript, React, Next.js, FastAPI, relational schemas, streaming UX, and multi-tenant authorization boundaries engineered cleanly end-to-end.',
  },
  {
    icon: Cpu,
    kicker: '02 · Applied AI & Agentic Systems',
    title: 'Grounded retrieval, deterministic gates, and MCP tooling',
    detail:
      'Hybrid vector/lexical retrieval with reranking, schema-validated outputs, evidence ledgers, human-in-the-loop review, and read-only-by-default agent interfaces.',
  },
  {
    icon: Compass,
    kicker: '03 · Distributed & Cloud Systems',
    title: 'Caching, asynchronous pipelines, and observable infrastructure',
    detail:
      'Redis cache-aside fallback, Kafka and Redis Streams workers, PostgreSQL isolation, Docker, Kubernetes orchestration, and OpenTelemetry instrumentation.',
  },
] as const;

const currentExplorations = [
  {
    title: 'Grounded Citation & Claim Verification',
    detail:
      'Exploring tighter alignment between retrieved passages, lexical/entailment verifiers, and deterministic post-generation validators in agentic workflows.',
    link: '/projects/ai-travel-agent',
    linkLabel: 'Inspect AI Travel Agent Eval',
  },
  {
    title: 'Agent Boundaries & Model Context Protocol (MCP)',
    detail:
      'Designing typed, audited, read-only-by-default agent tool surfaces that enforce multi-tenant authorization through REST APIs rather than raw storage.',
    link: '/projects/relaymark',
    linkLabel: 'Inspect Relaymark Architecture',
  },
  {
    title: 'Cloud-Native Kubernetes Operations',
    detail:
      'Deepening practical Kubernetes fluency across deployment strategies, NetworkPolicies, SecurityContexts, Helm, and Kustomize via hands-on CKAD labs.',
    link: '/projects',
    linkLabel: 'Explore Portfolio Archive',
  },
] as const;

export function AboutPage() {
  const { hash } = useLocation();
  const [showAllUnipiCourses, setShowAllUnipiCourses] = useState(false);
  const [showBoothNotes, setShowBoothNotes] = useState(false);

  const degreeEntries = educationData.filter((edu) => edu.entryType === 'degree');
  const courseworkEntries = educationData.filter((edu) => edu.entryType === 'coursework');

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [hash]);

  return (
    <>
      {/* 1. Who I am */}
      <section id="who-i-am" className="relative overflow-hidden py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-72 opacity-40"
          style={{
            background:
              'radial-gradient(55% 100% at 50% 0%, rgba(139, 92, 246, 0.14), transparent 78%)',
          }}
        />

        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-xs text-[#8B5CF6]">01 · Who I Am</p>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Building software with{' '}
                <span className="font-editorial font-normal text-[#E4E4E7]">
                  technical rigor &amp;
                </span>{' '}
                product care.
              </h1>
            </div>
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Portrait & Coordinates */}
            <Reveal delay={0.04} className="lg:col-span-4">
              <div className="surface-card rounded-3xl p-6 space-y-5">
                <div className="aspect-square overflow-hidden rounded-2xl border border-white/[0.1] bg-[#18181D]">
                  <AssetFrame
                    asset={profileData.assets.portrait}
                    priority
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-semibold text-[#F5F5F7]">{profileData.name}</h2>
                  <p className="font-mono text-xs text-[#8B5CF6]">
                    Full-Stack Software Engineer · Applied AI
                  </p>
                  <p className="text-xs text-[#D4D4D8] pt-1">{profileData.location}</p>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {profileData.availability}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap gap-x-5 gap-y-2">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F7] hover:text-[#8B5CF6] transition-colors"
                  >
                    <span>Projects</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/experience"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                  >
                    <span>Experience</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                  >
                    <span>Resume</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Core Positioning Narrative */}
            <Reveal delay={0.08} className="lg:col-span-8 space-y-6">
              <div className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 lg:p-10 space-y-6 text-base sm:text-[17px] leading-[1.8] text-[#D4D4D8]">
                <p>
                  I am a full-stack software engineer who enjoys turning complex technical problems
                  into useful, reliable digital products. My interests sit at the intersection of
                  product engineering, applied AI, distributed systems, and cloud architecture.
                </p>
                <p>
                  I believe good engineering combines technical depth, thoughtful product decisions,
                  clear communication, and a willingness to continuously learn. Across full-stack
                  platforms, API boundaries, and AI-enabled workflows, I enjoy taking products from
                  an initial idea through architecture, implementation, testing, evaluation, and
                  deployment.
                </p>
                <p>
                  I am particularly interested in building intelligent products from scratch and
                  contributing to engineering cultures that value curiosity, ownership,
                  collaboration, and craftsmanship.
                </p>
                <p className="border-t border-white/[0.07] pt-5 text-sm sm:text-base text-[#A1A1AA]">
                  I hold an M.S. in Computer Science from the University of Chicago and a B.S. in
                  Computer Science from the University of Piraeus, where I graduated first in my
                  class as Best Graduate Student of 2019 (GPA 8.52/10).
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. My engineering philosophy */}
      <section id="philosophy" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs text-[#8B5CF6]">02 · Engineering Philosophy</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                Principles forged through{' '}
                <span className="font-editorial font-normal">real systems work.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Six operating beliefs that guide architecture choices, trade-offs, and day-to-day
                collaboration across my projects.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineeringPhilosophyCards.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <SpotlightCard className="rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <span className="font-editorial text-4xl font-normal text-[#8B5CF6]/90 leading-none tabular-nums block">
                      {item.number}
                    </span>
                    <h3 className="text-xl font-semibold text-[#F5F5F7]">{item.title}</h3>
                    <p className="text-sm text-[#D4D4D8] leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="border-t border-white/[0.07] pt-4 space-y-1">
                    <p className="font-mono text-[11px] text-[#8B5CF6]">In Practice</p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">{item.example}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. What I enjoy building */}
      <section id="building" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs text-[#8B5CF6]">03 · What I Enjoy Building</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                From clean UI states to distributed{' '}
                <span className="font-editorial font-normal">data pipelines.</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {buildingDomains.map((domain, idx) => {
              const Icon = domain.icon;
              return (
                <Reveal key={domain.title} delay={idx * 0.05}>
                  <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-3 h-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#8B5CF6]">{domain.kicker}</span>
                      <Icon className="h-4 w-4 text-[#A1A1AA]" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F7]">
                      {domain.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{domain.detail}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {skillGroupsData.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 space-y-3"
                >
                  <h3 className="text-sm font-semibold text-[#F5F5F7]">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                      >
                        <BrandIcon name={item} size={13} />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 4. My educational journey */}
      <section id="education" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs text-[#8B5CF6]">04 · Educational Journey</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                Computer science foundations across{' '}
                <span className="font-editorial font-normal">Greece and Chicago.</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {degreeEntries.map((edu, idx) => {
              const isUnipi = edu.id === 'unipi-bs';
              return (
                <Reveal key={edu.id} delay={idx * 0.05}>
                  <SpotlightCard className="rounded-3xl p-6 sm:p-8 h-full space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                        {edu.period}
                      </span>
                      <OrganizationLogo name={edu.institution} variant="card" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold text-[#F5F5F7]">{edu.degree}</h3>
                      <p className="text-sm text-[#D4D4D8]">
                        {edu.institution} · {edu.location}
                      </p>
                      {edu.department || edu.programFocus ? (
                        <p className="font-mono text-xs text-[#A1A1AA]">
                          {[edu.department, edu.programFocus].filter(Boolean).join(' · ')}
                        </p>
                      ) : null}
                      {edu.gpa || edu.rank || edu.completedCoursesCount ? (
                        <p className="font-mono text-xs text-[#8B5CF6] tabular-nums pt-0.5">
                          {[
                            edu.rank ? `Rank: ${edu.rank}` : null,
                            edu.gpa ? `GPA: ${edu.gpa}` : null,
                            edu.completedCoursesCount
                              ? `${edu.completedCoursesCount} completed courses`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      ) : null}
                    </div>

                    {edu.coursework && edu.coursework.length > 0 ? (
                      <div className="border-t border-white/[0.07] pt-4 space-y-2">
                        <p className="font-mono text-[11px] text-[#A1A1AA]">
                          {isUnipi
                            ? `Indicative Coursework (${edu.coursework.length} listed)`
                            : `Coursework (${edu.coursework.length} completed)`}
                        </p>
                        {isUnipi ? (
                          <div className="space-y-2">
                            <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                              {showAllUnipiCourses
                                ? edu.coursework.join(' · ')
                                : `${edu.coursework.slice(0, 6).join(' · ')} · …`}
                            </p>
                            <button
                              type="button"
                              aria-expanded={showAllUnipiCourses}
                              onClick={() => setShowAllUnipiCourses((prev) => !prev)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors cursor-pointer"
                            >
                              <span>
                                {showAllUnipiCourses
                                  ? 'Show fewer courses'
                                  : `Show all ${edu.coursework.length} indicative courses`}
                              </span>
                              <ChevronDown
                                className={cn(
                                  'h-3.5 w-3.5 transition-transform duration-150',
                                  showAllUnipiCourses ? 'rotate-180' : ''
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        ) : (
                          <p className="text-sm text-[#D4D4D8] leading-relaxed">
                            {edu.coursework.join(' · ')}
                          </p>
                        )}
                      </div>
                    ) : null}

                    {edu.thesisTitle ? (
                      <div className="border-t border-white/[0.07] pt-3 space-y-1">
                        <p className="font-mono text-[11px] text-[#A1A1AA]">Bachelor Thesis</p>
                        <p className="text-xs sm:text-sm text-[#D4D4D8]">{edu.thesisTitle}</p>
                        {edu.thesisProjectId ? (
                          <Link
                            to={`/projects#${edu.thesisProjectId}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors pt-0.5"
                          >
                            <span>Inspect thesis project entry</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    ) : null}

                    {edu.achievement ? (
                      <div className="border-t border-white/[0.07] pt-4 flex items-start gap-2.5 text-sm text-[#D4D4D8] leading-relaxed">
                        <Award className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                        <span>{edu.achievement}</span>
                      </div>
                    ) : null}
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          {/* Non-Degree Graduate Coursework (Chicago Booth / Polsky Center) */}
          {courseworkEntries.length > 0 ? (
            <Reveal delay={0.07}>
              <div className="mt-6 space-y-4">
                {courseworkEntries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <OrganizationLogo name={item.institution} variant="card" />
                        <div className="space-y-1">
                          <p className="font-mono text-xs text-[#8B5CF6]">
                            Non-Degree Graduate Coursework · {item.programFocus}
                          </p>
                          <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F7]">
                            {item.institution}
                          </h3>
                          <p className="text-sm text-[#D4D4D8]">
                            {item.coursework?.[0] ?? item.degree}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    {item.notes ? (
                      <div className="space-y-2 pt-1">
                        <button
                          type="button"
                          aria-expanded={showBoothNotes}
                          onClick={() => setShowBoothNotes((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors cursor-pointer"
                        >
                          <span>
                            {showBoothNotes ? 'Hide coursework notes' : 'Read venture capital class notes'}
                          </span>
                          <ChevronDown
                            className={cn(
                              'h-3.5 w-3.5 transition-transform duration-150',
                              showBoothNotes ? 'rotate-180' : ''
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        {showBoothNotes ? (
                          <p className="rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-4 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                            {item.notes}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}

          {/* Honors & Academic/Competition Awards */}
          <Reveal delay={0.08}>
            <div id="honors" className="mt-8 space-y-4">
              <p className="font-mono text-xs text-[#8B5CF6]">Honors &amp; Distinctions</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {awardsData.map((award) => (
                  <div
                    key={award.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6 flex items-start gap-4"
                  >
                    <OrganizationLogo
                      name={award.id === 'igem-athens-gold' ? 'iGEM Foundation' : 'IKY'}
                      label={award.issuer}
                      variant="card"
                    />
                    <div className="space-y-2">
                      <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {[
                          award.yearOrPeriod,
                          award.issuedOn && award.issuedOn !== award.yearOrPeriod
                            ? `Issued ${award.issuedOn}`
                            : null,
                          award.issuer,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                      <h3 className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                        {award.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        {award.context}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                        {award.externalUrl ? (
                          <a
                            href={award.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
                          >
                            <span>{award.externalUrlLabel ?? 'Official Reference'}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                        {award.relatedExperienceId ? (
                          <Link
                            to="/experience?category=leadership"
                            className="inline-flex items-center gap-1 font-medium text-[#D4D4D8] hover:text-[#F5F5F7] transition-colors"
                          >
                            <span>View iGEM Dry Lab experience</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 5. Engineering leadership, volunteering, and teamwork */}
      <section id="leadership" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="space-y-10">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs text-[#8B5CF6]">
                  05 · Leadership, Volunteering &amp; Teamwork
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                  Helping teams align on{' '}
                  <span className="font-editorial font-normal">process, clarity,</span> and craft.
                </h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Great software comes from teams where engineers share context openly, hold high
                  standards in code reviews, and support teammates across disciplines.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#8B5CF6]">EMBS · Volunteer Lead</span>
                    <OrganizationLogo
                      name="EMBS Student Healthcare Engineering Project"
                      label="IEEE EMBS"
                      variant="inline"
                    />
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F7]">
                    Leading six volunteer engineers
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Guided an AI-enabled patient management prototype team by choosing the shared
                    stack and establishing GitHub pull request norms, code reviews, and Jira sprint
                    tracking.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#8B5CF6]">
                      iGEM Athens &amp; Cognity
                    </span>
                    <div className="flex items-center gap-1.5">
                      <OrganizationLogo name="iGEM Athens" variant="compact" />
                      <OrganizationLogo name="Cognity S.A." variant="compact" />
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F7]">
                    Mentoring, recruiting &amp; sprints
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Built the 2023 iGEM Gold Medal website, mentored presentation delivery, supported
                    2024 team recruiting, and coordinated eight Agile consultants at Cognity S.A.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#8B5CF6]">
                      AIESEC · B2C Volunteer
                    </span>
                    <OrganizationLogo name="AIESEC" variant="inline" />
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F7]">
                    Youth exchange engagement (EXPA)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    Supported youth participants (ages 18–30) on the global EXPA exchange platform
                    (Sep 2017 – Feb 2018), strengthening communication, presentation, and teamwork.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 6. What I am currently exploring */}
      <section id="exploring" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs text-[#8B5CF6]">06 · Currently Exploring</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                Active technical depth areas.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentExplorations.map((item) => (
              <Reveal key={item.title}>
                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 h-full flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <BookOpen className="h-4 w-4 text-[#8B5CF6]" />
                    <h3 className="text-base font-semibold text-[#F5F5F7]">{item.title}</h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.detail}</p>
                  </div>
                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F7] hover:text-[#8B5CF6] transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Beyond the keyboard + Closing Bridges */}
      <section id="beyond" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                  <HeartPulse className="h-4 w-4" />
                  <span>07 · Beyond the Keyboard</span>
                </div>
                <h2 className="text-2xl font-semibold text-[#F5F5F7]">
                  Discipline, curiosity, and steady compounding.
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Outside software engineering, I prioritize strength training, fitness, and
                  long-term personal development—habits that mirror how I approach complex systems:
                  consistent iteration, measurable baselines, and patience with hard problems.
                </p>
                <p className="font-mono text-xs text-[#D4D4D8] pt-2">
                  {profileData.personalInterests.join(' · ')}
                </p>
              </div>

              {/* Next Steps: Projects & Resume */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 h-full">
                <Link
                  to="/projects"
                  className="group rounded-3xl border border-white/[0.08] bg-[#111114] p-6 hover:border-[#8B5CF6]/45 transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-2">
                    <FolderGit2 className="h-5 w-5 text-[#8B5CF6]" />
                    <h3 className="text-lg font-semibold text-[#F5F5F7]">Projects Archive</h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      Explore Relaymark, AI Travel Agent, and supporting technical labs in detail.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                    <span>Browse Projects</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </Link>

                <Link
                  to="/resume"
                  className="group rounded-3xl border border-white/[0.08] bg-[#111114] p-6 hover:border-[#8B5CF6]/45 transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-2">
                    <FileText className="h-5 w-5 text-[#8B5CF6]" />
                    <h3 className="text-lg font-semibold text-[#F5F5F7]">Interactive Resume</h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      Inspect my structured timeline, skills matrix, education, and certifications.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                    <span>View Resume</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}

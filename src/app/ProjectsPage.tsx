import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { projectsData } from '@/src/data/projects';
import {
  additionalProjectsData,
  flagshipShowcaseMeta,
  labsAndExplorationsData,
  portfolioFilterOptions,
  type PortfolioFilter,
} from '@/src/data/labsAndExplorations';
import { Container } from '@/src/components/ui/Container';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { Reveal } from '@/src/components/animations/Reveal';
import {
  ArchitectureIllustration,
  GenuineProjectImage,
} from '@/src/components/projects/ProjectVisualIllustration';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';
import { useMotionCapabilities } from '@/src/lib/motion';
import { cn } from '@/src/lib/utils';

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All');
  const [expandedProjectIds, setExpandedProjectIds] = useState<Record<string, boolean>>({});
  const { prefersReducedMotion } = useMotionCapabilities();

  const toggleExpand = (id: string) => {
    setExpandedProjectIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFlagship = useMemo(() => {
    if (activeFilter === 'All') return projectsData;
    return projectsData.filter((project) =>
      flagshipShowcaseMeta[project.slug].filters.includes(activeFilter)
    );
  }, [activeFilter]);

  const filteredLabs = useMemo(() => {
    if (activeFilter === 'All') return labsAndExplorationsData;
    return labsAndExplorationsData.filter((item) => item.filters.includes(activeFilter));
  }, [activeFilter]);

  const filteredAdditional = useMemo(() => {
    if (activeFilter === 'All' || activeFilter === 'Client & Academic') {
      return additionalProjectsData;
    }
    if (activeFilter === 'Full Stack') {
      return additionalProjectsData.filter((item) => item.id === 'ziphost-web-hosting');
    }
    if (activeFilter === 'Applied AI') {
      return additionalProjectsData.filter((item) => item.id === 'heart-disease-prediction-system');
    }
    return [];
  }, [activeFilter]);

  return (
    <>
      {/* Editorial Portfolio Header & Accessible Filter Bar */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-10 pb-12 sm:pt-14 sm:pb-16">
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
            <div className="space-y-8">
              <div className="max-w-3xl space-y-4">
                <p className="font-mono text-xs text-[#8B5CF6]">Portfolio Archive</p>
                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  Selected engineering{' '}
                  <span className="font-editorial font-normal text-[#E4E4E7]">
                    case studies &amp;
                  </span>{' '}
                  technical explorations.
                </h1>
                <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                  Relaymark and AI Travel Agent are my central original products—engineered with
                  architecture specifications, automated testing, observability, and empirical
                  evaluation. Additional sections document open-source labs, client consulting
                  engagements at Cognity S.A., ZipHost web portal work, and my B.S. ML thesis.
                </p>
              </div>

              {/* Filter Tabs + Count */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-2">
                <div
                  role="tablist"
                  aria-label="Filter portfolio projects by domain"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
                >
                  {portfolioFilterOptions.map((option) => {
                    const selected = activeFilter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveFilter(option)}
                        className={cn(
                          'px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0',
                          selected
                            ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  {filteredFlagship.length} flagship · {filteredLabs.length} labs ·{' '}
                  {filteredAdditional.length} client &amp; academic
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <Container>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-20"
            >
              {/* Primary Section: Flagship Case Studies */}
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-white/[0.08] pb-5">
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-[#8B5CF6]">Flagship Original Work</p>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                      End-to-end engineering case studies
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md">
                    Primary portfolio products featuring architecture breakdowns, interactive system
                    diagrams, and repository-grounded evidence.
                  </p>
                </div>

                {filteredFlagship.length > 0 ? (
                  <div className="space-y-10">
                    {filteredFlagship.map((project) => {
                      const meta = flagshipShowcaseMeta[project.slug];
                      return (
                        <SpotlightCard
                          key={project.slug}
                          className="rounded-3xl p-6 sm:p-8 lg:p-10 transition-colors duration-200 hover:border-white/[0.18]"
                        >
                          <article className="space-y-8">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                              {/* Left: Editorial Number + Core Identity */}
                              <div className="lg:col-span-6 space-y-4">
                                <div className="flex items-baseline gap-4">
                                  <span className="font-editorial text-5xl sm:text-6xl font-normal text-[#8B5CF6]/90 leading-none tabular-nums">
                                    {meta.editorialNumber}
                                  </span>
                                  <div className="space-y-1">
                                    <p className="font-mono text-xs text-[#A1A1AA]">
                                      {meta.originLabel} · {project.category}
                                    </p>
                                    <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                                      {project.title}
                                    </h3>
                                  </div>
                                </div>

                                <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed">
                                  {project.subtitle}
                                </p>

                                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                                  {project.summary}
                                </p>

                                <div className="flex flex-wrap items-center gap-2 pt-1">
                                  {project.stack.map((tech) => (
                                    <span
                                      key={tech}
                                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                                    >
                                      <BrandIcon name={tech} size={13} />
                                      <span>{tech}</span>
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Right: Highlights + Evidence + CTAs */}
                              <div className="lg:col-span-6 space-y-5">
                                <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4 space-y-1">
                                  <p className="font-mono text-[11px] text-[#8B5CF6]">
                                    Verified Evidence Scope
                                  </p>
                                  <p className="text-xs sm:text-sm font-medium text-[#F5F5F7] tabular-nums">
                                    {meta.metricSummary}
                                  </p>
                                </div>

                                <ul className="space-y-2.5">
                                  {project.highlights.slice(0, 3).map((highlight) => (
                                    <li
                                      key={highlight}
                                      className="flex items-start gap-2.5 text-sm text-[#D4D4D8] leading-relaxed"
                                    >
                                      <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                                      <span>{highlight}</span>
                                    </li>
                                  ))}
                                </ul>

                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                  <Link
                                    to={project.route}
                                    className="group/btn inline-flex h-10 items-center gap-2 rounded-xl bg-[#F5F5F7] px-5 text-xs sm:text-sm font-medium text-[#08080A] hover:bg-white transition-colors whitespace-nowrap"
                                  >
                                    <span>Read Case Study</span>
                                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5" />
                                  </Link>

                                  <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/ext inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#18181D] px-4 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors whitespace-nowrap"
                                  >
                                    <BrandIcon name="GitHub" size={14} />
                                    <span>GitHub</span>
                                    <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 group-hover/ext:text-[#F5F5F7]" />
                                  </a>

                                  {project.demoUrl ? (
                                    <a
                                      href={project.demoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="group/demo inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/[0.12] px-4 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors whitespace-nowrap"
                                    >
                                      <span>Public Demo</span>
                                      <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-150 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
                                    </a>
                                  ) : null}
                                </div>

                                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                                  {meta.licenseNote}
                                  {meta.demoDisclaimer ? ` · ${meta.demoDisclaimer}` : ''}
                                </p>
                              </div>
                            </div>

                            {/* Flagship Visual Slot: Architecture Illustration or Genuine Telemetry Screenshot */}
                            {meta.previewKind === 'genuine-telemetry' && meta.previewImageSrc ? (
                              <GenuineProjectImage
                                src={meta.previewImageSrc}
                                alt={meta.previewImageAlt ?? `${project.title} screenshot`}
                                width={meta.previewImageWidth}
                                height={meta.previewImageHeight}
                                caption={meta.previewCaption}
                              />
                            ) : (
                              <ArchitectureIllustration
                                id={project.slug === 'relaymark' ? 'relaymark' : 'claude-api'}
                                caption={meta.previewCaption}
                              />
                            )}
                          </article>
                        </SpotlightCard>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-sm text-[#A1A1AA]">
                      Relaymark and AI Travel Agent are original flagship case studies outside the{' '}
                      <span className="text-[#F5F5F7]">{activeFilter}</span> filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveFilter('All')}
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#18181D] px-4 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
                    >
                      Show Flagship Case Studies
                    </button>
                  </div>
                )}
              </div>

              {/* Secondary Section: Labs, experiments & explorations */}
              {filteredLabs.length > 0 ? (
                <div className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-white/[0.08] pb-5">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-[#8B5CF6]">Secondary Archive</p>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                        Labs, experiments &amp; explorations
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md">
                      Self-directed SDK study notebooks, guided full-stack implementations, early
                      learning projects, and CNCF Kubernetes certification labs—clearly separated
                      from original flagship systems.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredLabs.map((item) => (
                      <SpotlightCard
                        key={item.id}
                        className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-white/[0.18]"
                      >
                        <article className="space-y-5 flex-1 flex flex-col justify-between">
                          <div className="space-y-4">
                            <div className="flex items-baseline justify-between gap-3">
                              <div className="space-y-1">
                                <p className="font-mono text-xs text-[#8B5CF6]">
                                  {item.originType} · {item.categoryLabel}
                                </p>
                                <h3 className="text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                                  {item.name}
                                </h3>
                              </div>
                              <span className="font-editorial text-4xl font-normal text-[#A1A1AA]/70 leading-none tabular-nums">
                                {item.editorialNumber}
                              </span>
                            </div>

                            <p className="text-sm text-[#D4D4D8] leading-relaxed">
                              {item.description}
                            </p>

                            {/* Visual: Genuine Screenshot (only where authentic) or Labeled Architecture Illustration */}
                            {item.visualType === 'genuine-screenshot' && item.screenshotSrc ? (
                              <GenuineProjectImage
                                src={item.screenshotSrc}
                                alt={item.screenshotAlt ?? `${item.name} screenshot`}
                                width={item.screenshotWidth}
                                height={item.screenshotHeight}
                                caption={item.visualCaption}
                              />
                            ) : (
                              <ArchitectureIllustration
                                id={
                                  item.id === 'claude-api'
                                    ? 'claude-api'
                                    : item.id === 'ai-banking-app'
                                      ? 'ai-banking-app'
                                      : 'ckad-journey'
                                }
                                caption={item.visualCaption}
                              />
                            )}

                            {/* Learning Objectives / Engineering Concepts */}
                            <div className="space-y-2 pt-1">
                              <p className="font-mono text-[11px] text-[#A1A1AA]">
                                Concepts &amp; Learning Objectives
                              </p>
                              <ul className="space-y-1.5">
                                {item.learningObjectives.map((obj) => (
                                  <li
                                    key={obj}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0 mt-1" />
                                    <span>{obj}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Technologies, Links & License/Attribution */}
                          <div className="space-y-4 border-t border-white/[0.07] pt-4">
                            <div className="flex flex-wrap items-center gap-2">
                              {item.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                                >
                                  <BrandIcon name={tech} size={13} />
                                  <span>{tech}</span>
                                </span>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              <a
                                href={item.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/repo inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#18181D] px-4 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors whitespace-nowrap"
                              >
                                <BrandIcon name="GitHub" size={14} />
                                <span>Repository</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform duration-150 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5 group-hover/repo:text-[#F5F5F7]" />
                              </a>

                              {item.verifiedDemoUrl ? (
                                <a
                                  href={item.verifiedDemoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/live inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] px-4 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors whitespace-nowrap"
                                >
                                  <span>Verified Demo</span>
                                  <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-150 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                                </a>
                              ) : null}
                            </div>

                            <div className="space-y-1 text-xs text-[#A1A1AA] leading-relaxed">
                              <p>{item.demoNote}</p>
                              <p className="text-[#71717A]">{item.licenseAndAttribution}</p>
                            </div>
                          </div>
                        </article>
                      </SpotlightCard>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Tertiary Section: Client Engagements, Web & Academic Thesis Projects */}
              {filteredAdditional.length > 0 ? (
                <div id="client-and-academic" className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-white/[0.08] pb-5">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-[#8B5CF6]">
                        Consulting &amp; Academic Archive
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                        Client engagements, web portals &amp; B.S. thesis
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md">
                      Four projects integrated from LinkedIn records: two enterprise Salesforce
                      engagements delivered during my Cognity S.A. tenure, ZipHost web hosting
                      development, and my University of Piraeus B.S. ML thesis.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredAdditional.map((item) => {
                      const isExpanded = Boolean(expandedProjectIds[item.id]);
                      return (
                        <SpotlightCard
                          key={item.id}
                          className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-white/[0.18]"
                        >
                          <article id={item.id} className="space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-3.5">
                                  <OrganizationLogo
                                    name={
                                      item.id.startsWith('salesforce')
                                        ? 'Salesforce'
                                        : item.id === 'heart-disease-prediction-system'
                                          ? 'University of Piraeus'
                                          : 'ZipHost'
                                    }
                                    variant="card"
                                    className="mt-0.5"
                                  />
                                  <div className="space-y-1">
                                    <p className="font-mono text-xs text-[#8B5CF6]">
                                      {item.provenanceLabel}
                                    </p>
                                    <p className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                                      {item.period} · {item.categoryLabel}
                                    </p>
                                    <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F7]">
                                      {item.title}
                                    </h3>
                                  </div>
                                </div>
                                <span className="font-editorial text-4xl font-normal text-[#A1A1AA]/70 leading-none tabular-nums shrink-0">
                                  {item.editorialNumber}
                                </span>
                              </div>

                              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                                {item.summary}
                              </p>

                              {item.description !== item.summary ? (
                                <div className="space-y-2">
                                  <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    onClick={() => toggleExpand(item.id)}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors cursor-pointer"
                                  >
                                    <span>
                                      {isExpanded ? 'Hide detailed scope' : 'Read detailed scope'}
                                    </span>
                                    <ChevronDown
                                      className={cn(
                                        'h-3.5 w-3.5 transition-transform duration-150',
                                        isExpanded ? 'rotate-180' : ''
                                      )}
                                      aria-hidden="true"
                                    />
                                  </button>

                                  {isExpanded ? (
                                    <p className="rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-3.5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                                      {item.description}
                                    </p>
                                  ) : null}
                                </div>
                              ) : null}
                            </div>

                            <div className="space-y-3 border-t border-white/[0.07] pt-4">
                              <div className="flex flex-wrap items-center gap-2">
                                {item.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                                  >
                                    <BrandIcon name={tech} size={13} />
                                    <span>{tech}</span>
                                  </span>
                                ))}
                              </div>

                              <div className="flex flex-wrap items-center gap-4 text-xs">
                                {item.url ? (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 font-medium text-[#F5F5F7] hover:text-[#A78BFA] transition-colors whitespace-nowrap"
                                  >
                                    <span>Visit ziphost.gr</span>
                                    <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                                  </a>
                                ) : null}

                                {item.relatedExperienceId ? (
                                  <Link
                                    to="/experience#timeline"
                                    className="inline-flex items-center gap-1 font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors whitespace-nowrap"
                                  >
                                    <span>View Cognity S.A. tenure</span>
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </Link>
                                ) : null}

                                {item.relatedEducationId ? (
                                  <Link
                                    to="/about#education"
                                    className="inline-flex items-center gap-1 font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors whitespace-nowrap"
                                  >
                                    <span>View University of Piraeus B.S.</span>
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </Link>
                                ) : null}
                              </div>

                              {item.clientConfidentialityNote ? (
                                <p className="text-[11px] text-[#71717A] leading-relaxed">
                                  {item.clientConfidentialityNote}
                                </p>
                              ) : null}
                            </div>
                          </article>
                        </SpotlightCard>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}

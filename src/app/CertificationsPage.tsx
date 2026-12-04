import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FileText,
  FolderGit2,
  Search,
  X,
} from 'lucide-react';
import {
  anthropicAcademyCourses,
  credentialFilterOptions,
  earnedCertificationsList,
  handsOnLearningItems,
  importedCredentialsList,
  inProgressCredentials,
  type CredentialCategoryFilter,
} from '@/src/data/credentialsShowcase';
import type { ImportedCredentialCategory } from '@/src/data/types';
import { CertificationBadge } from '@/src/components/certifications/CertificationBadge';
import { CredentialBadge } from '@/src/components/ui/CredentialBadge';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { Container } from '@/src/components/ui/Container';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { Reveal } from '@/src/components/animations/Reveal';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';
import { useMotionCapabilities } from '@/src/lib/motion';
import { cn } from '@/src/lib/utils';

const TAB_EASE = [0.22, 1, 0.36, 1] as const;

type NonExamSubfilter =
  | 'All'
  | Exclude<ImportedCredentialCategory, 'Proctored AWS Certification'>;

const nonExamSubfilters: NonExamSubfilter[] = [
  'All',
  'Technical Courses & Exam Prep',
  'AWS Knowledge Badges',
  'Workshops, Business & Digital Marketing',
  'Language Qualifications',
];

const summaryStats = [
  {
    value: '04',
    label: 'Earned AWS Certifications',
    detail: 'Proctored Professional & Associate exams',
  },
  {
    value: '29',
    label: 'Courses, Badges & Workshops',
    detail: '33 total records imported from LinkedIn',
  },
  {
    value: '04',
    label: 'Anthropic Academy Tracks',
    detail: 'Separately approved · not in CSV export',
  },
  {
    value: '03',
    label: 'Active In-Progress Tracks',
    detail: 'Terraform, CKAD & NVIDIA AI Ops',
  },
] as const;

export function CertificationsPage() {
  const [activeFilter, setActiveFilter] = useState<CredentialCategoryFilter>('All');
  const [nonExamSubfilter, setNonExamSubfilter] = useState<NonExamSubfilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { prefersReducedMotion } = useMotionCapabilities();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredEarned = useMemo(() => {
    if (!normalizedQuery) return earnedCertificationsList;
    return earnedCertificationsList.filter((cert) =>
      [cert.title, cert.issuer, cert.domain, cert.description, cert.startedOn, ...cert.competencies]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const nonExamImported = useMemo(
    () => importedCredentialsList.filter((item) => !item.isProctoredVendorCertification),
    []
  );

  const filteredNonExamImported = useMemo(() => {
    return nonExamImported.filter((item) => {
      if (nonExamSubfilter !== 'All' && item.category !== nonExamSubfilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return [item.name, item.issuer ?? '', item.startedOn, item.category]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [nonExamImported, nonExamSubfilter, normalizedQuery]);

  const filteredAnthropic = useMemo(() => {
    if (!normalizedQuery) return anthropicAcademyCourses;
    return anthropicAcademyCourses.filter((c) =>
      [c.title, c.issuer, c.summary, c.completionStatus]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredHandsOn = useMemo(() => {
    if (!normalizedQuery) return handsOnLearningItems;
    return handsOnLearningItems.filter((item) =>
      [item.title, item.platformOrContext, item.focus, ...item.practiceHighlights]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredInProgress = useMemo(() => {
    if (!normalizedQuery) return inProgressCredentials;
    return inProgressCredentials.filter((item) =>
      [item.title, item.issuer, item.focusSummary, item.supportingWork]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const showEarned =
    (activeFilter === 'All' || activeFilter === 'Earned Certifications') &&
    (!normalizedQuery || filteredEarned.length > 0);
  const showNonExamImported =
    (activeFilter === 'All' || activeFilter === 'Courses, Badges & Training') &&
    (!normalizedQuery || filteredNonExamImported.length > 0 || activeFilter === 'Courses, Badges & Training');
  const showAnthropic =
    (activeFilter === 'All' || activeFilter === 'Anthropic Academy') &&
    (!normalizedQuery || filteredAnthropic.length > 0);
  const showHandsOn =
    (activeFilter === 'All' || activeFilter === 'Hands-On Learning') &&
    (!normalizedQuery || filteredHandsOn.length > 0);
  const showInProgress =
    (activeFilter === 'All' || activeFilter === 'In Progress') &&
    (!normalizedQuery || filteredInProgress.length > 0);

  const hasAnyMatches =
    showEarned || showNonExamImported || showAnthropic || showHandsOn || showInProgress;

  const getCountForFilter = (filter: CredentialCategoryFilter): number => {
    switch (filter) {
      case 'Earned Certifications':
        return filteredEarned.length;
      case 'Courses, Badges & Training':
        return filteredNonExamImported.length;
      case 'Anthropic Academy':
        return filteredAnthropic.length;
      case 'Hands-On Learning':
        return filteredHandsOn.length;
      case 'In Progress':
        return filteredInProgress.length;
      default:
        return (
          filteredEarned.length +
          filteredNonExamImported.length +
          filteredAnthropic.length +
          filteredHandsOn.length +
          filteredInProgress.length
        );
    }
  };

  return (
    <>
      {/* Editorial Hero & Search/Filter Header */}
      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10">
        <Container>
          <Reveal>
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B5CF6]">
                  Credentials &amp; Continuous Learning
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]">
                  Certifications &amp;{' '}
                  <span className="font-serif-italic font-normal text-[#E4E4E7]">
                    engineering craft
                  </span>
                </h1>
                <p className="max-w-3xl text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Four proctored AWS certifications presented prominently alongside all 29 remaining
                  imported courses, exam preparation tracks, AWS knowledge badges, workshops, and
                  language qualifications (33 LinkedIn records total), plus separately approved
                  Anthropic Academy, KodeKloud, and in-progress tracks.
                </p>
              </div>

              {/* Compact Tabular Credential Summary Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {summaryStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/[0.08] bg-[#111114]/90 p-4 space-y-1"
                  >
                    <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F5F5F7] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-[#E4E4E7]">{stat.label}</p>
                    <p className="text-[11px] text-[#71717A]">{stat.detail}</p>
                  </div>
                ))}
              </div>

              {/* Accessible Search Input + Category Filter Tabs */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div className="relative w-full lg:max-w-md">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A1A1AA]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search 33 imported records, AWS, Udemy, Python, Michigan..."
                      aria-label="Search certifications, courses, badges, and learning tracks"
                      className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#111114] pl-10 pr-9 text-xs sm:text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6]/70 focus:outline-none"
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear credential search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-md text-[#A1A1AA] hover:text-[#F5F5F7] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>

                  <p className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                    Showing {getCountForFilter(activeFilter)} matching{' '}
                    {getCountForFilter(activeFilter) === 1 ? 'entry' : 'entries'}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter credentials and learning sections"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
                >
                  {credentialFilterOptions.map((option) => {
                    const isActive = activeFilter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(option)}
                        className={cn(
                          'relative px-3.5 py-2 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2',
                          isActive
                            ? 'text-[#F5F5F7] font-medium'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="cert-filter-indicator"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: 0.24, ease: TAB_EASE }
                            }
                            className="absolute inset-0 rounded-lg bg-[#18181D] border border-white/[0.09]"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span className="relative z-10">{option}</span>
                        <span className="relative z-10 font-mono text-[10px] text-[#71717A] tabular-nums">
                          {getCountForFilter(option)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Filtered Content Sections */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${activeFilter}-${normalizedQuery ? 'filtered' : 'all'}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.22, ease: TAB_EASE }
          }
        >
          {!hasAnyMatches ? (
            <section className="py-12 border-t border-white/[0.06]">
              <Container>
                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-8 text-center space-y-3">
                  <p className="text-sm text-[#D4D4D8]">
                    No credentials or courses matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('All');
                      setNonExamSubfilter('All');
                    }}
                    className="inline-flex h-9 items-center rounded-lg border border-white/[0.12] bg-[#18181D] px-4 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reset search and filters
                  </button>
                </div>
              </Container>
            </section>
          ) : null}

          {/* 1. Earned Proctored AWS Certifications */}
          {showEarned ? (
            <section
              aria-labelledby="earned-certifications-heading"
              className="py-10 sm:py-14 border-t border-white/[0.06]"
            >
              <Container>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div className="space-y-2 max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
                      01 · Proctored Vendor Credentials
                    </p>
                    <h2
                      id="earned-certifications-heading"
                      className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
                    >
                      Earned AWS Certifications
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      Four proctored Amazon Web Services examinations. Only CloudOps Engineer –
                      Associate specifies an expiration window (Feb 2026 – Feb 2029); license numbers
                      and verification links were not included in the source export and are omitted.
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-[#71717A] shrink-0">
                    Issuing organization: Amazon Web Services (AWS)
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredEarned.map((cert, idx) => (
                    <Reveal key={cert.id} delay={idx * 0.04}>
                      <SpotlightCard className="h-full rounded-2xl p-6 sm:p-7">
                        <article className="h-full flex flex-col justify-between gap-6">
                          <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                              <CertificationBadge
                                id={cert.id}
                                tier={cert.tier}
                                size="xl"
                                label={`${cert.issuer} ${cert.title}`}
                              />
                              <div className="min-w-0 space-y-1.5">
                                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                                  <span className="text-[#8B5CF6]">{cert.tier}</span>
                                  {' · '}
                                  <span>{cert.domain}</span>
                                </p>
                                <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F7] leading-snug">
                                  {cert.title}
                                </h3>
                                <p className="text-xs text-[#D4D4D8] flex items-center gap-2 pt-0.5">
                                  <BrandIcon name="AWS" size={18} />
                                  <span>{cert.issuer}</span>
                                </p>
                              </div>
                            </div>

                            <p className="text-sm text-[#D4D4D8] leading-relaxed">
                              {cert.description}
                            </p>
                          </div>

                          <div className="space-y-4 pt-4 border-t border-white/[0.07]">
                            <ul className="space-y-2">
                              {cert.competencies.map((competency) => (
                                <li
                                  key={competency}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A1A1AA]"
                                >
                                  <CheckCircle2
                                    className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0 mt-1"
                                    aria-hidden="true"
                                  />
                                  <span>{competency}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                              <span>
                                {cert.finishedOn
                                  ? `${cert.startedOn} – ${cert.finishedOn}`
                                  : `Issued ${cert.startedOn}`}
                              </span>
                              <span className="text-[#71717A]">{cert.validityNote}</span>
                            </div>
                          </div>
                        </article>
                      </SpotlightCard>
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          ) : null}

          {/* 2. Imported Courses, Knowledge Badges, Workshops & Languages (29 records) */}
          {showNonExamImported ? (
            <section
              aria-labelledby="imported-training-heading"
              className="py-10 sm:py-14 border-t border-white/[0.06]"
            >
              <Container>
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                  <div className="space-y-2 max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
                      02 · Courses, Exam Prep, Knowledge Badges &amp; Languages
                    </p>
                    <h2
                      id="imported-training-heading"
                      className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
                    >
                      Courses, Badges &amp; Training Archive
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      All 29 additional records from the LinkedIn Certifications export—kept
                      distinct from proctored AWS vendor certifications so prep courses, AWS Cloud
                      Quest, Cloud Practitioner Essentials Day, knowledge badge assessments, and
                      workshops are never conflated with certification exams.
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-[#71717A] shrink-0 tabular-nums">
                    {filteredNonExamImported.length} of {nonExamImported.length} archive entries
                  </p>
                </div>

                {/* Sub-category filter bar */}
                <div
                  role="tablist"
                  aria-label="Filter courses, badges, and workshops"
                  className="mb-6 flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
                >
                  {nonExamSubfilters.map((sub) => {
                    const selected = nonExamSubfilter === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setNonExamSubfilter(sub)}
                        className={cn(
                          'px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0',
                          selected
                            ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        {sub === 'All' ? 'All 29 Entries' : sub}
                      </button>
                    );
                  })}
                </div>

                {filteredNonExamImported.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredNonExamImported.map((record) => {
                      const hasCredlyBadge =
                        record.category === 'AWS Knowledge Badges' ||
                        record.id === 'li-cert-aws-cloud-quest';
                      const issuerLookup = record.name.toLowerCase().includes('samsung')
                        ? 'Samsung'
                        : record.issuer ?? record.name;

                      return (
                        <article
                          key={record.id}
                          className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <span className="font-mono text-[11px] text-[#8B5CF6]">
                                {record.category}
                              </span>
                              {hasCredlyBadge ? (
                                <CredentialBadge
                                  credentialIdOrName={record.name}
                                  size="md"
                                />
                              ) : (
                                <OrganizationLogo name={issuerLookup} variant="inline" />
                              )}
                            </div>

                            <h3 className="text-sm sm:text-base font-semibold text-[#F5F5F7] leading-snug">
                              {record.name}
                            </h3>
                          </div>

                          <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                            <span className="inline-flex items-center gap-2 min-w-0">
                              {record.issuer ? (
                                <OrganizationLogo name={record.issuer} variant="compact" />
                              ) : null}
                              <span className="truncate">
                                {record.issuer ?? 'Issuer not listed in source export'}
                              </span>
                            </span>
                            <span className="font-mono text-[11px] text-[#71717A] tabular-nums shrink-0">
                              {record.finishedOn
                                ? `${record.startedOn} – ${record.finishedOn}`
                                : record.startedOn}
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 text-sm text-[#A1A1AA]">
                    No entries matched within {nonExamSubfilter}.
                  </div>
                )}
              </Container>
            </section>
          ) : null}

          {/* 3. Anthropic Academy */}
          {showAnthropic ? (
            <section
              aria-labelledby="anthropic-academy-heading"
              className="py-10 sm:py-14 border-t border-white/[0.06]"
            >
              <Container>
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                  <div className="space-y-2 max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
                      03 · Applied AI Professional Development
                    </p>
                    <h2
                      id="anthropic-academy-heading"
                      className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
                    >
                      Anthropic Academy
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      Focused course tracks covering agentic developer workflows, Model Context
                      Protocol (MCP) server boundaries, Claude API patterns, and Amazon Bedrock
                      integration.
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-[#71717A] shrink-0">
                    Separately Approved Record · Not in LinkedIn CSV Export
                  </p>
                </div>

                {/* Transparent Verification Distinction Notice */}
                <Reveal>
                  <div className="mb-8 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4">
                    <OrganizationLogo name="Anthropic" variant="card" />
                    <div className="space-y-1.5">
                      <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#E4E4E7]">
                        Course-Completion Distinction &amp; Source Provenance
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        These tracks represent course-completion education rather than proctored
                        industry vendor certifications like AWS Solutions Architect or CKAD. They
                        are retained from separately approved portfolio/CV records and are not part
                        of the 33-row LinkedIn Certifications CSV export.
                      </p>
                    </div>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredAnthropic.map((course, idx) => (
                    <Reveal key={course.id} delay={idx * 0.04}>
                      <article className="surface-card h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA]">
                            <span className="inline-flex items-center gap-2 text-[#D4D4D8]">
                              <OrganizationLogo name="Anthropic" variant="compact" />
                              <span>Anthropic Academy</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <BrandIcon
                                name={
                                  course.id === 'intro-to-mcp'
                                    ? 'Model Context Protocol'
                                    : 'Claude'
                                }
                                size={14}
                              />
                              {course.id === 'claude-with-amazon-bedrock' ? (
                                <BrandIcon name="AWS" size={16} />
                              ) : null}
                              <span>Course-Completion Track</span>
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-[#F5F5F7] leading-snug">
                            {course.title}
                          </h3>
                          <p className="text-sm text-[#D4D4D8] leading-relaxed">
                            {course.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/[0.07] space-y-3">
                          <p className="text-xs text-[#71717A] leading-relaxed">
                            {course.completionStatus}
                          </p>
                          {course.relatedProjectLink ? (
                            <Link
                              to={course.relatedProjectLink.to}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E4E4E7] hover:text-[#A78BFA] transition-colors"
                            >
                              <span>{course.relatedProjectLink.label}</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          ) : null}
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          ) : null}

          {/* 4. Hands-On Learning */}
          {showHandsOn ? (
            <section
              aria-labelledby="hands-on-learning-heading"
              className="py-10 sm:py-14 border-t border-white/[0.06]"
            >
              <Container>
                <div className="space-y-2 max-w-2xl mb-8">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
                    04 · Applied Practice &amp; Core Foundations
                  </p>
                  <h2
                    id="hands-on-learning-heading"
                    className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
                  >
                    Hands-On Learning
                  </h2>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Deliberate practice pairing cloud-native infrastructure labs, Kubernetes
                    manifest authoring, applied AI evaluation benchmarks, algorithms, and systems
                    architecture.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredHandsOn.map((item, idx) => (
                    <Reveal key={item.id} delay={idx * 0.035}>
                      <article className="surface-card h-full rounded-2xl p-6 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="font-mono text-[11px] text-[#8B5CF6]">
                              {item.platformOrContext}
                            </p>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {item.id === 'kodekloud-linux' ? (
                                <>
                                  <OrganizationLogo name="KodeKloud" variant="compact" />
                                  <BrandIcon name="Linux" size={16} />
                                </>
                              ) : item.id === 'kodekloud-terraform' ? (
                                <>
                                  <OrganizationLogo name="KodeKloud" variant="compact" />
                                  <BrandIcon name="Terraform" size={16} />
                                </>
                              ) : item.id === 'k8s-ckad-practice' ? (
                                <BrandIcon name="Kubernetes" size={18} />
                              ) : item.id === 'applied-ai-experiments' ? (
                                <>
                                  <BrandIcon name="Claude" size={16} />
                                  <BrandIcon name="Gemini" size={16} />
                                </>
                              ) : (
                                <BrandIcon name={item.title} size={16} />
                              )}
                            </div>
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F7] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                            {item.focus}
                          </p>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-white/[0.07]">
                          <ul className="space-y-2">
                            {item.practiceHighlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2 text-xs text-[#D4D4D8] leading-relaxed"
                              >
                                <span
                                  className="mt-1.5 h-1 w-1 rounded-full bg-[#8B5CF6] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          {item.link ? (
                            item.link.external ? (
                              <a
                                href={item.link.to}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-medium text-[#E4E4E7] hover:text-[#A78BFA] transition-colors"
                              >
                                <BrandIcon name="GitHub" size={14} />
                                <span>{item.link.label}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <Link
                                to={item.link.to}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E4E4E7] hover:text-[#A78BFA] transition-colors"
                              >
                                <span>{item.link.label}</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            )
                          ) : null}
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          ) : null}

          {/* 5. Certifications and Learning in Progress */}
          {showInProgress ? (
            <section
              aria-labelledby="in-progress-heading"
              className="py-10 sm:py-14 border-t border-white/[0.06]"
            >
              <Container>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div className="space-y-2 max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
                      05 · Active Exam &amp; Study Roadmap
                    </p>
                    <h2
                      id="in-progress-heading"
                      className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
                    >
                      Certifications &amp; Learning in Progress
                    </h2>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      Credentials currently under study—explicitly labeled as in progress without
                      unearned badges, arbitrary completion percentages, or tentative target dates.
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-[#71717A] shrink-0">
                    Status: In Progress (Not Yet Awarded)
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredInProgress.map((pending, idx) => (
                    <Reveal key={pending.id} delay={idx * 0.04}>
                      <article className="surface-card h-full rounded-2xl p-6 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <OrganizationLogo name={pending.issuer} variant="inline" />
                              <span className="font-mono text-[11px] text-[#A1A1AA] truncate">
                                {pending.issuer.replace(/ \(Separately Approved.*\)$/, '')}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-[#A78BFA] inline-flex items-center gap-1.5 shrink-0">
                              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{pending.statusLabel}</span>
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-[#F5F5F7] leading-snug">
                            {pending.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                            {pending.focusSummary}
                          </p>
                        </div>

                        <p className="pt-4 border-t border-white/[0.07] text-xs text-[#71717A] leading-relaxed">
                          {pending.supportingWork}
                        </p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </Container>
            </section>
          ) : null}
        </motion.div>
      </AnimatePresence>

      {/* Portfolio Navigation Bridges */}
      <section className="py-10 sm:py-12 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                to="/projects"
                className="surface-card group rounded-2xl p-6 flex items-center justify-between gap-4 transition-colors hover:border-white/[0.16]"
              >
                <div className="flex items-start gap-3.5">
                  <FolderGit2
                    className="h-5 w-5 text-[#8B5CF6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7] group-hover:text-white">
                      Projects &amp; Case Studies
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                      See these cloud, MCP, and infrastructure patterns applied in Relaymark and AI
                      Travel Agent.
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] transition-transform group-hover:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/resume"
                className="surface-card group rounded-2xl p-6 flex items-center justify-between gap-4 transition-colors hover:border-white/[0.16]"
              >
                <div className="flex items-start gap-3.5">
                  <FileText
                    className="h-5 w-5 text-[#8B5CF6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7] group-hover:text-white">
                      Structured Resume
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                      Review my full employment, University of Chicago M.S., awards, and technical
                      skills summary.
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] transition-transform group-hover:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}

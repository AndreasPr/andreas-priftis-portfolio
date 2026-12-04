import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronDown,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
} from 'lucide-react';
import { experienceData } from '@/src/data/experience';
import { educationData } from '@/src/data/education';
import { awardsData } from '@/src/data/awards';
import type { ExperienceItem } from '@/src/data/types';
import { Container } from '@/src/components/ui/Container';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { Reveal } from '@/src/components/animations/Reveal';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';
import { cn } from '@/src/lib/utils';

const VerifiedImpactChart = lazy(() =>
  import('@/src/components/projects/EngineeringCharts').then((mod) => ({
    default: mod.VerifiedImpactChart,
  }))
);

type ExperienceFilter = 'all' | 'engineering' | 'leadership' | 'enterprise' | 'finance';

const roleEngagementBadge: Record<
  ExperienceItem['id'],
  { kind: string; overlapNote: string }
> = {
  'independent-engineering': {
    kind: 'Independent Software Development',
    overlapNote: 'Runs concurrently alongside independent trading activity (June 2025 – Present)',
  },
  'embs-lead-engineer': {
    kind: 'Volunteer Engineering Leadership · Prototype',
    overlapNote: 'Overlapped with University of Chicago M.S. studies (August 2023 – March 2025)',
  },
  'igem-dry-lab': {
    kind: 'Competition & Volunteer Collaboration',
    overlapNote:
      'Overlapped with independent trading (through June 2023) & start of UChicago M.S. (August 2023)',
  },
  'independent-trader': {
    kind: 'Non-Engineering · Self-Employed Financial Markets',
    overlapNote:
      'Span 1 overlapped iGEM Athens (Jan 2021 – Jun 2023); Span 2 runs alongside independent engineering (Jun 2025 – Present)',
  },
  'cognity-salesforce': {
    kind: 'Conventional Software Engineering Employment',
    overlapNote: 'Followed completion of B.S. in Computer Science (September 2019)',
  },
  'altair-software-dev': {
    kind: 'Conventional Software Engineering Employment',
    overlapNote: 'Completed concurrently during final semester of B.S. studies',
  },
  'aiesec-b2c-volunteer': {
    kind: 'Volunteer Organization · Non-Paid Student Exchange',
    overlapNote: 'Completed concurrently during University of Piraeus B.S. studies (Sep 2017 – Feb 2018)',
  },
};

const chronologicalOrderIds: ExperienceItem['id'][] = [
  'independent-engineering',
  'embs-lead-engineer',
  'igem-dry-lab',
  'independent-trader',
  'cognity-salesforce',
  'altair-software-dev',
  'aiesec-b2c-volunteer',
];

const validFilters = new Set<ExperienceFilter>([
  'all',
  'engineering',
  'leadership',
  'enterprise',
  'finance',
]);

export function ExperiencePage() {
  const { search, hash } = useLocation();
  const [filter, setFilter] = useState<ExperienceFilter>('all');
  const [showAllUnipiCourses, setShowAllUnipiCourses] = useState(false);
  const [showBoothNotes, setShowBoothNotes] = useState(false);

  const degreeEntries = educationData.filter((edu) => edu.entryType === 'degree');
  const courseworkEntries = educationData.filter((edu) => edu.entryType === 'coursework');

  useEffect(() => {
    const params = new URLSearchParams(search);
    const cat = params.get('category') as ExperienceFilter | null;
    if (cat && validFilters.has(cat)) {
      setFilter(cat);
    } else if (!cat) {
      setFilter('all');
    }
  }, [search]);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [hash]);

  const orderedRoles = useMemo(() => {
    const sorted = [...experienceData].sort(
      (a, b) => chronologicalOrderIds.indexOf(a.id) - chronologicalOrderIds.indexOf(b.id)
    );
    if (filter === 'all') return sorted;
    return sorted.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <>
      {/* Hero Header & Category Filter */}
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
            <div className="space-y-7">
              <div className="max-w-3xl space-y-4">
                <p className="font-mono text-xs text-[#8B5CF6]">
                  Experience, Volunteering &amp; Education
                </p>
                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  Engineering career,{' '}
                  <span className="font-editorial font-normal text-[#E4E4E7]">
                    team leadership &amp;
                  </span>{' '}
                  academic foundations.
                </h1>
                <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                  A transparent timeline spanning independent software engineering, volunteer team
                  leadership at EMBS, iGEM Athens Gold Medal collaboration, enterprise CRM and
                  travel software roles, AIESEC student exchange volunteering, and independent equity
                  trading—with overlapping dates marked explicitly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filter experience by category"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
                >
                  {(
                    [
                      { id: 'all', label: 'All Entries' },
                      { id: 'engineering', label: 'Independent Dev' },
                      { id: 'leadership', label: 'Volunteer & Competition' },
                      { id: 'enterprise', label: 'Enterprise Employment' },
                      { id: 'finance', label: 'Non-Engineering' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={filter === tab.id}
                      onClick={() => setFilter(tab.id)}
                      className={cn(
                        'px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0',
                        filter === tab.id
                          ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  {orderedRoles.length} timeline {orderedRoles.length === 1 ? 'entry' : 'entries'}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Visual Timeline */}
      <section id="timeline" className="py-12 sm:py-16">
        <Container>
          <div className="relative space-y-8 md:pl-8">
            {/* Subtle structural vertical rail on medium+ viewports */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-2 top-3 bottom-3 w-px bg-white/[0.08]"
            />

            {orderedRoles.map((item, idx) => {
              const badgeMeta = roleEngagementBadge[item.id] ?? {
                kind: item.isVolunteer ? 'Volunteer Collaboration' : 'Role',
                overlapNote: item.timelineNote ?? '',
              };
              const numberLabel = String(idx + 1).padStart(2, '0');

              return (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <div id={item.id} className="relative">
                    {/* Hairline node tick on desktop rail */}
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute -left-[30px] top-8 h-3 w-3 items-center justify-center rounded-full border border-[#8B5CF6]/70 bg-[#08080A]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                    </span>

                    <SpotlightCard className="rounded-3xl p-6 sm:p-8">
                      <article className="space-y-5">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <OrganizationLogo name={item.organization} variant="card" className="mt-1" />
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                                <span className="tabular-nums">{numberLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span>{badgeMeta.kind}</span>
                              </div>

                              <h2 className="text-xl sm:text-2xl font-semibold text-[#F5F5F7]">
                                {item.role}
                              </h2>

                              <p className="text-sm text-[#D4D4D8]">
                                {item.organization} · {item.location}
                              </p>
                            </div>
                          </div>

                          <div className="lg:text-right space-y-1 shrink-0">
                            <p className="font-mono text-xs sm:text-sm text-[#F5F5F7] tabular-nums">
                              {item.period}
                            </p>
                            {badgeMeta.overlapNote ? (
                              <p className="text-[11px] text-[#A1A1AA] max-w-xs lg:ml-auto">
                                {badgeMeta.overlapNote}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        {item.timelineNote ? (
                          <p className="text-xs font-mono text-[#A1A1AA] border-t border-white/[0.06] pt-3">
                            Scope: {item.timelineNote}
                          </p>
                        ) : null}

                        <ul className="space-y-2.5 text-sm text-[#D4D4D8] leading-relaxed list-disc pl-5 marker:text-[#8B5CF6]">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>

                        {item.quantifiedHighlights && item.quantifiedHighlights.length > 0 ? (
                          <div className="pt-4 border-t border-white/[0.07] flex flex-wrap gap-6 tabular-nums">
                            {item.quantifiedHighlights.map((highlight) => (
                              <div key={highlight.label}>
                                <span className="font-mono text-base font-semibold text-[#F5F5F7]">
                                  {highlight.metric}
                                </span>{' '}
                                <span className="text-xs text-[#A1A1AA]">{highlight.label}</span>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        {item.stack && item.stack.length > 0 ? (
                          <div className="pt-1 flex flex-wrap items-center gap-2">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                              >
                                <BrandIcon name={tech} size={13} />
                                <span>{tech}</span>
                              </span>
                            ))}
                          </div>
                        ) : null}

                        {item.relatedProjectIds || item.relatedAwardId ? (
                          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                            {item.relatedProjectIds ? (
                              <Link
                                to="/projects#client-and-academic"
                                className="inline-flex items-center gap-1 font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
                              >
                                <span>Inspect client Salesforce engagements</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ) : null}
                            {item.relatedAwardId ? (
                              <a
                                href="https://2023.igem.wiki/athens/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
                              >
                                <span>Official iGEM Athens 2023 Wiki</span>
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                        ) : null}
                      </article>
                    </SpotlightCard>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-14">
              <Suspense
                fallback={
                  <div
                    aria-busy="true"
                    className="h-96 rounded-2xl border border-white/[0.08] bg-[#111114] p-6"
                  />
                }
              >
                <VerifiedImpactChart />
              </Suspense>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Dedicated Leadership & Culture Section */}
      <section id="leadership-culture" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="space-y-10">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs text-[#8B5CF6]">Leadership &amp; Culture</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F5F7]">
                  Building products.{' '}
                  <span className="font-editorial font-normal text-[#E4E4E7]">
                    Building teams.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Software craftsmanship scales through people, clear habits, and shared ownership.
                  Alongside technical execution, I have invested deeply in helping volunteer teams,
                  student competitors, and consulting peers work cohesively.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      EMBS · Lead Software Engineer (Volunteer)
                    </p>
                    <OrganizationLogo
                      name="EMBS Student Healthcare Engineering Project"
                      variant="inline"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F5F5F7]">
                    Leading 6 engineers &amp; workflows
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Guided six engineers on an AI-enabled patient management prototype—selecting the
                    architecture stack, establishing GitHub branching and code review standards, and
                    coordinating sprint execution through Jira.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      iGEM Athens · Gold Medal Team
                    </p>
                    <OrganizationLogo name="iGEM Athens" variant="inline" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F5F5F7]">
                    Mentoring delivery &amp; recruiting
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Built the 2023 iGEM Athens competition website inside a multidisciplinary
                    scientific/engineering team, mentored presentation delivery, and helped recruit
                    incoming contributors for the 2024 team.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#8B5CF6]">
                      Cognity S.A. &amp; AIESEC B2C
                    </p>
                    <div className="flex items-center gap-1.5">
                      <OrganizationLogo name="Cognity S.A." variant="inline" />
                      <OrganizationLogo name="AIESEC" variant="inline" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-[#F5F5F7]">
                    Team alignment &amp; communication
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Coordinated eight consultants across Agile sprints at Cognity S.A. and supported
                    youth exchange outreach (ages 18–30) on EXPA as a volunteer B2C member with
                    AIESEC (Sep 2017 – Feb 2018).
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Education & Awards Section */}
      <section id="education" className="py-16 border-t border-white/[0.06]">
        <Container>
          <Reveal>
            <div className="space-y-8">
              <div className="max-w-3xl space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education &amp; Academic Honors</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                  University of Chicago, University of Piraeus &amp; Venture Coursework
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {degreeEntries.map((edu) => {
                  const isUnipi = edu.id === 'unipi-bs';
                  return (
                    <SpotlightCard key={edu.id} className="rounded-3xl p-6 sm:p-8 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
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
                          <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                            {[
                              edu.rank ? `Rank: ${edu.rank}` : null,
                              edu.gpa ? `GPA: ${edu.gpa}` : null,
                              edu.completedCoursesCount
                                ? `${edu.completedCoursesCount} courses`
                                : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        ) : null}
                      </div>

                      {edu.coursework && edu.coursework.length > 0 ? (
                        <div className="pt-3 border-t border-white/[0.07] space-y-2">
                          <p className="font-mono text-[11px] text-[#A1A1AA]">
                            {isUnipi
                              ? `Indicative Coursework (${edu.coursework.length})`
                              : `Relevant Coursework (${edu.coursework.length})`}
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
                                    ? 'Hide full list'
                                    : `Show all ${edu.coursework.length} courses`}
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
                        <div className="pt-3 border-t border-white/[0.07] space-y-1">
                          <p className="font-mono text-[11px] text-[#A1A1AA]">Bachelor Thesis</p>
                          <p className="text-xs sm:text-sm text-[#D4D4D8]">{edu.thesisTitle}</p>
                        </div>
                      ) : null}

                      {edu.achievement ? (
                        <div className="pt-3 border-t border-white/[0.07] text-sm text-[#D4D4D8] leading-relaxed flex items-start gap-2.5">
                          <Award className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                          <span>{edu.achievement}</span>
                        </div>
                      ) : null}
                    </SpotlightCard>
                  );
                })}
              </div>

              {/* Booth Non-Degree Graduate Coursework */}
              {courseworkEntries.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <OrganizationLogo name={item.institution} variant="card" />
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-[#8B5CF6]">
                          Non-Degree Graduate Coursework · {item.programFocus}
                        </p>
                        <h3 className="text-lg font-semibold text-[#F5F5F7]">{item.institution}</h3>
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
                    <div className="space-y-2">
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

              {/* Distinctions Strip */}
              <div id="honors" className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {awardsData.map((award) => (
                  <div
                    key={award.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 flex items-start gap-4"
                  >
                    <OrganizationLogo
                      name={award.id === 'igem-athens-gold' ? 'iGEM Foundation' : 'IKY'}
                      label={award.issuer}
                      variant="card"
                    />
                    <div className="space-y-1.5">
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
                      <p className="text-sm font-semibold text-[#F5F5F7]">{award.title}</p>
                      <p className="text-xs text-[#A1A1AA] leading-relaxed">{award.context}</p>
                      {award.externalUrl ? (
                        <a
                          href={award.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors pt-0.5"
                        >
                          <span>{award.externalUrlLabel ?? 'Reference'}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              {/* Closing Navigation Bridges to Projects & Resume */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Link
                  to="/projects"
                  className="group rounded-3xl border border-white/[0.08] bg-[#111114] p-6 hover:border-[#8B5CF6]/45 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>Next Stop</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#F5F5F7]">Explore My Projects</h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Inspect Relaymark, AI Travel Agent, client engagements, and technical labs.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] group-hover:translate-x-1 transition-all shrink-0" />
                </Link>

                <Link
                  to="/resume"
                  className="group rounded-3xl border border-white/[0.08] bg-[#111114] p-6 hover:border-[#8B5CF6]/45 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                      <FileText className="h-3.5 w-3.5" />
                      <span>Credentials</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#F5F5F7]">View Full Resume</h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Complete structured employment, skills, education, and certifications.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] group-hover:translate-x-1 transition-all shrink-0" />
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

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Download,
  Mail,
  Printer,
  Send,
} from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { socialLinksData } from '@/src/data/social';
import { projectsData } from '@/src/data/projects';
import { additionalProjectsData } from '@/src/data/labsAndExplorations';
import { experienceData } from '@/src/data/experience';
import { educationData } from '@/src/data/education';
import { awardsData } from '@/src/data/awards';
import { skillGroupsData } from '@/src/data/skills';
import {
  anthropicAcademyCourses,
  earnedCertificationsList,
  importedCredentialsList,
  inProgressCredentials,
} from '@/src/data/credentialsShowcase';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { CredentialBadge } from '@/src/components/ui/CredentialBadge';
import { Reveal } from '@/src/components/animations/Reveal';

export function ResumePage() {
  const [hasPublicPdf, setHasPublicPdf] = useState(false);

  const github = socialLinksData.find((s) => s.id === 'github');
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin');
  const additionalCourseCount = importedCredentialsList.filter(
    (c) => !c.isProctoredVendorCertification
  ).length;

  useEffect(() => {
    let active = true;
    // Verify that /resume.pdf actually exists and serves application/pdf rather than Vite's HTML fallback.
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') ?? '';
        setHasPublicPdf(res.ok && contentType.toLowerCase().includes('application/pdf'));
      })
      .catch(() => {
        if (active) setHasPublicPdf(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-12 sm:py-16">
      <Container size="narrow">
        <div className="no-print">
          <Reveal>
            <SectionHeading
              kicker="Curriculum Vitae"
              title="Structured"
              italicWord="resume"
              description="Web resume generated from the centralized portfolio content layer, formatted for engineering recruiting review and clean single-column printing (private phone numbers and personal records omitted)."
              action={
                <div className="flex flex-wrap items-center gap-2.5">
                  {hasPublicPdf ? (
                    <a
                      href="/resume.pdf"
                      download="Andreas_Priftis_Resume.pdf"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F5F5F7] px-4 text-xs font-medium text-[#08080A] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={
                      hasPublicPdf
                        ? 'inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111114] px-4 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors cursor-pointer whitespace-nowrap shrink-0'
                        : 'inline-flex h-10 items-center gap-2 rounded-lg bg-[#F5F5F7] px-4 text-xs font-medium text-[#08080A] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0'
                    }
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Print Resume</span>
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.2] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Contact</span>
                  </Link>

                  {github ? (
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.2] transition-colors whitespace-nowrap shrink-0"
                    >
                      <BrandIcon name="GitHub" size={14} />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                    </a>
                  ) : null}

                  {linkedin ? (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.2] transition-colors whitespace-nowrap shrink-0"
                    >
                      <BrandIcon name="LinkedIn" size={14} />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              }
            />
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <article
            aria-label="Andreas Priftis Public Resume"
            className="resume-sheet mt-8 rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-10 space-y-7"
          >
            {/* Name, Professional Title & Contact Strip */}
            <header className="print-divider border-b border-white/[0.08] pb-6 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                  {profileData.name}
                </h1>
                <span className="print-muted font-mono text-xs text-[#A1A1AA]">
                  {profileData.location}
                </span>
              </div>

              <p className="text-sm sm:text-base font-medium text-[#E4E4E7]">
                {profileData.title}
              </p>

              <p className="print-muted text-xs text-[#A1A1AA]">
                {profileData.availability}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#D4D4D8]">
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#A78BFA] transition-colors"
                >
                  <Mail className="no-print h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  <span>{profileData.email}</span>
                </a>
                {github ? (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A78BFA] transition-colors"
                  >
                    github.com/AndreasPr
                  </a>
                ) : null}
                {linkedin ? (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A78BFA] transition-colors"
                  >
                    linkedin.com/in/andreas-priftis
                  </a>
                ) : null}
              </div>
            </header>

            {/* Professional Summary */}
            <section className="space-y-2.5 print-avoid-break">
              <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                Professional Summary
              </h2>
              <div className="space-y-2 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                <p>
                  {profileData.introParagraphs[0]} {profileData.introParagraphs[1]}
                </p>
                <p className="print-muted text-[#A1A1AA]">{profileData.introParagraphs[2]}</p>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="print-divider space-y-3 border-t border-white/[0.07] pt-6 print-avoid-break">
              <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                Technical Skills
              </h2>
              <div className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
                {skillGroupsData.map((group) => (
                  <p key={group.id} className="leading-relaxed">
                    <span className="font-semibold text-[#F5F5F7]">{group.title}: </span>
                    <span className="print-muted text-[#A1A1AA]">
                      {group.items.join(', ')}
                    </span>
                  </p>
                ))}
              </div>
            </section>

            {/* Professional, Engineering & Volunteer Experience */}
            <section className="print-divider space-y-5 border-t border-white/[0.07] pt-6">
              <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                Experience &amp; Volunteering
              </h2>
              <div className="space-y-5">
                {experienceData.map((role) => (
                  <div key={role.id} className="space-y-1.5 print-avoid-break">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        {role.role}{' '}
                        <span className="print-muted font-normal text-[#D4D4D8]">
                          · {role.organization}, {role.location}
                        </span>
                      </p>
                      <span className="print-muted font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {role.period}
                      </span>
                    </div>
                    {role.timelineNote ? (
                      <p className="print-muted text-[11px] font-mono text-[#71717A]">
                        {role.timelineNote}
                      </p>
                    ) : null}
                    <ul className="space-y-1 text-xs sm:text-sm text-[#D4D4D8] list-disc pl-5 marker:text-[#8B5CF6]">
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Selected Projects */}
            <section className="print-divider space-y-5 border-t border-white/[0.07] pt-6">
              <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                Selected Projects &amp; Engagements
              </h2>
              <div className="space-y-5">
                {projectsData.map((project) => (
                  <div key={project.slug} className="space-y-2 print-avoid-break">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        <Link
                          to={project.route}
                          className="hover:text-[#A78BFA] transition-colors"
                        >
                          {project.title}
                        </Link>{' '}
                        <span className="print-muted font-normal text-[#D4D4D8]">
                          — {project.subtitle}
                        </span>
                      </p>
                      <span className="print-muted font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {project.timeframe}
                      </span>
                    </div>

                    <p className="print-muted font-mono text-[11px] text-[#A1A1AA]">
                      Stack: {project.stack.join(' · ')}
                    </p>

                    <ul className="space-y-1 text-xs sm:text-sm text-[#D4D4D8] list-disc pl-5 marker:text-[#8B5CF6]">
                      {project.highlights.slice(0, 3).map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>

                    <div className="no-print flex flex-wrap items-center gap-4 pt-0.5 text-xs font-mono">
                      <Link
                        to={project.route}
                        className="text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
                      >
                        Case Study ({project.route})
                      </Link>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                      >
                        Repository
                      </a>
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                        >
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}

                {/* Consulting, Web & Academic Thesis Projects */}
                <div className="pt-2 space-y-2.5 border-t border-white/[0.06] print-avoid-break">
                  <p className="print-muted font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    Client Consulting, Web Portal &amp; Thesis Archive
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
                    {additionalProjectsData.map((proj) => (
                      <li key={proj.id} className="leading-relaxed">
                        <span className="font-semibold text-[#F5F5F7]">{proj.title}</span>{' '}
                        <span className="print-muted font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                          ({proj.period} · {proj.provenanceLabel})
                        </span>
                        : <span className="print-muted text-[#A1A1AA]">{proj.summary}</span>
                        {proj.url ? (
                          <span className="print-muted font-mono text-[11px] text-[#A78BFA]">
                            {' '}
                            [{proj.url}]
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Education & Graduate Coursework */}
            <section className="print-divider space-y-4 border-t border-white/[0.07] pt-6 print-avoid-break">
              <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                Education &amp; Graduate Coursework
              </h2>
              <div className="space-y-3">
                {educationData.map((edu) => (
                  <div key={edu.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F7]">
                        <OrganizationLogo
                          name={edu.institution}
                          variant="compact"
                          className="no-print shrink-0"
                        />
                        <span>
                          {edu.degree}{' '}
                          <span className="print-muted font-normal text-[#D4D4D8]">
                            · {edu.institution}, {edu.location}
                          </span>
                        </span>
                      </p>
                      <span className="print-muted font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    {edu.department || edu.programFocus || edu.gpa || edu.rank ? (
                      <p className="print-muted font-mono text-[11px] text-[#A1A1AA]">
                        {[
                          edu.department,
                          edu.programFocus,
                          edu.rank ? `Rank: ${edu.rank}` : null,
                          edu.gpa ? `GPA: ${edu.gpa}` : null,
                          edu.completedCoursesCount
                            ? `${edu.completedCoursesCount} courses completed`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    ) : null}
                    {edu.coursework && edu.coursework.length > 0 ? (
                      <p className="print-muted text-xs text-[#A1A1AA]">
                        Coursework:{' '}
                        {edu.coursework.length > 10
                          ? `${edu.coursework.slice(0, 10).join(', ')} (+${
                              edu.coursework.length - 10
                            } more)`
                          : edu.coursework.join(', ')}
                      </p>
                    ) : null}
                    {edu.thesisTitle ? (
                      <p className="print-muted text-xs text-[#A1A1AA]">
                        Bachelor Thesis: {edu.thesisTitle}
                      </p>
                    ) : null}
                    {edu.achievement ? (
                      <p className="print-muted text-xs text-[#A1A1AA]">{edu.achievement}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section className="print-divider space-y-3 border-t border-white/[0.07] pt-6 print-avoid-break">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                  Certifications &amp; Continuous Learning
                </h2>
                <Link
                  to="/certifications"
                  className="no-print font-mono text-[11px] text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                >
                  Full Credentials Archive ({importedCredentialsList.length} Imported)
                </Link>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#D4D4D8]">
                <div className="no-print flex flex-wrap items-center gap-3 pb-1">
                  {earnedCertificationsList.map((cert) => (
                    <div
                      key={cert.id}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-2.5 py-1.5"
                    >
                      <CredentialBadge credentialIdOrName={cert.id} size="sm" />
                      <span className="text-xs font-medium text-[#E4E4E7]">
                        {cert.title.replace('AWS Certified ', '')}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="leading-relaxed">
                  <span className="font-semibold text-[#F5F5F7]">
                    Earned AWS Certifications:{' '}
                  </span>
                  <span className="print-muted text-[#A1A1AA]">
                    {earnedCertificationsList
                      .map((c) =>
                        c.finishedOn
                          ? `${c.title} (${c.startedOn}–${c.finishedOn})`
                          : `${c.title} (${c.startedOn})`
                      )
                      .join(' · ')}
                  </span>
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-[#F5F5F7]">
                    Anthropic Academy (Course-Completion Tracks · Separately Approved):{' '}
                  </span>
                  <span className="print-muted text-[#A1A1AA]">
                    {anthropicAcademyCourses.map((c) => c.title).join(' · ')}
                  </span>
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-[#F5F5F7]">In Progress: </span>
                  <span className="print-muted text-[#A1A1AA]">
                    {inProgressCredentials.map((c) => c.title).join(' · ')}
                  </span>
                </p>
                <p className="print-muted text-xs text-[#A1A1AA]">
                  Additional searchable archive: {additionalCourseCount} imported courses, AWS
                  Knowledge Badges, workshops, and University of Michigan English qualifications on{' '}
                  <Link to="/certifications" className="text-[#A78BFA] hover:underline">
                    /certifications
                  </Link>
                  .
                </p>
              </div>
            </section>

            {/* Awards */}
            <section className="print-divider space-y-3 border-t border-white/[0.07] pt-6 print-avoid-break">
              <h2 className="print-accent font-mono text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                Honors &amp; Awards
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
                {awardsData.map((award) => (
                  <li
                    key={award.id}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <span>
                      <span className="font-semibold text-[#F5F5F7]">{award.title}</span>{' '}
                      <span className="print-muted text-[#A1A1AA]">— {award.issuer}</span>
                    </span>
                    <span className="print-muted font-mono text-xs text-[#A1A1AA] tabular-nums">
                      {award.issuedOn && award.issuedOn !== award.yearOrPeriod
                        ? `${award.yearOrPeriod} (Issued ${award.issuedOn})`
                        : award.yearOrPeriod}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Public Social Links Footer */}
            <div className="print-divider border-t border-white/[0.07] pt-5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono print-muted text-[#A1A1AA]">
              <span>
                Email: {profileData.email} · GitHub: github.com/AndreasPr · LinkedIn:
                linkedin.com/in/andreas-priftis
              </span>
              <Link
                to="/links"
                className="no-print text-[#A78BFA] hover:text-[#F5F5F7] transition-colors"
              >
                All Profile Links (/links)
              </Link>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}

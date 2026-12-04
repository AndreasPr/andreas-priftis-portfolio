import { Link } from 'react-router-dom';
import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { skillGroupsData } from '@/src/data/skills';
import { certificationsData } from '@/src/data/certifications';
import { educationData } from '@/src/data/education';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { AssetFrame } from '@/src/components/ui/AssetFrame';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { CredentialBadge } from '@/src/components/ui/CredentialBadge';
import { Reveal } from '@/src/components/animations/Reveal';

export function BentoAboutSection() {
  const coreSkillColumns = skillGroupsData.slice(0, 3);

  return (
    <section className="py-20 sm:py-24 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Overview"
            title="Engineering depth across"
            italicWord="every layer"
            description="Combining computer science rigor from the University of Chicago with end-to-end product ownership across full-stack engineering, applied AI, and cloud architecture."
            action={
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] hover:text-[#8B5CF6] transition-colors"
              >
                <span>About Andreas</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Portrait & Academic Foundation */}
          <Reveal delay={0.04} className="lg:col-span-5">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#18181D]">
                  <AssetFrame
                    asset={profileData.assets.portrait}
                    priority
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-xs text-[#8B5CF6]">Profile</p>
                  <h3 className="text-xl font-semibold text-[#F5F5F7]">
                    {profileData.name}
                  </h3>
                  <p className="text-xs text-[#D4D4D8]">{profileData.location}</p>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {profileData.availability}
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-white/[0.07] pt-5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
                  <GraduationCap className="h-4 w-4 text-[#8B5CF6]" />
                  <span>Education</span>
                </div>
                <div className="space-y-4">
                  {educationData
                    .filter((edu) => edu.entryType === 'degree')
                    .map((edu) => (
                      <div key={edu.id} className="flex items-start gap-3">
                        <OrganizationLogo name={edu.institution} variant="inline" className="mt-0.5" />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-semibold text-[#F5F5F7]">
                              {edu.degree}
                            </p>
                            <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-xs text-[#D4D4D8]">{edu.institution}</p>
                          {edu.coursework && edu.id === 'uchicago-ms' ? (
                            <p className="text-xs text-[#A1A1AA] leading-relaxed">
                              Coursework: {edu.coursework.slice(0, 5).join(' · ')}
                            </p>
                          ) : null}
                          {edu.achievement ? (
                            <p className="text-xs text-[#A1A1AA] leading-relaxed">
                              {edu.achievement}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  <Link
                    to="/about#education"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5F7] transition-colors pt-1"
                  >
                    <span>Includes Booth Polsky Center coursework &amp; full transcripts</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Engineering Principles */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-[#8B5CF6]">How I Build</p>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                  Architectural discipline from idea to deployment
                </h3>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {profileData.engineeringPrinciples.map((principle) => (
                  <div key={principle.index} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#8B5CF6] tabular-nums">
                        {principle.index}.
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                          {principle.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 3: Technical Stack */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-[#8B5CF6]">Technical Stack</p>
                  <h3 className="mt-1.5 text-xl font-semibold text-[#F5F5F7]">
                    Full-stack, applied AI, and cloud systems
                  </h3>
                </div>
                <Link
                  to="/about"
                  className="text-xs text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                >
                  All 5 skill domains
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {coreSkillColumns.map((group) => (
                  <div key={group.id} className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-[#F5F5F7]">
                      {group.title}
                    </h4>
                    <ul className="space-y-2 text-xs text-[#D4D4D8]">
                      {group.items.slice(0, 9).map((skill) => (
                        <li key={skill} className="flex items-center gap-2 font-mono">
                          <BrandIcon name={skill} size={14} />
                          <span className="truncate">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 4: Verified Certifications */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="surface-card h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#8B5CF6]">
                    <Award className="h-4 w-4" />
                    <span>Certifications</span>
                  </div>
                  <Link
                    to="/certifications"
                    className="text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                  >
                    View all
                  </Link>
                </div>

                <ul className="divide-y divide-white/[0.07]">
                  {certificationsData.map((cert) => (
                    <li key={cert.id} className="py-3 first:pt-0 last:pb-0 flex items-center gap-3.5">
                      {cert.level !== 'In Progress' ? (
                        <CredentialBadge
                          credentialIdOrName={cert.title}
                          size="sm"
                        />
                      ) : (
                        <OrganizationLogo name={cert.issuer} variant="inline" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F5F7] leading-snug">
                          {cert.title}
                        </p>
                        <p className="text-xs text-[#A1A1AA]">
                          {cert.issuer} · {cert.level}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

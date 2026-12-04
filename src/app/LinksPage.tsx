import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Share2,
} from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { socialLinksData } from '@/src/data/social';
import { projectsData } from '@/src/data/projects';
import { Container } from '@/src/components/ui/Container';
import { AssetFrame } from '@/src/components/ui/AssetFrame';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { CredentialBadge } from '@/src/components/ui/CredentialBadge';
import { Reveal } from '@/src/components/animations/Reveal';

export function LinksPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);

  const github = socialLinksData.find((s) => s.id === 'github');
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPageLink = async () => {
    try {
      const shareUrl = `${window.location.origin}/links`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShareUrl(true);
      setTimeout(() => setCopiedShareUrl(false), 1800);
    } catch {
      setCopiedShareUrl(false);
    }
  };

  return (
    <section className="py-12 sm:py-16">
      <Container size="narrow">
        {/* Centered Shareable Profile Header */}
        <Reveal>
          <div className="surface-card rounded-3xl p-6 sm:p-8 text-center space-y-5">
            <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border border-white/[0.15] bg-[#18181D] shadow-[0_0_32px_-10px_rgba(139,92,246,0.45)]">
              <AssetFrame
                asset={profileData.assets.portrait}
                priority
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                {profileData.name}
              </h1>
              <p className="text-sm sm:text-base text-[#D4D4D8] max-w-lg mx-auto">
                {profileData.title}
              </p>
              <p className="inline-flex items-center justify-center gap-1.5 text-xs text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-[#8B5CF6] shrink-0" aria-hidden="true" />
                <span>
                  {profileData.location} · Open to full-time &amp; remote roles
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0B0B0E] px-4 text-xs font-mono text-[#E4E4E7] hover:border-white/[0.22] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Copied {profileData.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>{profileData.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyPageLink}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0B0B0E] px-4 text-xs text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-white/[0.22] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedShareUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Profile Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Primary Profiles & Resume */}
        <div className="mt-8 space-y-6">
          <Reveal delay={0.04}>
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B5CF6] px-1">
                Primary Profiles &amp; Resume
              </p>
              <div className="space-y-2.5">
                {github ? (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                  >
                    <div className="min-w-0 flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0B0B0E]">
                        <BrandIcon name="GitHub" size={18} />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                          GitHub · {github.handle}
                        </p>
                        <p className="text-xs sm:text-sm text-[#A1A1AA]">
                          Repositories, distributed systems source code, and applied AI experiments.
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                {linkedin ? (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                  >
                    <div className="min-w-0 flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0B0B0E]">
                        <BrandIcon name="LinkedIn" size={18} />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                          LinkedIn · {linkedin.handle}
                        </p>
                        <p className="text-xs sm:text-sm text-[#A1A1AA]">
                          Professional experience, University of Chicago M.S., and cloud credentials.
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                <a
                  href={`mailto:${profileData.email}`}
                  className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                >
                  <div className="min-w-0 flex items-start gap-3">
                    <Mail className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                        Email · {profileData.email}
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA]">
                        Direct contact for engineering roles, interviews, and collaboration.
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  to="/resume"
                  className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                >
                  <div className="min-w-0 flex items-start gap-3">
                    <FileText
                      className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                        Resume
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA]">
                        Structured public engineering resume with print-to-PDF layout.
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Featured Projects */}
          <Reveal delay={0.08}>
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B5CF6] px-1">
                Featured Projects
              </p>
              <div className="space-y-2.5">
                {projectsData.map((project) => (
                  <Link
                    key={project.slug}
                    to={project.route}
                    className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                  >
                    <div className="min-w-0 flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0B0B0E] mt-0.5">
                        <BrandIcon
                          name={project.slug === 'relaymark' ? 'Model Context Protocol' : 'FastAPI'}
                          size={18}
                        />
                      </span>
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                          {project.title}
                        </p>
                        <p className="text-xs sm:text-sm text-[#A1A1AA]">{project.subtitle}</p>
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {project.stack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A1A1AA]"
                            >
                              <BrandIcon name={tech} size={12} />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                ))}

                <Link
                  to="/projects"
                  className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                      All Projects &amp; Experiments
                    </p>
                    <p className="text-xs sm:text-sm text-[#A1A1AA]">
                      Full curated work portfolio including Claude-API, AI-Banking-App, and CKAD
                      labs.
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Writing & Credentials */}
          <Reveal delay={0.12}>
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B5CF6] px-1">
                Writing &amp; Credentials
              </p>
              <div className="space-y-2.5">
                <Link
                  to="/blog"
                  className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                >
                  <div className="min-w-0 flex items-start gap-3">
                    <BookOpen
                      className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                        Engineering Blog
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA]">
                        Deep-dive engineering notes on hybrid RAG, multi-tenant MCP, and bounded
                        agents.
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/certifications"
                  className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:border-white/[0.18] transition-colors"
                >
                  <div className="min-w-0 flex items-center gap-3.5">
                    <CredentialBadge credentialIdOrName="aws-sa-pro" size="sm" />
                    <div className="space-y-0.5">
                      <p className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                        Certifications &amp; Learning
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA]">
                        4 AWS certifications, Anthropic Academy tracks, KodeKloud labs, and active
                        roadmap.
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

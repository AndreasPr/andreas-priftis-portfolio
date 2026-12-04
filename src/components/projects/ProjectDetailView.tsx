import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ProjectCaseStudy } from '@/src/data/types';
import { profileData } from '@/src/data/profile';
import { blogPosts } from '@/src/lib/mdx';
import { Container } from '@/src/components/ui/Container';
import { AssetFrame } from '@/src/components/ui/AssetFrame';
import { ProjectInteractivePreview } from '@/src/components/projects/ProjectInteractivePreview';
import { ArchitectureDiagram } from '@/src/components/projects/ArchitectureDiagram';
import { TravelAgentBenchmarkChart } from '@/src/components/projects/EngineeringCharts';
import { Reveal } from '@/src/components/animations/Reveal';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';

interface ProjectDetailViewProps {
  project: ProjectCaseStudy;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const relatedPosts = blogPosts.filter((p) => p.relatedProjectSlug === project.slug);
  const devScreenshotAsset =
    project.slug === 'relaymark'
      ? profileData.assets.relaymarkScreenshot
      : profileData.assets.travelAgentScreenshot;

  return (
    <>
      <section className="py-10 sm:py-16">
        <Container>
          <Reveal>
            <div className="space-y-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Projects</span>
              </Link>

              <div className="max-w-3xl space-y-4">
                <p className="font-mono text-xs text-[#8B5CF6]">
                  {project.category} · {project.timeframe}
                </p>
                <h1
                  className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {project.title}
                </h1>
                <p className="text-lg text-[#D4D4D8] leading-relaxed">{project.subtitle}</p>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F5F5F7] px-5 text-sm font-medium text-[#08080A] hover:bg-white transition-colors"
                >
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="font-mono text-xs text-[#A1A1AA]">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Verified metrics strip */}
          <Reveal delay={0.05}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.verifiedMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 space-y-1.5"
                >
                  <p className="font-mono text-xs text-[#A1A1AA]">{metric.label}</p>
                  <p className="text-lg font-semibold text-[#F5F5F7] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">{metric.context}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Interactive product preview */}
          <Reveal delay={0.08}>
            <div className="mt-10 space-y-4">
              <ProjectInteractivePreview slug={project.slug} />
              {/* Dev-only placeholder notice — completely hidden in production builds */}
              <AssetFrame asset={devScreenshotAsset} showDevPlaceholder />
            </div>
          </Reveal>

          {/* Highlights & engineering decisions */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal delay={0.06} className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-5 h-full">
                <h2 className="text-xl font-semibold text-[#F5F5F7]">
                  Implemented Capabilities
                </h2>
                <ul className="space-y-3.5">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm text-[#D4D4D8] leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8 space-y-5 h-full">
                <h2 className="text-xl font-semibold text-[#F5F5F7]">
                  Architectural Decisions
                </h2>
                <div className="divide-y divide-white/[0.07]">
                  {project.engineeringDecisions.map((decision) => (
                    <div key={decision.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                      <h3 className="text-sm font-semibold text-[#F5F5F7]">
                        {decision.title}
                      </h3>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {decision.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive Architecture Diagram */}
          <Reveal delay={0.08}>
            <div className="mt-10">
              <ArchitectureDiagram
                title={`${project.title} Component Topology`}
                summary={project.architectureSummary}
                nodes={project.architectureNodes}
                edges={project.architectureEdges}
              />
            </div>
          </Reveal>

          {/* Benchmark chart specifically for AI Travel Agent */}
          {project.slug === 'ai-travel-agent' ? (
            <Reveal delay={0.08}>
              <div className="mt-10">
                <TravelAgentBenchmarkChart />
              </div>
            </Reveal>
          ) : null}

          {/* Related Technical Writing */}
          {relatedPosts.length > 0 ? (
            <Reveal delay={0.08}>
              <div className="mt-14 pt-10 border-t border-white/[0.08] space-y-5">
                <h2 className="text-xl font-semibold text-[#F5F5F7]">
                  Related Engineering Notes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {relatedPosts.map((post) => (
                    <Link
                      key={post.slug}
                      to={`/blog/${post.slug}`}
                      className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 hover:border-white/[0.16] transition-colors flex items-center justify-between gap-4 group"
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
            </Reveal>
          ) : null}
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}

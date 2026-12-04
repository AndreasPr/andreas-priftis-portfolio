import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import type { ProjectCaseStudy } from '@/src/data/types';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { ProjectInteractivePreview } from './ProjectInteractivePreview';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
}

const showcaseLeadCopy: Record<ProjectCaseStudy['slug'], string> = {
  relaymark:
    'An API-first link management platform with distributed analytics and AI-assisted abuse detection.',
  'ai-travel-agent':
    'A budget-aware conversational travel planner with grounded retrieval, tool execution, and systematic evaluation.',
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <SpotlightCard className="rounded-3xl p-6 sm:p-8 lg:p-10 transition-colors duration-200 hover:border-white/[0.16]">
      <article className="space-y-8">
        {/* Header + concise overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-3">
            <p className="font-mono text-xs text-[#8B5CF6] tabular-nums">
              {numberLabel} — {project.title}
            </p>
            <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-tight text-[#F5F5F7] leading-tight">
              {showcaseLeadCopy[project.slug] ?? project.subtitle}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D4D4D8]"
                >
                  <BrandIcon name={tech} size={14} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <ul className="space-y-2">
              {project.highlights.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#D4D4D8] leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={project.route}
                className="group/btn inline-flex h-10 items-center gap-2 rounded-full bg-[#F5F5F7] px-5 text-xs sm:text-sm font-medium text-[#08080A] hover:bg-white active:scale-[0.98] transition-all duration-150"
              >
                <span>View Case Study</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5" />
              </Link>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/ext inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.12] bg-[#18181D] px-5 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] active:scale-[0.98] transition-all duration-150"
              >
                <BrandIcon name="GitHub" size={15} />
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 group-hover/ext:text-[#F5F5F7]" />
              </a>

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/demo inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.12] bg-transparent px-5 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] active:scale-[0.98] transition-all duration-150"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6] transition-transform duration-150 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* Generous preview frame with subtle hover zoom */}
        <div className="group/preview overflow-hidden rounded-2xl">
          <div className="transition-transform duration-300 ease-out group-hover/preview:scale-[1.012]">
            <ProjectInteractivePreview slug={project.slug} />
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}

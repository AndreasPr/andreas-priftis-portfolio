import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projectsData } from '@/src/data/projects';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { ProjectCard } from '@/src/components/projects/ProjectCard';
import { Reveal } from '@/src/components/animations/Reveal';

export function SelectedWorkSection() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Selected Work"
            title="Products engineered"
            italicWord="end-to-end"
            description="Two flagship systems spanning API-first distributed link management with MCP integration and grounded conversational travel planning."
            action={
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] hover:text-[#8B5CF6] transition-colors"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 space-y-10">
          {projectsData.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

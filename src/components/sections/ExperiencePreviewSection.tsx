import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { experienceData } from '@/src/data/experience';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { Reveal } from '@/src/components/animations/Reveal';

export function ExperiencePreviewSection() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Experience Preview"
            title="Engineering &amp;"
            italicWord="leadership"
            description="A concise timeline spanning independent product development, volunteer team leadership, iGEM Athens, and enterprise software engineering."
            action={
              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] hover:text-[#8B5CF6] transition-colors"
              >
                <span>Full Experience Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 divide-y divide-white/[0.08] rounded-3xl border border-white/[0.08] bg-[#111114] px-6 sm:px-8">
          {experienceData
            .filter((item) => item.id !== 'aiesec-b2c-volunteer')
            .map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.03}>
                <div className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
                  <div className="lg:col-span-3 pt-0.5">
                    <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <div className="lg:col-span-4 flex items-start gap-3">
                    <OrganizationLogo
                      name={item.organization}
                      variant="inline"
                      className="mt-0.5"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-base font-semibold text-[#F5F5F7]">{item.role}</h3>
                      <p className="text-xs text-[#D4D4D8]">
                        {item.organization} · {item.location}
                      </p>
                      {item.timelineNote ? (
                        <p className="text-[11px] font-mono text-[#A1A1AA] pt-0.5">
                          {item.timelineNote}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {item.bullets[0]}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
        </div>

        <div className="mt-4 flex justify-end">
          <Link
            to="/experience?category=leadership"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
          >
            <span>Includes AIESEC B2C, EMBS &amp; iGEM volunteering on the full timeline</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#8B5CF6]" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

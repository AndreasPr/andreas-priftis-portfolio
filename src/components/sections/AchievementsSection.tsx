import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { Reveal } from '@/src/components/animations/Reveal';

interface AchievementMetric {
  value: string;
  headline: string;
  context: string;
  organization?: string;
  tech?: string;
}

const engineeringAchievements: AchievementMetric[] = [
  {
    value: '6',
    headline: 'Engineers led in a volunteer engineering project.',
    context:
      'EMBS Student Healthcare Engineering Project — defined the stack, code review standards, GitHub workflows, and Jira tracking for an AI-enabled patient management prototype.',
    organization: 'EMBS Student Healthcare Engineering Project',
  },
  {
    value: '30%',
    headline: 'Reduction in ERP–CRM processing time.',
    context:
      'Cognity S.A. — achieved through optimized SOQL queries and scheduled batch jobs across enterprise Salesforce CRM workflows.',
    organization: 'Cognity S.A.',
  },
  {
    value: '60+',
    headline: 'Customer-service agents supported by automation.',
    context:
      'Cognity S.A. — built automated Apex case routing while coordinating eight consultants across Agile sprints.',
    organization: 'Salesforce',
  },
  {
    value: '84%',
    headline: 'Recall@5 in a documented 29-query retrieval benchmark.',
    context:
      'AI Travel Agent — hybrid retrieval with reranking outperformed 7 other evaluated modes while tracking agent checks, citation support, and latency.',
    tech: 'PostgreSQL',
  },
];

export function AchievementsSection() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Engineering Achievements"
            title="Measured outcomes with"
            italicWord="clear context"
            description="Verified metrics across leadership, enterprise software optimization, and retrieval evaluation."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08]">
          {engineeringAchievements.map((item, idx) => (
            <Reveal key={item.headline} delay={idx * 0.04} className="h-full">
              <div className="h-full bg-[#0C0C0F] p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] tabular-nums">
                      {item.value}
                    </p>
                    {item.organization ? (
                      <OrganizationLogo name={item.organization} variant="compact" />
                    ) : item.tech ? (
                      <BrandIcon name={item.tech} size={16} />
                    ) : null}
                  </div>
                  <h3 className="text-sm font-semibold text-[#F5F5F7] leading-snug">
                    {item.headline}
                  </h3>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed border-t border-white/[0.07] pt-4">
                  {item.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

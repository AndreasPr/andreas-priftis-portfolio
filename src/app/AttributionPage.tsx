import { attributionData } from '@/src/data/navigation';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Reveal } from '@/src/components/animations/Reveal';

export function AttributionPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container size="narrow">
        <Reveal>
          <SectionHeading
            as="h1"
            kicker="Attribution"
            title="Design, typography &"
            italicWord="credits"
            description="Open-source software, typefaces, and architectural identity behind Andreas Priftis's portfolio."
          />
        </Reveal>

        <div className="mt-10 divide-y divide-white/[0.08] rounded-3xl border border-white/[0.08] bg-[#111114] px-6 sm:px-8">
          {attributionData.map((entry) => (
            <div key={entry.name} className="py-6 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs text-[#8B5CF6]">{entry.category}</span>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  {entry.licenseOrSource}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-[#F5F5F7]">
                {entry.name}
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">{entry.purpose}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

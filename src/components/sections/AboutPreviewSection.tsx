import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { educationData } from '@/src/data/education';
import { Container } from '@/src/components/ui/Container';
import { AssetFrame } from '@/src/components/ui/AssetFrame';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { Reveal } from '@/src/components/animations/Reveal';

export function AboutPreviewSection() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait card with subtle zoom microinteraction */}
          <Reveal delay={0.04} className="lg:col-span-5">
            <SpotlightCard className="rounded-3xl p-4 sm:p-5">
              <div className="group/portrait aspect-[4/4.3] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#18181D]">
                <AssetFrame
                  asset={profileData.assets.portrait}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/portrait:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    {profileData.name}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    <span>{profileData.location}</span>
                  </p>
                </div>
                <span className="font-mono text-xs text-[#8B5CF6]">M.S. CS</span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Editorial Narrative */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs text-[#8B5CF6]">About</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Curiosity drives me.{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#8B5CF6]">
                Engineering
              </span>{' '}
              defines me.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              <p>{profileData.introParagraphs[0]}</p>
              <p>{profileData.introParagraphs[1]}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {educationData
                .filter((edu) => edu.entryType === 'degree')
                .map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#111114] p-4 flex items-start gap-3.5 transition-colors hover:border-white/[0.15]"
                  >
                    <OrganizationLogo name={edu.institution} variant="card" />
                    <div className="min-w-0 space-y-1">
                      <span className="block font-mono text-[11px] text-[#8B5CF6] tabular-nums">
                        {edu.period}
                      </span>
                      <p className="text-sm font-semibold text-[#F5F5F7] leading-snug">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-[#D4D4D8] leading-snug">{edu.degree}</p>
                    </div>
                  </div>
                ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group/btn inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.12] bg-[#111114] px-5 text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] hover:bg-[#18181D] active:scale-[0.98] transition-all duration-150"
              >
                <span>Read Full Story</span>
                <ArrowRight className="h-4 w-4 text-[#8B5CF6] transition-transform duration-150 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

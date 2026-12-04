import { HeroSection } from '@/src/components/sections/HeroSection';
import { AboutPreviewSection } from '@/src/components/sections/AboutPreviewSection';
import { WhatIDoSection } from '@/src/components/sections/WhatIDoSection';
import { TechStackSection } from '@/src/components/sections/TechStackSection';
import { SelectedWorkSection } from '@/src/components/sections/SelectedWorkSection';
import { AchievementsSection } from '@/src/components/sections/AchievementsSection';
import { ExperiencePreviewSection } from '@/src/components/sections/ExperiencePreviewSection';
import { WritingPreviewSection } from '@/src/components/sections/WritingPreviewSection';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreviewSection />
      <WhatIDoSection />
      <TechStackSection />
      <SelectedWorkSection />
      <AchievementsSection />
      <ExperiencePreviewSection />
      <WritingPreviewSection />
      <ContactCtaSection />
    </>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { AmbientGlow } from '@/src/components/animations/AmbientGlow';
import { Reveal } from '@/src/components/animations/Reveal';

export function ContactCtaSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 border-t border-white/[0.06]">
      <AmbientGlow variant="section" />
      <Container className="relative z-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <p className="font-mono text-xs text-[#8B5CF6]">Connect</p>
            <h2
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Great products start with great{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#8B5CF6]">
                conversations.
              </span>
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              I&apos;m open to opportunities where I can contribute to ambitious engineering teams,
              build meaningful products, and solve challenging technical problems.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F5F5F7] px-6 text-sm font-medium text-[#08080A] hover:bg-white transition-colors shadow-[0_0_32px_-8px_rgba(139,92,246,0.5)]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-[#111114] px-6 text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] hover:bg-[#18181D] transition-colors"
              >
                <FileText className="h-4 w-4 text-[#A1A1AA]" />
                <span>View My Resume</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

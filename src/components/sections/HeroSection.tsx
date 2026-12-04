import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Check, Copy, FileText } from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { useMotionCapabilities } from '@/src/lib/motion';
import { Container } from '@/src/components/ui/Container';
import { AssetFrame } from '@/src/components/ui/AssetFrame';
import { OrganizationLogo } from '@/src/components/ui/OrganizationLogo';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { StarfieldCanvas } from '@/src/components/animations/StarfieldCanvas';

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion, allowDecorativeMotion } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const horizonY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const entranceProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden bg-[#08080A] pb-32 pt-12 sm:pb-40 sm:pt-16"
    >
      {/* Subtle star-like particles */}
      <StarfieldCanvas />

      {/* Soft purple ambient radial glow with subtle restrained drift */}
      <motion.div
        aria-hidden="true"
        animate={
          allowDecorativeMotion
            ? { scale: [1, 1.045, 1], opacity: [0.88, 1, 0.88] }
            : undefined
        }
        transition={
          allowDecorativeMotion
            ? { duration: 12, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 50% 18%, rgba(139, 92, 246, 0.16) 0%, rgba(99, 102, 241, 0.06) 45%, transparent 78%)',
        }}
      />

      {/* Luminous curved horizon with subtle decorative scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={allowDecorativeMotion ? { y: horizonY } : undefined}
        className="pointer-events-none absolute inset-x-0 -bottom-24 h-64 sm:h-72 overflow-hidden"
      >
        <div
          className="mx-auto h-[420px] w-[150%] -translate-x-[16.66%] rounded-[100%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.24) 0%, rgba(99, 102, 241, 0.08) 28%, rgba(8, 8, 10, 0.98) 62%)',
            boxShadow:
              '0 -1px 0 0 rgba(216, 180, 254, 0.35), 0 -24px 80px -12px rgba(139, 92, 246, 0.35)',
          }}
        />
      </motion.div>

      {/* Smooth atmospheric fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08080A] via-[#08080A]/75 to-transparent"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center space-y-8">
          <motion.div {...entranceProps(0.02)}>
            <div className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#111114]/80 px-4 py-1.5 backdrop-blur-md">
              <span className="font-mono text-xs text-[#D4D4D8]">
                Open to engineering opportunities
              </span>
            </div>
          </motion.div>

          <motion.div {...entranceProps(0.08)}>
            <h1
              className="text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Building{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#F5F5F7]">
                intelligent
              </span>{' '}
              products.
              <br />
              Engineering systems that{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#8B5CF6]">
                scale.
              </span>
            </h1>
          </motion.div>

          <motion.div {...entranceProps(0.14)}>
            <div className="mx-auto flex max-w-2xl flex-col sm:flex-row items-center justify-center gap-4 pt-1">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/[0.18] bg-[#111114] shadow-[0_0_24px_-6px_rgba(139,92,246,0.5)]">
                <AssetFrame
                  asset={profileData.assets.portrait}
                  priority
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                />
              </div>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed sm:text-left">
                Hey, I&apos;m <span className="text-[#F5F5F7] font-medium">Andreas Priftis</span> — a
                Full-Stack Software Engineer passionate about Applied AI, Product Engineering, and
                Distributed Systems.
              </p>
            </div>
          </motion.div>

          <motion.div {...entranceProps(0.2)}>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to="/projects"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#F5F5F7] px-6 text-sm font-medium text-[#08080A] hover:bg-white hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 shadow-[0_0_32px_-8px_rgba(139,92,246,0.55)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/resume"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-[#111114]/85 px-6 text-sm font-medium text-[#F5F5F7] hover:border-white/[0.24] hover:bg-[#18181D] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150"
              >
                <FileText className="h-4 w-4 text-[#A1A1AA]" />
                <span>View Resume</span>
              </Link>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs sm:text-sm font-mono text-[#A1A1AA] hover:text-[#F5F5F7] active:scale-[0.98] transition-all duration-150 cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2 text-[#F5F5F7]"
                    >
                      <Check className="h-4 w-4 text-[#8B5CF6]" />
                      <span>Copied {profileData.email}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      <span>{profileData.email}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </motion.div>

          {/* 30-Second Recruiter Snapshot */}
          <motion.div {...entranceProps(0.26)}>
            <div className="mt-6 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6]">
                  Specialization
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#F5F5F7]">
                  Full-Stack &amp; Applied AI
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  Product engineering, RAG systems, distributed backends
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6]">
                  Education
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:text-[#A78BFA] transition-colors"
                >
                  <OrganizationLogo name="University of Chicago" variant="compact" />
                  <span>M.S. CS, University of Chicago</span>
                </Link>
                <p className="text-xs text-[#A1A1AA]">
                  B.S. CS (Best Graduate 2019), Univ. of Piraeus
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6]">
                  Credentials &amp; Honors
                </p>
                <Link
                  to="/certifications"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F5F7] hover:text-[#A78BFA] transition-colors"
                >
                  <BrandIcon name="AWS" size={16} />
                  <span>4 AWS Certifications (Pro &amp; Assoc)</span>
                </Link>
                <p className="text-xs text-[#A1A1AA]">
                  iGEM Athens Gold Medal · Hybrid RAG 0.84 Recall@5
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6]">
                  Flagship Projects
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium">
                  <Link
                    to="/projects/relaymark"
                    className="text-[#F5F5F7] hover:text-[#A78BFA] transition-colors"
                  >
                    Relaymark
                  </Link>
                  <span className="text-[#71717A]" aria-hidden="true">
                    ·
                  </span>
                  <Link
                    to="/projects/ai-travel-agent"
                    className="text-[#F5F5F7] hover:text-[#A78BFA] transition-colors"
                  >
                    AI Travel Agent
                  </Link>
                </div>
                <p className="text-xs text-[#A1A1AA]">
                  Multi-tenant MCP platform &amp; grounded travel planner
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

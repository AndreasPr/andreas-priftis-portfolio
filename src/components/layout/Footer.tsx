import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Command, Copy } from 'lucide-react';
import { footerNavigation } from '@/src/data/navigation';
import { profileData } from '@/src/data/profile';
import { socialLinksData } from '@/src/data/social';
import { Container } from '@/src/components/ui/Container';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { MonogramAP } from './MonogramAP';

interface FooterProps {
  onOpenCommandPalette?: () => void;
}

export function Footer({ onOpenCommandPalette }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const github = socialLinksData.find((s) => s.id === 'github');
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#08080A] pt-16 pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-base font-semibold text-[#F5F5F7] hover:opacity-90 transition-opacity"
            >
              <MonogramAP size={30} />
              <span>{profileData.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {profileData.title}. Based in {profileData.location}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 text-xs font-mono text-[#F5F5F7] hover:border-white/[0.2] active:scale-[0.98] transition-all duration-150 cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={prefersReduced ? false : { opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -2 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>Email copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={prefersReduced ? false : { opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -2 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" />
                      <span>{profileData.email}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              {onOpenCommandPalette ? (
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-transparent px-3 text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-white/[0.18] active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5" />
                  <span>K Quick Nav</span>
                </button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono text-xs text-[#A1A1AA] mb-4">Portfolio</h3>
              <ul className="space-y-2.5 text-sm">
                {footerNavigation.general.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#D4D4D8] hover:text-[#F5F5F7] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-[#A1A1AA] mb-4">Work &amp; Writing</h3>
              <ul className="space-y-2.5 text-sm">
                {footerNavigation.workAndWriting.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#D4D4D8] hover:text-[#F5F5F7] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-[#A1A1AA] mb-4">Connect</h3>
              <ul className="space-y-2.5 text-sm">
                {footerNavigation.connect.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#D4D4D8] hover:text-[#F5F5F7] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {github ? (
                  <li>
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[#D4D4D8] hover:text-[#F5F5F7] transition-colors"
                    >
                      <BrandIcon name="GitHub" size={14} />
                      <span>{github.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" />
                    </a>
                  </li>
                ) : null}
                {linkedin ? (
                  <li>
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[#D4D4D8] hover:text-[#F5F5F7] transition-colors"
                    >
                      <BrandIcon name="LinkedIn" size={14} />
                      <span>{linkedin.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F7]" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#A1A1AA]">
            {profileData.availability}
          </p>
        </div>
      </Container>
    </footer>
  );
}

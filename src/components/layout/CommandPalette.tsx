import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Copy, Search, X } from 'lucide-react';
import { blogPosts } from '@/src/lib/mdx';
import { projectsData } from '@/src/data/projects';
import { additionalProjectsData } from '@/src/data/labsAndExplorations';
import { profileData } from '@/src/data/profile';
import { socialLinksData } from '@/src/data/social';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { cn } from '@/src/lib/utils';

type CommandActionType =
  | { kind: 'route'; to: string }
  | { kind: 'external'; href: string }
  | { kind: 'copy-email' };

interface CommandItem {
  id: string;
  label: string;
  subtitle: string;
  group: 'Pages' | 'Projects' | 'Profiles' | 'Actions' | 'Articles';
  action: CommandActionType;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const githubHref =
    socialLinksData.find((s) => s.id === 'github')?.href ?? 'https://github.com/AndreasPr';
  const linkedinHref =
    socialLinksData.find((s) => s.id === 'linkedin')?.href ??
    'https://www.linkedin.com/in/andreas-priftis/';

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: 'action-copy-email',
        label: copiedEmail ? 'Copied email address' : 'Copy email address',
        subtitle: profileData.email,
        group: 'Actions',
        action: { kind: 'copy-email' },
      },
      {
        id: 'page-home',
        label: 'Home',
        subtitle: 'Overview, selected work, and achievements',
        group: 'Pages',
        action: { kind: 'route', to: '/' },
      },
      {
        id: 'page-about',
        label: 'About',
        subtitle: 'Education, background, and technical expertise',
        group: 'Pages',
        action: { kind: 'route', to: '/about' },
      },
      {
        id: 'page-projects',
        label: 'Projects',
        subtitle: 'All software engineering case studies',
        group: 'Pages',
        action: { kind: 'route', to: '/projects' },
      },
      ...projectsData.map((project) => ({
        id: `project-${project.slug}`,
        label: project.title,
        subtitle: project.subtitle,
        group: 'Projects' as const,
        action: { kind: 'route', to: project.route } as const,
      })),
      ...additionalProjectsData.map((proj) => ({
        id: `additional-${proj.id}`,
        label: proj.title,
        subtitle: `${proj.provenanceLabel} (${proj.period})`,
        group: 'Projects' as const,
        action: { kind: 'route', to: `/projects#${proj.id}` } as const,
      })),
      {
        id: 'page-experience',
        label: 'Experience',
        subtitle: 'Career timeline and quantified impact',
        group: 'Pages',
        action: { kind: 'route', to: '/experience' },
      },
      {
        id: 'page-education',
        label: 'Education & Coursework',
        subtitle: 'University of Chicago M.S., University of Piraeus B.S., Booth Polsky Center',
        group: 'Pages',
        action: { kind: 'route', to: '/experience#education' },
      },
      {
        id: 'page-volunteering',
        label: 'Volunteering (AIESEC, EMBS, iGEM)',
        subtitle: 'Student exchange, healthcare AI prototype lead, and iGEM Dry Lab',
        group: 'Pages',
        action: { kind: 'route', to: '/experience?category=leadership' },
      },
      {
        id: 'page-honors',
        label: 'Honors & Awards',
        subtitle: 'Best Graduate Student 2019 (Jun 2021) & iGEM Gold Medal (Nov 2023)',
        group: 'Pages',
        action: { kind: 'route', to: '/about#honors' },
      },
      {
        id: 'page-certifications',
        label: 'Certifications & Learning',
        subtitle: '4 AWS Exams, 29 imported courses/badges/workshops, Anthropic Academy, CKAD',
        group: 'Pages',
        action: { kind: 'route', to: '/certifications' },
      },
      {
        id: 'page-blog',
        label: 'Blog',
        subtitle: 'Technical notes and system deep dives',
        group: 'Pages',
        action: { kind: 'route', to: '/blog' },
      },
      {
        id: 'page-resume',
        label: 'Resume',
        subtitle: 'Structured CV and print-to-PDF view',
        group: 'Pages',
        action: { kind: 'route', to: '/resume' },
      },
      {
        id: 'page-contact',
        label: 'Contact',
        subtitle: 'Direct email and availability',
        group: 'Pages',
        action: { kind: 'route', to: '/contact' },
      },
      {
        id: 'profile-github',
        label: 'GitHub',
        subtitle: githubHref.replace('https://', ''),
        group: 'Profiles',
        action: { kind: 'external', href: githubHref },
      },
      {
        id: 'profile-linkedin',
        label: 'LinkedIn',
        subtitle: linkedinHref.replace('https://www.', ''),
        group: 'Profiles',
        action: { kind: 'external', href: linkedinHref },
      },
      ...blogPosts.map((post) => ({
        id: `article-${post.slug}`,
        label: post.title,
        subtitle: post.topic,
        group: 'Articles' as const,
        action: { kind: 'route', to: `/blog/${post.slug}` } as const,
      })),
    ],
    [copiedEmail, githubHref, linkedinHref]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else {
      setQuery('');
      setCopiedEmail(false);
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        previousFocusRef.current?.focus();
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const executeItem = async (item: CommandItem) => {
    if (item.action.kind === 'route') {
      onClose();
      navigate(item.action.to);
      return;
    }

    if (item.action.kind === 'external') {
      const link = document.createElement('a');
      link.href = item.action.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      onClose();
      return;
    }

    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => {
        setCopiedEmail(false);
        onClose();
      }, 900);
    } catch {
      onClose();
    }
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (activeIndex + 1) % filtered.length;
      setActiveIndex(next);
      optionRefs.current[next]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (activeIndex - 1 + filtered.length) % filtered.length;
      setActiveIndex(prev);
      optionRefs.current[prev]?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const selected = filtered[activeIndex];
      if (selected) {
        void executeItem(selected);
      }
    }
  };

  const activeOptionId = filtered[activeIndex]?.id;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm px-4 pt-20 sm:pt-28"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111114] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-label="Search portfolio pages, projects, and actions"
                aria-expanded="true"
                aria-controls="command-palette-list"
                aria-activedescendant={activeOptionId}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a page, project, profile, or action..."
                className="w-full bg-transparent text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              id="command-palette-list"
              role="listbox"
              aria-label="Navigation commands"
              className="max-h-80 overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#A1A1AA]">
                  No matching destinations or actions.
                </p>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        id={item.id}
                        ref={(el) => {
                          optionRefs.current[idx] = el;
                        }}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => void executeItem(item)}
                        className={cn(
                          'flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer',
                          isSelected ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                        )}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {item.group === 'Profiles' ? (
                            <BrandIcon name={item.label} size={16} />
                          ) : null}
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F5F5F7] truncate">
                              {item.label}
                            </p>
                            <p className="text-xs text-[#A1A1AA] truncate">
                              {item.group} · {item.subtitle}
                            </p>
                          </div>
                        </div>

                        {item.action.kind === 'copy-email' ? (
                          copiedEmail ? (
                            <Check className="h-4 w-4 text-[#8B5CF6] shrink-0" />
                          ) : (
                            <Copy className="h-4 w-4 text-[#A1A1AA] shrink-0" />
                          )
                        ) : item.action.kind === 'external' ? (
                          <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] shrink-0" />
                        ) : (
                          <ArrowRight
                            className={cn(
                              'h-4 w-4 shrink-0 transition-colors',
                              isSelected ? 'text-[#8B5CF6]' : 'text-[#A1A1AA]'
                            )}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 font-mono text-[11px] text-[#A1A1AA]">
              <span>↑↓ Navigate · Enter Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

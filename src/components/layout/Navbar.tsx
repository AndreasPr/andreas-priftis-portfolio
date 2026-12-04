import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Command, Menu, X } from 'lucide-react';
import { moreNavLinks, topNavLinks } from '@/src/data/navigation';
import { profileData } from '@/src/data/profile';
import { cn } from '@/src/lib/utils';
import { MonogramAP } from './MonogramAP';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { pathname, search, hash } = useLocation();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const moreContainerRef = useRef<HTMLDivElement | null>(null);
  const moreTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const moreItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        moreContainerRef.current &&
        !moreContainerRef.current.contains(event.target as Node)
      ) {
        setMoreOpen(false);
      }
    };

    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (moreOpen) {
          setMoreOpen(false);
          moreTriggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileTriggerRef.current?.focus();
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [moreOpen, mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    const [basePath] = to.split(/[?#]/);
    if (to.includes('#')) {
      const targetHash = `#${to.split('#')[1]}`;
      return pathname === basePath && hash === targetHash;
    }
    if (to.includes('?')) {
      const targetQuery = `?${to.split('?')[1]}`;
      return pathname === basePath && search === targetQuery;
    }
    if (basePath === '/experience') {
      return pathname === '/experience' && !search && hash !== '#education';
    }
    return pathname === basePath || pathname.startsWith(`${basePath}/`);
  };

  const isMoreActive = moreNavLinks.some(
    (item) => !item.to.startsWith('/about') && isActive(item.to)
  );

  const handleMoreTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setMoreOpen(true);
      requestAnimationFrame(() => {
        moreItemRefs.current[0]?.focus();
      });
    }
  };

  const handleMoreItemKeyDown = (
    event: ReactKeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % moreNavLinks.length;
      moreItemRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + moreNavLinks.length) % moreNavLinks.length;
      moreItemRefs.current[prev]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setMoreOpen(false);
      moreTriggerRef.current?.focus();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4 pointer-events-auto">
        {/* Upper-left: Original AP monogram */}
        <Link
          to="/"
          aria-label={`${profileData.name} — Home`}
          className="inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-xl transition-transform duration-150 hover:scale-[1.04] active:scale-[0.98] shrink-0"
        >
          <MonogramAP size={34} />
        </Link>

        {/* Centered floating pill navigation */}
        <LayoutGroup id="primary-nav-pill">
          <nav
            aria-label="Primary navigation"
            className={cn(
              'hidden md:flex items-center gap-1 rounded-full px-2 transition-all duration-200 ease-out',
              scrolled
                ? 'py-1 bg-[#111114]/85 backdrop-blur-xl border border-white/[0.12] shadow-[0_18px_45px_-16px_rgba(0,0,0,0.9)]'
                : 'py-1.5 bg-[#111114]/65 backdrop-blur-md border border-white/[0.08]'
            )}
          >
            {topNavLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                    active ? 'text-[#F5F5F7]' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.08]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}

            {/* More dropdown */}
            <div ref={moreContainerRef} className="relative">
              <button
                ref={moreTriggerRef}
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                onKeyDown={handleMoreTriggerKeyDown}
                className={cn(
                  'relative inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
                  isMoreActive || moreOpen
                    ? 'text-[#F5F5F7]'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                )}
              >
                {isMoreActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.08]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">More</span>
                <ChevronDown
                  className={cn(
                    'relative z-10 h-3.5 w-3.5 transition-transform duration-150',
                    moreOpen ? 'rotate-180' : ''
                  )}
                />
              </button>

              <AnimatePresence>
                {moreOpen ? (
                  <motion.div
                    role="menu"
                    aria-label="More pages"
                    initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 mt-3 w-48 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111114]/95 backdrop-blur-xl p-1.5 shadow-2xl"
                  >
                    {moreNavLinks.map((item, index) => {
                      const active = isActive(item.to);
                      return (
                        <Link
                          key={item.to}
                          ref={(el) => {
                            moreItemRefs.current[index] = el;
                          }}
                          role="menuitem"
                          to={item.to}
                          onKeyDown={(e) => handleMoreItemKeyDown(e, index)}
                          className={cn(
                            'flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors',
                            active
                              ? 'bg-white/[0.09] text-[#F5F5F7] font-medium'
                              : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F5F5F7]'
                          )}
                        >
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link
              to="/contact"
              className={cn(
                'ml-1 inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98]',
                isActive('/contact')
                  ? 'bg-white text-[#08080A] shadow-[0_0_20px_-4px_rgba(139,92,246,0.6)]'
                  : 'bg-[#F5F5F7] text-[#08080A] hover:bg-white'
              )}
            >
              Get in Touch
            </Link>
          </nav>
        </LayoutGroup>

        {/* Upper-right: Command menu trigger & Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command menu (Cmd+K or Ctrl+K)"
            className="inline-flex h-11 w-11 sm:w-auto sm:px-3.5 md:h-9 items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-[#111114]/80 backdrop-blur-md text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-white/[0.22] active:scale-[0.97] transition-all duration-150 cursor-pointer"
          >
            <Command className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-[#111114]/80 backdrop-blur-md text-[#F5F5F7] hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2.5 max-w-7xl max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#111114]/95 backdrop-blur-xl p-4 md:hidden shadow-2xl pointer-events-auto"
          >
            <div className="grid grid-cols-1 gap-1">
              {topNavLinks.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      'flex h-11 items-center rounded-xl px-3.5 text-sm transition-colors',
                      active
                        ? 'bg-white/[0.08] text-[#F5F5F7] font-medium'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.04]'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="my-2 border-t border-white/[0.08] pt-2">
                <p className="px-3.5 pb-1 font-mono text-[11px] text-[#A1A1AA]">More</p>
                <div className="grid grid-cols-2 gap-1">
                  {moreNavLinks.map((item) => {
                    const active = isActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={cn(
                          'flex h-11 items-center rounded-xl px-3.5 text-sm transition-colors',
                          active
                            ? 'bg-white/[0.08] text-[#F5F5F7] font-medium'
                            : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.04]'
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <Link
                to="/contact"
                className="mt-1 flex h-11 items-center justify-center rounded-xl bg-[#F5F5F7] text-sm font-medium text-[#08080A]"
              >
                Get in Touch
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

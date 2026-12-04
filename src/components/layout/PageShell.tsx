import { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageMetadata } from '@/src/lib/seo';
import { RouteTransition } from '@/src/components/animations/RouteTransition';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const CommandPalette = lazy(() =>
  import('./CommandPalette').then((mod) => ({ default: mod.CommandPalette }))
);

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const { pathname } = useLocation();

  usePageMetadata(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    if (paletteOpen && !paletteMounted) {
      setPaletteMounted(true);
    }
  }, [paletteOpen, paletteMounted]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPalette = () => {
    setPaletteMounted(true);
    setPaletteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#08080A] text-[#F5F5F7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:h-10 focus:items-center focus:rounded-lg focus:bg-[#F5F5F7] focus:px-4 focus:text-sm focus:font-medium focus:text-[#08080A] focus:shadow-xl"
      >
        Skip to main content
      </a>
      <Navbar onOpenCommandPalette={openPalette} />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-20 sm:pt-24 focus:outline-none">
        <RouteTransition routeKey={pathname}>{children}</RouteTransition>
      </main>
      <Footer onOpenCommandPalette={openPalette} />
      {paletteMounted ? (
        <Suspense fallback={null}>
          <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        </Suspense>
      ) : null}
    </div>
  );
}

import { Suspense, lazy } from 'react';
import { Analytics } from "@vercel/analytics/react";
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { PageShell } from '@/src/components/layout/PageShell';
import { Container } from '@/src/components/ui/Container';
import { HomePage } from '@/src/app/HomePage';

const AboutPage = lazy(() =>
  import('@/src/app/AboutPage').then((mod) => ({ default: mod.AboutPage }))
);
const ProjectsPage = lazy(() =>
  import('@/src/app/ProjectsPage').then((mod) => ({ default: mod.ProjectsPage }))
);
const RelaymarkPage = lazy(() =>
  import('@/src/app/RelaymarkPage').then((mod) => ({ default: mod.RelaymarkPage }))
);
const AiTravelAgentPage = lazy(() =>
  import('@/src/app/AiTravelAgentPage').then((mod) => ({ default: mod.AiTravelAgentPage }))
);
const ExperiencePage = lazy(() =>
  import('@/src/app/ExperiencePage').then((mod) => ({ default: mod.ExperiencePage }))
);
const CertificationsPage = lazy(() =>
  import('@/src/app/CertificationsPage').then((mod) => ({ default: mod.CertificationsPage }))
);
const BlogPage = lazy(() =>
  import('@/src/app/BlogPage').then((mod) => ({ default: mod.BlogPage }))
);
const BlogPostPage = lazy(() =>
  import('@/src/app/BlogPostPage').then((mod) => ({ default: mod.BlogPostPage }))
);
const ResumePage = lazy(() =>
  import('@/src/app/ResumePage').then((mod) => ({ default: mod.ResumePage }))
);
const ContactPage = lazy(() =>
  import('@/src/app/ContactPage').then((mod) => ({ default: mod.ContactPage }))
);
const LinksPage = lazy(() =>
  import('@/src/app/LinksPage').then((mod) => ({ default: mod.LinksPage }))
);
const AttributionPage = lazy(() =>
  import('@/src/app/AttributionPage').then((mod) => ({ default: mod.AttributionPage }))
);

function RouteLoadingFallback() {
  return (
    <section aria-busy="true" aria-label="Loading page content" className="min-h-[65vh] py-16">
      <Container>
        <div className="space-y-4 max-w-2xl">
          <div className="h-3 w-28 rounded bg-white/[0.06]" />
          <div className="h-10 w-3/4 rounded-lg bg-white/[0.06]" />
          <div className="h-4 w-full rounded bg-white/[0.04]" />
        </div>
      </Container>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="py-24">
      <Container size="narrow">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-8 sm:p-10 text-center space-y-4">
          <p className="font-mono text-xs text-[#8B5CF6]">404</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
            Page not found
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            The route you requested does not exist on this portfolio.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-[#F5F5F7] px-5 text-sm font-medium text-[#08080A] hover:bg-white transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <PageShell>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/relaymark" element={<RelaymarkPage />} />
            <Route path="/projects/ai-travel-agent" element={<AiTravelAgentPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/links" element={<LinksPage />} />
            <Route path="/attribution" element={<AttributionPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </PageShell>
    </BrowserRouter>
  );
}

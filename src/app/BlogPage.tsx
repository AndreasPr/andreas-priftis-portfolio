import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '@/src/lib/mdx';
import { cn, formatDate } from '@/src/lib/utils';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Reveal } from '@/src/components/animations/Reveal';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';

export function BlogPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  const topics = useMemo(
    () => ['all', ...Array.from(new Set(blogPosts.map((p) => p.topic)))],
    []
  );

  const visiblePosts = useMemo(() => {
    if (selectedTopic === 'all') return blogPosts;
    return blogPosts.filter((p) => p.topic === selectedTopic);
  }, [selectedTopic]);

  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              kicker="Engineering Blog"
              title="Technical notes &"
              italicWord="architecture"
              description="MDX essays documenting retrieval benchmarking, multi-tenant MCP design, and deterministic guardrails for agentic workflows."
              action={
                <div
                  role="tablist"
                  aria-label="Filter articles by topic"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
                >
                  {topics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      role="tab"
                      aria-selected={selectedTopic === topic}
                      onClick={() => setSelectedTopic(topic)}
                      className={cn(
                        'px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0',
                        selectedTopic === topic
                          ? 'bg-[#18181D] text-[#F5F5F7] font-medium'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      )}
                    >
                      {topic === 'all' ? 'All Articles' : topic}
                    </button>
                  ))}
                </div>
              }
            />
          </Reveal>

          {blogPosts.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-white/[0.08] bg-[#111114] p-10 text-center space-y-2">
              <h2 className="text-lg font-semibold text-[#F5F5F7]">
                Engineering articles are forthcoming
              </h2>
              <p className="text-sm text-[#A1A1AA]">
                Technical write-ups on distributed systems, applied AI, and cloud architecture will
                be published here.
              </p>
            </div>
          ) : (
            <div className="mt-12 divide-y divide-white/[0.08] rounded-3xl border border-white/[0.08] bg-[#111114] px-6 sm:px-8">
              {visiblePosts.map((post) => (
                <article key={post.slug} className="py-7 sm:py-8">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <p className="font-mono text-xs text-[#A1A1AA]">
                        <span className="text-[#8B5CF6]">{post.topic}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{formatDate(post.publishedAt)}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.readingTime}</span>
                      </p>
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F7] group-hover:text-white">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {post.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] group-hover:text-[#8B5CF6] shrink-0 transition-colors">
                      <span>Read article</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>

      <ContactCtaSection />
    </>
  );
}

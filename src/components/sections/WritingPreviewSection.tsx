import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts } from '@/src/lib/mdx';
import { formatDate } from '@/src/lib/utils';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SpotlightCard } from '@/src/components/ui/SpotlightCard';
import { Reveal } from '@/src/components/animations/Reveal';

export function WritingPreviewSection() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Latest Writing"
            title="Notes from"
            italicWord="the build"
            description="Published technical articles documenting retrieval benchmarks, multi-tenant MCP architecture, and agentic reliability."
            action={
              <Link
                to="/blog"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] hover:text-[#8B5CF6] transition-colors"
              >
                <span>View Blog</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </Reveal>

        {blogPosts.length === 0 ? (
          <Reveal delay={0.05}>
            <div className="mt-12 rounded-3xl border border-white/[0.08] bg-[#111114] p-8 sm:p-12 text-center space-y-3">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#18181D] text-[#8B5CF6]">
                <BookOpen className="h-4 w-4" />
              </div>
              <h3 className="text-lg font-semibold text-[#F5F5F7]">
                Engineering articles are forthcoming
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#A1A1AA] leading-relaxed">
                Technical write-ups on distributed systems, hybrid retrieval, and cloud
                architecture will appear here once published.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.05}>
                <SpotlightCard className="h-full rounded-2xl transition-colors duration-200 hover:border-white/[0.16]">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex h-full flex-col justify-between p-6"
                  >
                    <div className="space-y-3">
                      <p className="font-mono text-xs text-[#8B5CF6]">{post.topic}</p>
                      <h3 className="text-lg font-semibold tracking-tight text-[#F5F5F7] group-hover:text-white leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {post.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs text-[#A1A1AA]">
                      <span>
                        {formatDate(post.publishedAt)} · {post.readingTime}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#8B5CF6] group-hover:translate-x-0.5 transition-all duration-150" />
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

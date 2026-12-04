import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getBlogPostBySlug } from '@/src/lib/mdx';
import { getProjectBySlug } from '@/src/data/projects';
import { formatDate } from '@/src/lib/utils';
import { Container } from '@/src/components/ui/Container';
import { Breadcrumbs } from '@/src/components/ui/Breadcrumbs';
import { getBreadcrumbsForRoute } from '@/src/data/seo';
import { MdxRenderer } from '@/src/components/blog/MdxRenderer';
import { Reveal } from '@/src/components/animations/Reveal';
import { ContactCtaSection } from '@/src/components/sections/ContactCtaSection';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <section className="py-20">
        <Container size="narrow">
          <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-8 text-center space-y-4">
            <h1 className="text-2xl font-semibold text-[#F5F5F7]">Article not found</h1>
            <p className="text-sm text-[#A1A1AA]">
              The requested technical article could not be located.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#8B5CF6] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Engineering Blog</span>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const relatedProject = post.relatedProjectSlug
    ? getProjectBySlug(post.relatedProjectSlug)
    : undefined;

  return (
    <>
      <article className="py-12 sm:py-16">
        <Container size="narrow">
          <Reveal>
            <div className="space-y-6 pb-8 border-b border-white/[0.08]">
              <Breadcrumbs
                items={getBreadcrumbsForRoute(`/blog/${post.slug}`, post.title)}
              />

              <div className="space-y-3">
                <p className="font-mono text-xs text-[#A1A1AA]">
                  <span className="text-[#8B5CF6]">{post.topic}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{formatDate(post.publishedAt)}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.readingTime}</span>
                </p>
                <h1
                  className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  {post.title}
                </h1>
                <p className="text-base text-[#A1A1AA] leading-relaxed">
                  {post.description}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="pt-8">
            <MdxRenderer content={post.rawContent} />
          </div>

          {relatedProject ? (
            <div className="mt-12 pt-8 border-t border-white/[0.08]">
              <Link
                to={relatedProject.route}
                className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 flex items-center justify-between gap-4 hover:border-white/[0.16] transition-colors group"
              >
                <div>
                  <p className="font-mono text-xs text-[#8B5CF6]">Related Case Study</p>
                  <p className="mt-1 text-base font-semibold text-[#F5F5F7]">
                    {relatedProject.title} — {relatedProject.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#F5F5F7] shrink-0" />
              </Link>
            </div>
          ) : null}
        </Container>
      </article>

      <ContactCtaSection />
    </>
  );
}

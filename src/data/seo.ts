import { profileData } from './profile';
import { socialLinksData } from './social';
import { educationData } from './education';
import { skillGroupsData } from './skills';
import { earnedCertificationsList } from './credentialsShowcase';
import { siteConfig, resolveSiteUrl } from './siteConfig';
import type { BlogPostMeta } from './types';

export interface RouteSeoEntry {
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: 'website' | 'article';
  keywords: string[];
}

export interface BreadcrumbItem {
  label: string;
  to: string;
}

export const defaultKeywords: string[] = [
  'Andreas Priftis',
  'Full-Stack Software Engineer',
  'Applied AI Engineer',
  'Product Engineer',
  'Python Developer',
  'Next.js Developer',
  'Distributed Systems',
  'Cloud Architecture',
  'RAG',
  'Agentic Systems',
  'Model Context Protocol',
  'University of Chicago Computer Science',
];

export const defaultSeo: RouteSeoEntry = {
  title: 'Andreas Priftis — Full-Stack Software Engineer | Applied AI & Product Engineering',
  description:
    'Andreas Priftis is a full-stack software engineer with an M.S. in Computer Science from the University of Chicago, focused on applied AI, product engineering, distributed systems, and cloud-native software.',
  ogImage: siteConfig.defaultOgImagePath,
  ogImageAlt:
    'Andreas Priftis — Full-Stack Software Engineer | Applied AI & Product Engineering',
  ogType: 'website',
  keywords: defaultKeywords,
};

export const routeSeoMap: Record<string, RouteSeoEntry> = {
  '/': defaultSeo,
  '/about': {
    title: `About — ${profileData.name} | Full-Stack & Applied AI Engineer`,
    description:
      'Engineering background of Andreas Priftis, M.S. in Computer Science from the University of Chicago, product engineering philosophy, and B.S. honors from the University of Piraeus.',
    ogImage: '/og/og-home.png',
    ogImageAlt: 'About Andreas Priftis — Background & Engineering Philosophy',
    ogType: 'website',
    keywords: [
      'Andreas Priftis',
      'University of Chicago Computer Science',
      'Full-Stack Software Engineer',
      'Product Engineer',
      'University of Piraeus',
    ],
  },
  '/projects': {
    title: `Projects & Engineering Work — ${profileData.name}`,
    description:
      'Selected full-stack, distributed systems, and applied AI engineering work by Andreas Priftis, featuring Relaymark, AI Travel Agent, Claude API labs, and CKAD practice.',
    ogImage: '/og/og-projects.png',
    ogImageAlt: 'Projects & Engineering Case Studies — Andreas Priftis',
    ogType: 'website',
    keywords: [
      'Andreas Priftis',
      'Relaymark',
      'AI Travel Agent',
      'Python Developer',
      'Next.js Developer',
      'Distributed Systems',
      'RAG',
    ],
  },
  '/projects/relaymark': {
    title: `Relaymark Case Study — Distributed Link Platform & MCP Server | ${profileData.name}`,
    description:
      'Relaymark is an API-first multi-tenant link management platform engineered with Next.js, Python, PostgreSQL, Redis cache fallback, Kafka workers, LLM abuse review, and a Model Context Protocol interface.',
    ogImage: '/og/og-relaymark.png',
    ogImageAlt: 'Relaymark Case Study — Multi-Tenant Link Platform & MCP Interface',
    ogType: 'article',
    keywords: [
      'Relaymark',
      'Model Context Protocol',
      'Distributed Systems',
      'Next.js Developer',
      'Python Developer',
      'Kafka',
      'Redis',
      'Andreas Priftis',
    ],
  },
  '/projects/ai-travel-agent': {
    title: `AI Travel Agent Case Study — Hybrid RAG & Budget-Aware Planner | ${profileData.name}`,
    description:
      'AI Travel Agent combines FastAPI, Next.js, PostgreSQL with pgvector, hybrid RAG + reranking (0.84 Recall@5 on 29 queries), bounded tool calls, and budget verification.',
    ogImage: '/og/og-ai-travel-agent.png',
    ogImageAlt: 'AI Travel Agent Case Study — Grounded Hybrid RAG & Agentic Systems',
    ogType: 'article',
    keywords: [
      'AI Travel Agent',
      'Applied AI Engineer',
      'RAG',
      'Agentic Systems',
      'pgvector',
      'Python Developer',
      'Next.js Developer',
      'Andreas Priftis',
    ],
  },
  '/experience': {
    title: `Experience & Timeline — ${profileData.name}`,
    description:
      'Engineering and leadership timeline of Andreas Priftis across independent full-stack AI development, volunteer healthcare leadership, iGEM Athens Gold Medal, and enterprise CRM consulting.',
    ogImage: '/og/og-home.png',
    ogImageAlt: 'Experience & Education Timeline — Andreas Priftis',
    ogType: 'website',
    keywords: [
      'Andreas Priftis',
      'Full-Stack Software Engineer',
      'Software Engineering Experience',
      'University of Chicago Computer Science',
      'iGEM Athens Gold Medal',
    ],
  },
  '/certifications': {
    title: `Certifications & Continuous Learning — ${profileData.name}`,
    description:
      'Four proctored AWS certifications (Solutions Architect Professional & Associate, Developer & CloudOps Associate), 29 imported courses/badges/workshops, Anthropic Academy, and active exam roadmap.',
    ogImage: '/og/og-home.png',
    ogImageAlt: 'AWS Certifications & Continuous Learning — Andreas Priftis',
    ogType: 'website',
    keywords: [
      'AWS Solutions Architect Professional',
      'Cloud Architecture',
      'Anthropic Academy',
      'Model Context Protocol',
      'CKAD',
      'Terraform',
      'Andreas Priftis',
    ],
  },
  '/blog': {
    title: `Engineering Blog — Applied AI, RAG & Distributed Systems | ${profileData.name}`,
    description:
      'Technical articles by Andreas Priftis on hybrid retrieval and reranking benchmarks, multi-tenant MCP architecture, and bounded agent tool calling.',
    ogImage: '/og/og-blog.png',
    ogImageAlt: 'Engineering Blog — Andreas Priftis',
    ogType: 'website',
    keywords: [
      'Engineering Blog',
      'RAG',
      'Agentic Systems',
      'Model Context Protocol',
      'Distributed Systems',
      'Andreas Priftis',
    ],
  },
  '/resume': {
    title: `Resume — ${profileData.name} | Full-Stack Software Engineer`,
    description:
      'Public engineering resume for Andreas Priftis covering University of Chicago M.S. in Computer Science, AWS certifications, full-stack & applied AI projects, and professional experience.',
    ogImage: '/og/og-home.png',
    ogImageAlt: 'Resume — Andreas Priftis',
    ogType: 'website',
    keywords: [
      'Andreas Priftis Resume',
      'Full-Stack Software Engineer',
      'Applied AI Engineer',
      'University of Chicago Computer Science',
    ],
  },
  '/contact': {
    title: `Contact — ${profileData.name}`,
    description: `Connect with Andreas Priftis (${profileData.email}) regarding full-stack engineering, applied AI, distributed systems, and software engineering opportunities.`,
    ogImage: '/og/og-home.png',
    ogImageAlt: 'Contact Andreas Priftis',
    ogType: 'website',
    keywords: ['Contact Andreas Priftis', 'Full-Stack Software Engineer', 'Applied AI Engineer'],
  },
  '/links': {
    title: `Links — ${profileData.name}`,
    description:
      'Verified GitHub, LinkedIn, direct email, resume, engineering case studies, and blog links for Andreas Priftis.',
    ogImage: '/og/og-home.png',
    ogImageAlt: 'Links Directory — Andreas Priftis',
    ogType: 'website',
    keywords: ['Andreas Priftis', 'GitHub', 'LinkedIn', 'Portfolio Links'],
  },
  '/attribution': {
    title: `Attribution — ${profileData.name}`,
    description: 'Design system, typography, and open-source software attribution for Andreas Priftis.',
    ogImage: '/og/og-home.png',
    ogImageAlt: 'Design & Open-Source Attribution — Andreas Priftis',
    ogType: 'website',
    keywords: ['Andreas Priftis', 'Portfolio Attribution'],
  },
};

export function getBlogOgImagePath(slug: string): string {
  return `/og/og-blog-${slug}.png`;
}

export function resolveRouteSeo(
  pathname: string,
  blogPost?: BlogPostMeta
): RouteSeoEntry {
  const staticEntry = routeSeoMap[pathname];
  if (staticEntry) return staticEntry;

  if (blogPost) {
    return {
      title: `${blogPost.title} — ${profileData.name}`,
      description: blogPost.description,
      ogImage: getBlogOgImagePath(blogPost.slug),
      ogImageAlt: `${blogPost.title} — ${profileData.name}`,
      ogType: 'article',
      keywords: [
        profileData.name,
        blogPost.topic,
        'Applied AI Engineer',
        'Distributed Systems',
        'RAG',
        'Model Context Protocol',
      ],
    };
  }

  return defaultSeo;
}

export function getBreadcrumbsForRoute(
  pathname: string,
  blogPostTitle?: string
): BreadcrumbItem[] {
  switch (pathname) {
    case '/projects':
      return [
        { label: 'Home', to: '/' },
        { label: 'Work', to: '/projects' },
      ];
    case '/projects/relaymark':
      return [
        { label: 'Home', to: '/' },
        { label: 'Work', to: '/projects' },
        { label: 'Relaymark', to: '/projects/relaymark' },
      ];
    case '/projects/ai-travel-agent':
      return [
        { label: 'Home', to: '/' },
        { label: 'Work', to: '/projects' },
        { label: 'AI Travel Agent', to: '/projects/ai-travel-agent' },
      ];
    case '/blog':
      return [
        { label: 'Home', to: '/' },
        { label: 'Blog', to: '/blog' },
      ];
    default:
      if (pathname.startsWith('/blog/') && blogPostTitle) {
        return [
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: blogPostTitle, to: pathname },
        ];
      }
      return [];
  }
}

export function buildPersonJsonLd(explicitBaseUrl?: string): Record<string, unknown> {
  const homeUrl = resolveSiteUrl('/', explicitBaseUrl);
  const portraitUrl = profileData.assets.portrait.src
    ? resolveSiteUrl(profileData.assets.portrait.src, explicitBaseUrl)
    : undefined;

  return {
    '@type': 'Person',
    '@id': `${homeUrl}#person`,
    name: profileData.name,
    url: homeUrl,
    ...(portraitUrl ? { image: portraitUrl } : {}),
    jobTitle: profileData.title,
    description: defaultSeo.description,
    email: `mailto:${profileData.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'College Station',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    alumniOf: educationData
      .filter((edu) => edu.entryType === 'degree')
      .map((edu) => ({
        '@type': 'CollegeOrUniversity',
        name: edu.institution,
      })),
    hasCredential: earnedCertificationsList.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.title,
      credentialCategory: `${cert.tier} Certification`,
      recognizedBy: {
        '@type': 'Organization',
        name: cert.issuer,
      },
    })),
    knowsAbout: Array.from(
      new Set([
        ...skillGroupsData.flatMap((group) => group.items),
        ...defaultKeywords,
      ])
    ),
    sameAs: socialLinksData
      .filter((item) => item.id !== 'email')
      .map((item) => item.href),
  };
}

export function buildWebSiteJsonLd(explicitBaseUrl?: string): Record<string, unknown> {
  const homeUrl = resolveSiteUrl('/', explicitBaseUrl);
  return {
    '@type': 'WebSite',
    '@id': `${homeUrl}#website`,
    name: `${profileData.name} — Software Engineering Portfolio`,
    url: homeUrl,
    description: defaultSeo.description,
    inLanguage: 'en-US',
    author: { '@id': `${homeUrl}#person` },
  };
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  explicitBaseUrl?: string
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: resolveSiteUrl(item.to, explicitBaseUrl),
    })),
  };
}

export function buildBlogPostingJsonLd(
  post: BlogPostMeta,
  explicitBaseUrl?: string
): Record<string, unknown> {
  const homeUrl = resolveSiteUrl('/', explicitBaseUrl);
  const postUrl = resolveSiteUrl(`/blog/${post.slug}`, explicitBaseUrl);
  const imageUrl = resolveSiteUrl(getBlogOgImagePath(post.slug), explicitBaseUrl);

  return {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url: postUrl,
    mainEntityOfPage: postUrl,
    image: imageUrl,
    articleSection: post.topic,
    inLanguage: 'en-US',
    author: { '@id': `${homeUrl}#person` },
    publisher: { '@id': `${homeUrl}#person` },
  };
}

export function buildRouteJsonLdGraph(
  pathname: string,
  blogPost?: BlogPostMeta,
  explicitBaseUrl?: string
): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    buildPersonJsonLd(explicitBaseUrl),
    buildWebSiteJsonLd(explicitBaseUrl),
  ];

  const breadcrumbs = getBreadcrumbsForRoute(pathname, blogPost?.title);
  if (breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbJsonLd(breadcrumbs, explicitBaseUrl));
  }

  if (blogPost) {
    graph.push(buildBlogPostingJsonLd(blogPost, explicitBaseUrl));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

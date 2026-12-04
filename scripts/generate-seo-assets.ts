import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { profileData } from '../src/data/profile.ts';
import { socialLinksData } from '../src/data/social.ts';
import { experienceData } from '../src/data/experience.ts';
import { educationData } from '../src/data/education.ts';
import { awardsData } from '../src/data/awards.ts';
import { skillGroupsData } from '../src/data/skills.ts';
import {
  anthropicAcademyCourses,
  earnedCertificationsList,
  handsOnLearningItems,
  importedCredentialsList,
  inProgressCredentials,
} from '../src/data/credentialsShowcase.ts';
import { projectsData } from '../src/data/projects.ts';
import { relaymarkCaseStudy } from '../src/data/relaymarkCaseStudy.ts';
import { aiTravelAgentCaseStudy } from '../src/data/aiTravelAgentCaseStudy.ts';
import {
  additionalProjectsData,
  labsAndExplorationsData,
} from '../src/data/labsAndExplorations.ts';
import { defaultSeo } from '../src/data/seo.ts';
import { parseMdxFrontmatter } from '../src/lib/frontmatter.ts';
import type { BlogPost } from '../src/data/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const ogDir = path.join(publicDir, 'og');
const iconsDir = path.join(publicDir, 'icons');

function normalizeBaseUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return '';
  return trimmed;
}

const PRODUCTION_SITE_URL = 'https://andreaspriftis.com';

// Default to the canonical custom production domain, while respecting explicit VITE_SITE_URL overrides.
const siteBaseUrl =
  normalizeBaseUrl(process.env.VITE_SITE_URL || process.env.SITE_URL) || PRODUCTION_SITE_URL;

function formatUrl(routeOrPath: string): string {
  const cleanPath = routeOrPath.startsWith('/') ? routeOrPath : `/${routeOrPath}`;
  if (!siteBaseUrl) return cleanPath;
  return cleanPath === '/' ? `${siteBaseUrl}/` : `${siteBaseUrl}${cleanPath}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, last.length - 1)}…` : `${last}…`;
  }
  return lines;
}

function renderSvgToPng(svgContent: string, pngPath: string, width: number, _height: number) {
  const resvg = new Resvg(svgContent, {
    fitTo: {
      mode: 'width',
      value: width,
    },
    font: {
      loadSystemFonts: true,
      defaultFontFamily: 'Liberation Sans',
      sansSerifFamily: 'Liberation Sans',
      monospaceFamily: 'JetBrains Mono',
    },
  });
  const pngData = resvg.render();
  fs.writeFileSync(pngPath, pngData.asPng());
}

interface OgCardSpec {
  filename: string;
  kicker: string;
  title: string;
  subtitle: string;
  footerLeft: string;
  footerRight: string;
}

function buildOgSvg(spec: OgCardSpec): string {
  const titleLines = wrapLines(spec.title, 34, 3);
  const subtitleLines = wrapLines(spec.subtitle, 68, 2);

  const isThreeLines = titleLines.length >= 3;
  const titleFontSize = isThreeLines ? 44 : 52;
  const titleLineStep = isThreeLines ? 52 : 64;
  const titleStartY = isThreeLines ? 250 : 268;

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="96" y="${titleStartY + idx * titleLineStep}" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="${titleFontSize}" font-weight="700" fill="#F5F5F7" letter-spacing="-1">${escapeXml(
          line
        )}</text>`
    )
    .join('\n    ');

  const subtitleStartY = titleStartY + titleLines.length * titleLineStep + (isThreeLines ? 12 : 18);
  const subtitleSvg = subtitleLines
    .map(
      (line, idx) =>
        `<text x="96" y="${subtitleStartY + idx * 34}" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="24" font-weight="400" fill="#A1A1AA">${escapeXml(
          line
        )}</text>`
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="50%" cy="10%" r="70%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.24" />
      <stop offset="50%" stop-color="#6366F1" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#08080A" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="surface" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#141419" />
      <stop offset="100%" stop-color="#0C0C0F" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#08080A" />
  <rect width="1200" height="630" fill="url(#glow)" />

  <rect x="44" y="44" width="1112" height="542" rx="28" fill="url(#surface)" stroke="#27272F" stroke-width="1.5" />

  <!-- Top Identity Row with Original AP Monogram -->
  <g transform="translate(96, 86)">
    <rect width="54" height="54" rx="14" fill="#0B0B0E" stroke="#30303A" stroke-width="1.4" />
    <path d="M13 38 L22 15 L31 38 M16.5 30.5 H27.5" fill="none" stroke="#F5F5F7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M33 38 V15 H40.5 C44.5 15 47 17.5 47 21.5 C47 25.5 44.5 28 40.5 28 H33" fill="none" stroke="#8B5CF6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <text x="168" y="110" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="22" font-weight="600" fill="#F5F5F7">Andreas Priftis</text>
  <text x="168" y="135" font-family="JetBrains Mono, DejaVu Sans Mono, monospace" font-size="15" fill="#A1A1AA">Full-Stack Software Engineer · Applied AI &amp; Distributed Systems</text>

  <!-- Kicker -->
  <text x="96" y="192" font-family="JetBrains Mono, DejaVu Sans Mono, monospace" font-size="16" font-weight="500" fill="#A78BFA" letter-spacing="2">${escapeXml(
    spec.kicker.toUpperCase()
  )}</text>

  <!-- Main Title & Subtitle -->
  ${titleSvg}
  ${subtitleSvg}

  <!-- Bottom Divider & Metadata -->
  <line x1="96" y1="510" x2="1104" y2="510" stroke="#27272F" stroke-width="1.2" />
  <text x="96" y="546" font-family="JetBrains Mono, DejaVu Sans Mono, monospace" font-size="16" fill="#D4D4D8">${escapeXml(
    spec.footerLeft
  )}</text>
  <text x="1104" y="546" text-anchor="end" font-family="JetBrains Mono, DejaVu Sans Mono, monospace" font-size="16" fill="#8B5CF6">${escapeXml(
    spec.footerRight
  )}</text>
</svg>`;
}

function buildBrandIconSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#08080A" />
  <rect x="2" y="2" width="60" height="60" rx="14" fill="#111114" stroke="#2A2A35" stroke-width="1.6" />
  <path d="M16 44 L25 19 L34 44 M19 36 H31" fill="none" stroke="#F5F5F7" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M36.5 44 V19 H44.5 C48.8 19 51.5 21.8 51.5 26 C51.5 30.2 48.8 33 44.5 33 H36.5" fill="none" stroke="#8B5CF6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
}

function loadPublishedBlogPosts(): BlogPost[] {
  const blogDir = path.join(rootDir, 'src/content/blog');
  if (!fs.existsSync(blogDir)) return [];

  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(blogDir, file), 'utf8');
      const { meta, body } = parseMdxFrontmatter(raw);
      return {
        ...meta,
        rawContent: body,
      };
    })
    .filter((post) => post.status === 'published')
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

function generateIconsAndManifest() {
  fs.mkdirSync(iconsDir, { recursive: true });
  const brandSvg = buildBrandIconSvg();
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), brandSvg, 'utf8');

  renderSvgToPng(brandSvg, path.join(publicDir, 'apple-touch-icon.png'), 180, 180);
  renderSvgToPng(brandSvg, path.join(iconsDir, 'icon-192.png'), 192, 192);
  renderSvgToPng(brandSvg, path.join(iconsDir, 'icon-512.png'), 512, 512);

  const manifest = {
    name: `${profileData.name} — Software Engineering Portfolio`,
    short_name: profileData.name,
    description: defaultSeo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#08080A',
    theme_color: '#08080A',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };

  fs.writeFileSync(
    path.join(publicDir, 'site.webmanifest'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );
}

function generateOgImages(publishedPosts: BlogPost[]) {
  fs.mkdirSync(ogDir, { recursive: true });

  const specs: OgCardSpec[] = [
    {
      filename: 'og-home.png',
      kicker: 'Engineering Portfolio',
      title: 'Building intelligent products. Engineering systems that scale.',
      subtitle:
        'M.S. in Computer Science (University of Chicago) · 4 AWS Certifications · Applied AI & Distributed Systems.',
      footerLeft: 'College Station, TX · Open to Full-Time & Remote Roles',
      footerRight: 'andreaspriftis.com',
    },
    {
      filename: 'og-projects.png',
      kicker: 'Selected Work & Engineering Case Studies',
      title: 'Relaymark, AI Travel Agent & Open-Source Labs',
      subtitle:
        'End-to-end distributed link infrastructure, grounded hybrid RAG systems, MCP tooling, and Kubernetes labs.',
      footerLeft: 'Python · TypeScript · Next.js · FastAPI · PostgreSQL · Kafka',
      footerRight: '/projects',
    },
    {
      filename: 'og-relaymark.png',
      kicker: 'Engineering Case Study · 01',
      title: 'Relaymark — Multi-Tenant Link Platform & MCP Server',
      subtitle:
        'Lifecycle-verified redirects, Redis cache fallback, Kafka analytics & abuse triage, and read-only-by-default MCP tools.',
      footerLeft: '443 Integration Tests · OpenTelemetry · Prometheus · Grafana',
      footerRight: '/projects/relaymark',
    },
    {
      filename: 'og-ai-travel-agent.png',
      kicker: 'Engineering Case Study · 02',
      title: 'AI Travel Agent — Grounded Hybrid RAG Planner',
      subtitle:
        'Conversational trip planning with pgvector hybrid retrieval + reranking (0.84 Recall@5), bounded tools, and budget checks.',
      footerLeft: '8 Retrieval Modes Evaluated · Explicit Preference Confirmation',
      footerRight: '/projects/ai-travel-agent',
    },
    {
      filename: 'og-blog.png',
      kicker: 'Engineering Blog',
      title: 'Architecture, Retrieval Benchmarks & Agent Reliability',
      subtitle:
        'Technical write-ups grounded in measurable evaluations, multi-tenant authorization, and deterministic guardrails.',
      footerLeft: 'Published Technical Articles & RSS Feed',
      footerRight: '/blog',
    },
    ...publishedPosts.map((post) => ({
      filename: `og-blog-${post.slug}.png`,
      kicker: `Engineering Article · ${post.topic}`,
      title: post.title,
      subtitle: post.description,
      footerLeft: `${post.publishedAt} · ${post.readingTime}`,
      footerRight: `/blog/${post.slug}`,
    })),
  ];

  for (const spec of specs) {
    renderSvgToPng(buildOgSvg(spec), path.join(ogDir, spec.filename), 1200, 630);
  }
}

function generateSitemapAndRobots(publishedPosts: BlogPost[]) {
  const staticRoutes = [
    '/',
    '/about',
    '/projects',
    '/projects/relaymark',
    '/projects/ai-travel-agent',
    '/experience',
    '/certifications',
    '/blog',
    '/resume',
    '/contact',
    '/links',
    '/attribution',
  ];

  const allRoutes = [
    ...staticRoutes,
    ...publishedPosts.map((post) => `/blog/${post.slug}`),
  ];

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allRoutes.map((route) => {
      const matchedPost = publishedPosts.find((p) => `/blog/${p.slug}` === route);
      const lastmodTag = matchedPost ? `<lastmod>${matchedPost.publishedAt}</lastmod>` : '';
      return `  <url><loc>${escapeXml(formatUrl(route))}</loc>${lastmodTag}</url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${formatUrl('/sitemap.xml')}`,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
}

function generateRssFeed(publishedPosts: BlogPost[]) {
  const latestDate = publishedPosts[0]?.publishedAt
    ? new Date(`${publishedPosts[0].publishedAt}T12:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const itemsXml = publishedPosts
    .map((post) => {
      const link = formatUrl(`/blog/${post.slug}`);
      const pubDate = new Date(`${post.publishedAt}T12:00:00Z`).toUTCString();
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="${siteBaseUrl ? 'true' : 'false'}">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <category>${escapeXml(post.topic)}</category>`,
        `      <description>${escapeXml(post.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const feedXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${profileData.name} — Engineering Blog`)}</title>`,
    `    <link>${escapeXml(formatUrl('/blog'))}</link>`,
    `    <description>${escapeXml(
      'Technical notes on hybrid RAG retrieval, multi-tenant MCP architecture, and deterministic guardrails for agentic systems.'
    )}</description>`,
    '    <language>en-us</language>',
    `    <lastBuildDate>${escapeXml(latestDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(formatUrl('/feed.xml'))}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(publicDir, 'feed.xml'), feedXml, 'utf8');
}

function generateLlmsFiles(publishedPosts: BlogPost[]) {
  const github = socialLinksData.find((s) => s.id === 'github')?.href ?? '';
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin')?.href ?? '';

  const llmsTxt = [
    `# ${profileData.name}`,
    '',
    `> ${defaultSeo.description}`,
    '',
    `Note: This file follows the optional llms.txt convention to summarize verified public portfolio records for ${profileData.name}. It excludes private personal information, unpublished drafts, and unverified claims.`,
    '',
    '## Contact & Profiles',
    `- Role: ${profileData.title}`,
    `- Location: ${profileData.location}`,
    `- Availability: ${profileData.availability}`,
    `- Email: ${profileData.email}`,
    `- GitHub: ${github}`,
    `- LinkedIn: ${linkedin}`,
    '',
    '## Education & Graduate Coursework',
    ...educationData.map(
      (edu) =>
        `- ${edu.entryType === 'coursework' ? '[Non-Degree Coursework] ' : ''}${edu.degree}, ${
          edu.institution
        } (${edu.period})${edu.gpa ? ` — GPA ${edu.gpa} (Rank ${edu.rank})` : ''}${
          edu.achievement ? ` — ${edu.achievement}` : ''
        }`
    ),
    '',
    '## Earned Certifications (Proctored AWS Vendor Exams)',
    ...earnedCertificationsList.map(
      (cert) =>
        `- ${cert.title} (${cert.issuer}, ${
          cert.finishedOn ? `${cert.startedOn}–${cert.finishedOn}` : cert.startedOn
        })`
    ),
    '',
    '## Principal Projects',
    ...projectsData.map(
      (project) =>
        `- [${project.title}](${formatUrl(project.route)}): ${project.subtitle} Stack: ${project.stack.join(', ')}. Repo: ${project.repoUrl}`
    ),
    '',
    '## Published Articles',
    ...publishedPosts.map(
      (post) =>
        `- [${post.title}](${formatUrl(`/blog/${post.slug}`)}) (${post.publishedAt}): ${post.description}`
    ),
    '',
    '## Portfolio Navigation',
    `- [Home](${formatUrl('/')})`,
    `- [About](${formatUrl('/about')})`,
    `- [Work & Labs](${formatUrl('/projects')})`,
    `- [Experience](${formatUrl('/experience')})`,
    `- [Certifications & Learning](${formatUrl('/certifications')})`,
    `- [Engineering Blog](${formatUrl('/blog')})`,
    `- [Public Resume](${formatUrl('/resume')})`,
    `- [Contact](${formatUrl('/contact')})`,
    `- [Links Directory](${formatUrl('/links')})`,
    `- [Complete Dossier (llms-full.txt)](${formatUrl('/llms-full.txt')})`,
    `- [Structured Portfolio JSON](${formatUrl('/portfolio.json')})`,
    `- [RSS Feed](${formatUrl('/feed.xml')})`,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');

  const llmsFullTxt = [
    `# ${profileData.name} — Complete Public Engineering Dossier`,
    '',
    `> Synchronized directly from the centralized portfolio content layer. Unpublished drafts, personal telephone numbers, residential street addresses, and unverified records are intentionally omitted. Note: llms-full.txt is an optional machine-readable convention summarizing public site content.`,
    '',
    '## 1. Identity & Availability',
    `- Name: ${profileData.name}`,
    `- Title: ${profileData.title}`,
    `- Location: ${profileData.location}`,
    `- Availability: ${profileData.availability}`,
    `- Email: ${profileData.email}`,
    `- GitHub: ${github}`,
    `- LinkedIn: ${linkedin}`,
    `- Resume URL: ${formatUrl('/resume')}`,
    '',
    '## 2. Professional Biography',
    ...profileData.introParagraphs.map((p) => p),
    '',
    '## 3. Core Engineering Principles',
    ...profileData.engineeringPrinciples.map(
      (pr) => `- ${pr.index}. ${pr.title}: ${pr.description}`
    ),
    '',
    '## 4. Technical Skills',
    ...skillGroupsData.map((group) => `- **${group.title}**: ${group.items.join(', ')}`),
    '',
    '## 5. Education & Graduate Coursework',
    ...educationData.flatMap((edu) => [
      `### ${edu.entryType === 'coursework' ? '[Non-Degree Coursework] ' : ''}${edu.degree} — ${
        edu.institution
      } (${edu.period})`,
      `- Location: ${edu.location}`,
      ...(edu.department ? [`- Department: ${edu.department}`] : []),
      ...(edu.programFocus ? [`- Focus: ${edu.programFocus}`] : []),
      ...(edu.gpa ? [`- Rank & GPA: Rank ${edu.rank}, GPA ${edu.gpa}`] : []),
      ...(edu.completedCoursesCount
        ? [`- Completed Courses: ${edu.completedCoursesCount}`]
        : []),
      ...(edu.coursework ? [`- Coursework: ${edu.coursework.join(', ')}`] : []),
      ...(edu.thesisTitle ? [`- Bachelor Thesis: ${edu.thesisTitle}`] : []),
      ...(edu.achievement ? [`- Achievement: ${edu.achievement}`] : []),
    ]),
    '',
    '## 6. Honors & Awards',
    ...awardsData.map(
      (award) =>
        `- **${award.title}** (${award.yearOrPeriod}${
          award.issuedOn && award.issuedOn !== award.yearOrPeriod
            ? `, Issued ${award.issuedOn}`
            : ''
        }) — ${award.issuer}: ${award.context}${
          award.externalUrl ? ` (${award.externalUrl})` : ''
        }`
    ),
    '',
    '## 7. Experience & Volunteering Timeline',
    ...experienceData.flatMap((role) => [
      `### ${role.role} — ${role.organization} (${role.period})`,
      `- Location: ${role.location}`,
      ...(role.timelineNote ? [`- Context: ${role.timelineNote}`] : []),
      ...role.bullets.map((b) => `- ${b}`),
    ]),
    '',
    '## 8. Certifications & Continuous Learning',
    '### Earned Vendor Certifications (Amazon Web Services)',
    ...earnedCertificationsList.map(
      (cert) =>
        `- **${cert.title}** (${cert.issuer}, ${
          cert.finishedOn ? `${cert.startedOn}–${cert.finishedOn}` : `Issued ${cert.startedOn}`
        }): ${cert.description}`
    ),
    '',
    '### Imported Courses, Knowledge Badges, Workshops & Languages (LinkedIn Archive)',
    ...importedCredentialsList
      .filter((c) => !c.isProctoredVendorCertification)
      .map(
        (c) =>
          `- **${c.name}** [${c.category}]${c.issuer ? ` — ${c.issuer}` : ''} (${c.startedOn})`
      ),
    '',
    '### Anthropic Academy (Course-Completion Tracks — Separately Approved)',
    ...anthropicAcademyCourses.map(
      (course) =>
        `- **${course.title}** (${course.issuer}): ${course.summary} (${course.completionStatus})`
    ),
    '',
    '### Hands-On Learning',
    ...handsOnLearningItems.map(
      (item) => `- **${item.title}** (${item.platformOrContext}): ${item.focus}`
    ),
    '',
    '### Certifications & Learning in Progress (Not Yet Awarded)',
    ...inProgressCredentials.map(
      (item) => `- **${item.title}** (${item.issuer} · Status: ${item.statusLabel}): ${item.focusSummary}`
    ),
    '',
    '## 9. Principal Engineering Case Studies',
    ...projectsData.flatMap((project) => {
      const detailedOverview =
        project.slug === 'relaymark'
          ? relaymarkCaseStudy.overview
          : aiTravelAgentCaseStudy.overview;
      return [
        `### ${project.title} — ${project.subtitle}`,
        `- Route: ${formatUrl(project.route)}`,
        `- Repository: ${project.repoUrl}`,
        ...(project.demoUrl ? [`- Public Demo: ${project.demoUrl}`] : []),
        `- Summary: ${detailedOverview}`,
        ...project.verifiedMetrics.map(
          (stat) => `- Metric — ${stat.label}: ${stat.value} (${stat.context})`
        ),
        '',
      ];
    }),
    '## 10. Labs, Experiments & Explorations',
    ...labsAndExplorationsData.map(
      (lab) =>
        `- **${lab.name}** (${lab.categoryLabel}): ${lab.description} Tech: ${lab.technologies.join(', ')}. Repo: ${lab.repoUrl}`
    ),
    '',
    '## 11. Client Consulting, Web Portals & Academic Thesis Projects',
    ...additionalProjectsData.map(
      (proj) =>
        `- **${proj.title}** (${proj.period} · ${proj.provenanceLabel}): ${proj.summary} Tech: ${proj.technologies.join(', ')}.${
          proj.url ? ` URL: ${proj.url}` : ''
        }`
    ),
    '',
    '## 12. Published Engineering Articles',
    ...publishedPosts.flatMap((post) => [
      `### ${post.title}`,
      `- URL: ${formatUrl(`/blog/${post.slug}`)}`,
      `- Published: ${post.publishedAt} · Topic: ${post.topic} · Reading Time: ${post.readingTime}`,
      `- Summary: ${post.description}`,
    ]),
    '',
  ].join('\n');

  fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
}

function generatePortfolioJson(publishedPosts: BlogPost[]) {
  const github = socialLinksData.find((s) => s.id === 'github')?.href ?? '';
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin')?.href ?? '';

  const payload = {
    name: profileData.name,
    title: profileData.title,
    location: profileData.location,
    availability: profileData.availability,
    contact: {
      email: profileData.email,
      github,
      linkedin,
    },
    education: educationData.map((edu) => ({
      entryType: edu.entryType,
      institution: edu.institution,
      degree: edu.degree,
      period: edu.period,
      ...(edu.department ? { department: edu.department } : {}),
      ...(edu.programFocus ? { programFocus: edu.programFocus } : {}),
      ...(edu.rank ? { rank: edu.rank } : {}),
      ...(edu.gpa ? { gpa: edu.gpa } : {}),
      ...(edu.completedCoursesCount ? { completedCoursesCount: edu.completedCoursesCount } : {}),
      ...(edu.thesisTitle ? { thesisTitle: edu.thesisTitle } : {}),
      ...(edu.coursework ? { coursework: edu.coursework } : {}),
      ...(edu.achievement ? { achievement: edu.achievement } : {}),
    })),
    honors: awardsData.map((award) => ({
      title: award.title,
      issuer: award.issuer,
      yearOrPeriod: award.yearOrPeriod,
      ...(award.issuedOn ? { issuedOn: award.issuedOn } : {}),
      ...(award.externalUrl ? { externalUrl: award.externalUrl } : {}),
      context: award.context,
    })),
    volunteering: experienceData
      .filter((item) => item.isVolunteer)
      .map((item) => ({
        role: item.role,
        organization: item.organization,
        period: item.period,
        bullets: item.bullets,
      })),
    certifications: {
      earned: earnedCertificationsList.map((c) => ({
        title: c.title,
        issuer: c.issuer,
        startedOn: c.startedOn,
        ...(c.finishedOn ? { finishedOn: c.finishedOn } : {}),
      })),
      importedCoursesBadgesAndWorkshops: importedCredentialsList
        .filter((c) => !c.isProctoredVendorCertification)
        .map((c) => ({
          name: c.name,
          ...(c.issuer ? { issuer: c.issuer } : {}),
          startedOn: c.startedOn,
          category: c.category,
        })),
      anthropicAcademyCourseTracks: anthropicAcademyCourses.map((c) => c.title),
      inProgress: inProgressCredentials.map((c) => c.title),
    },
    projects: projectsData.map((project) => ({
      slug: project.slug,
      name: project.title,
      route: formatUrl(project.route),
      repository: project.repoUrl,
      ...(project.demoUrl ? { demoUrl: project.demoUrl } : {}),
      stack: project.stack,
    })),
    additionalProjects: additionalProjectsData.map((proj) => ({
      id: proj.id,
      title: proj.title,
      provenance: proj.provenanceLabel,
      period: proj.period,
      technologies: proj.technologies,
      ...(proj.url ? { url: proj.url } : {}),
    })),
    publishedArticles: publishedPosts.map((post) => ({
      slug: post.slug,
      title: post.title,
      publishedAt: post.publishedAt,
      topic: post.topic,
      url: formatUrl(`/blog/${post.slug}`),
    })),
  };

  fs.writeFileSync(
    path.join(publicDir, 'portfolio.json'),
    `${JSON.stringify(payload, null, 2)}\n`,
    'utf8'
  );
}

function main() {
  const publishedPosts = loadPublishedBlogPosts();
  generateIconsAndManifest();
  generateOgImages(publishedPosts);
  generateSitemapAndRobots(publishedPosts);
  generateRssFeed(publishedPosts);
  generateLlmsFiles(publishedPosts);
  generatePortfolioJson(publishedPosts);
  console.log(
    `Generated SEO & discoverability assets (${publishedPosts.length} published articles, base=${
      siteBaseUrl || 'root-relative'
    }).`
  );
}

main();

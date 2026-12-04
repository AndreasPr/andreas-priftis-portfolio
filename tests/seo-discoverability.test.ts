import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  buildRouteJsonLdGraph,
  getBlogOgImagePath,
  getBreadcrumbsForRoute,
  routeSeoMap,
} from '../src/data/seo.ts';
import { parseMdxFrontmatter } from '../src/lib/frontmatter.ts';
import { EMAIL_REGEX, getSafeMarkdownHref, sanitizeSingleLineHeader } from '../src/lib/sanitize.ts';

const rootDir = path.resolve(import.meta.dirname, '..');
const publicDir = path.join(rootDir, 'public');
const srcDir = path.join(rootDir, 'src');

function collectFilesRecursive(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

test('homepage SEO title and description match authoritative requirements', () => {
  const home = routeSeoMap['/'];
  assert.equal(
    home.title,
    'Andreas Priftis — Full-Stack Software Engineer | Applied AI & Product Engineering'
  );
  assert.equal(
    home.description,
    'Andreas Priftis is a full-stack software engineer with an M.S. in Computer Science from the University of Chicago, focused on applied AI, product engineering, distributed systems, and cloud-native software.'
  );
});

test('all static routes and published blog posts have existing OG PNG images', () => {
  for (const [route, seo] of Object.entries(routeSeoMap)) {
    const imgPath = path.join(publicDir, seo.ogImage.replace(/^\//, ''));
    assert.ok(fs.existsSync(imgPath), `Missing OG image for route ${route}: ${seo.ogImage}`);
    assert.ok(fs.statSync(imgPath).size > 4000, `OG image appears empty: ${seo.ogImage}`);
  }

  const blogDir = path.join(rootDir, 'src/content/blog');
  const mdxFiles = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'));
  assert.ok(mdxFiles.length >= 3);

  for (const file of mdxFiles) {
    const raw = fs.readFileSync(path.join(blogDir, file), 'utf8');
    const { meta } = parseMdxFrontmatter(raw);
    if (meta.status === 'published') {
      const ogPath = path.join(publicDir, getBlogOgImagePath(meta.slug).replace(/^\//, ''));
      assert.ok(fs.existsSync(ogPath), `Missing OG image for blog post: ${meta.slug}`);
    }
  }
});

test('JSON-LD graph exposes verified Person, WebSite, BreadcrumbList, and BlogPosting schemas', () => {
  const homeGraph = buildRouteJsonLdGraph('/', undefined, 'https://andreaspriftis.com');
  const graphItems = homeGraph['@graph'] as Record<string, unknown>[];
  const person = graphItems.find((node) => node['@type'] === 'Person');
  const website = graphItems.find((node) => node['@type'] === 'WebSite');

  assert.ok(person);
  assert.ok(website);
  assert.deepEqual(person.sameAs, [
    'https://github.com/AndreasPr',
    'https://www.linkedin.com/in/andreas-priftis/',
  ]);

  const alumni = person.alumniOf as Array<{ name: string }>;
  assert.equal(alumni.length, 2);
  assert.equal(
    alumni.some((a) => a.name.includes('Booth')),
    false,
    'Non-degree Booth coursework must not be listed in Person alumniOf'
  );

  const creds = person.hasCredential as Array<{ name: string }>;
  assert.equal(creds.length, 4);
  assert.ok(creds.every((c) => c.name.startsWith('AWS Certified')));

  const blogMeta = {
    slug: 'hybrid-retrieval-reranking-travel-agent',
    title: 'Benchmarking Hybrid Retrieval and Reranking for Grounded Travel Planning',
    description:
      'How combining lexical and pgvector dense retrieval with reranking reached 84% Recall@5 across 29 labeled queries in AI Travel Agent.',
    publishedAt: '2026-09-14',
    readingTime: '6 min read',
    topic: 'Applied AI · Retrieval',
    status: 'published' as const,
  };
  const postGraph = buildRouteJsonLdGraph(
    `/blog/${blogMeta.slug}`,
    blogMeta,
    'https://andreaspriftis.com'
  );
  const postNodes = postGraph['@graph'] as Record<string, unknown>[];
  assert.ok(postNodes.some((n) => n['@type'] === 'BreadcrumbList'));
  assert.ok(postNodes.some((n) => n['@type'] === 'BlogPosting'));
  assert.equal(getBreadcrumbsForRoute('/projects/relaymark').length, 3);
});

test('generated SEO, RSS, manifest, icons, and llms discoverability files exist and omit placeholder domains', () => {
  const requiredFiles = [
    'sitemap.xml',
    'robots.txt',
    'feed.xml',
    'llms.txt',
    'llms-full.txt',
    'portfolio.json',
    'site.webmanifest',
    'favicon.svg',
    'apple-touch-icon.png',
    'icons/icon-192.png',
    'icons/icon-512.png',
    '_headers',
  ];

  for (const rel of requiredFiles) {
    const abs = path.join(publicDir, rel);
    assert.ok(fs.existsSync(abs), `Missing generated asset: public/${rel}`);
    assert.ok(fs.statSync(abs).size > 0, `Empty generated asset: public/${rel}`);
  }

  for (const textFile of ['sitemap.xml', 'robots.txt', 'feed.xml', 'llms.txt', 'llms-full.txt', 'portfolio.json']) {
    const content = fs.readFileSync(path.join(publicDir, textFile), 'utf8');
    assert.equal(
      /example\.com|your-domain\.com|your-custom-domain\.com|andreaspriftis\.dev|www\.andreaspriftis\.com|\.run\.app/i.test(content),
      false,
      `Found non-canonical or placeholder domain in ${textFile}`
    );
    assert.equal(/dev-placeholder/i.test(content), false, `Found placeholder note in ${textFile}`);
  }

  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('<link rel="canonical" href="https://andreaspriftis.com/" />'));
  assert.ok(indexHtml.includes('<meta property="og:url" content="https://andreaspriftis.com/" />'));
  assert.ok(indexHtml.includes('<meta property="og:image" content="https://andreaspriftis.com/og/og-home.png" />'));

  const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<loc>https://andreaspriftis.com/</loc>'));
  assert.ok(sitemap.includes('<loc>https://andreaspriftis.com/projects/relaymark</loc>'));

  const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
  assert.ok(robots.includes('Sitemap: https://andreaspriftis.com/sitemap.xml'));

  const llmsFull = fs.readFileSync(path.join(publicDir, 'llms-full.txt'), 'utf8');
  assert.ok(llmsFull.includes('University of Chicago'));
  assert.ok(llmsFull.includes('Relaymark'));
  assert.ok(llmsFull.includes('AI Travel Agent'));
  assert.ok(llmsFull.includes('Relaymark is an independently developed, API-first link management platform'));
  assert.ok(llmsFull.includes('AI Travel Agent is an independently developed conversational trip planner'));
  assert.ok(llmsFull.includes('optional machine-readable convention'));

  const feed = fs.readFileSync(path.join(publicDir, 'feed.xml'), 'utf8');
  assert.ok(feed.includes('<rss version="2.0"'));
  assert.ok(feed.includes('https://andreaspriftis.com/blog/hybrid-retrieval-reranking-travel-agent'));
});

test('security hygiene: no unredacted private CV PDF, no raw import/report leaks, optimized WebP assets, safe DOM rendering, and deployment headers', () => {
  const publicFiles = collectFilesRecursive(publicDir);
  const pdfFiles = publicFiles.filter((file) => file.toLowerCase().endsWith('.pdf'));
  assert.equal(pdfFiles.length, 0, `Unexpected PDF assets found in public/: ${pdfFiles.join(', ')}`);

  const leakedImportArtifacts = publicFiles.filter((file) =>
    /(import-report|portfolio-data_)/i.test(path.basename(file))
  );
  assert.equal(
    leakedImportArtifacts.length,
    0,
    `Unexpected raw import/report files found in public/: ${leakedImportArtifacts.join(', ')}`
  );

  const portraitWebp = path.join(publicDir, 'assets/andreas-portrait.webp');
  const ecommerceWebp = path.join(publicDir, 'assets/ecommerce-preview.webp');
  assert.ok(fs.existsSync(portraitWebp), 'Missing optimized WebP portrait');
  assert.ok(fs.existsSync(ecommerceWebp), 'Missing optimized WebP ecommerce preview');
  assert.ok(fs.statSync(portraitWebp).size < 60_000, 'Portrait WebP exceeds 60 KB budget');
  assert.ok(fs.statSync(ecommerceWebp).size < 100_000, 'Ecommerce WebP exceeds 100 KB budget');

  const vercelJson = path.join(rootDir, 'vercel.json');
  assert.ok(fs.existsSync(vercelJson), 'Missing vercel.json deployment security headers');
  const vercelContent = fs.readFileSync(vercelJson, 'utf8');
  assert.ok(vercelContent.includes('X-Content-Type-Options'));
  assert.ok(vercelContent.includes('Content-Security-Policy'));

  const sourceFiles = collectFilesRecursive(srcDir).filter(
    (file) => file.endsWith('.ts') || file.endsWith('.tsx')
  );
  for (const file of sourceFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      /dangerouslySetInnerHTML|innerHTML|eval\(|new Function/.test(content),
      false,
      `Disallowed unsafe sink found in ${file}`
    );
  }
});

test('input and markdown link sanitization neutralizes unsafe schemes and header control characters', () => {
  assert.equal(getSafeMarkdownHref('javascript:alert(1)'), null);
  assert.equal(getSafeMarkdownHref('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(getSafeMarkdownHref('vbscript:msgbox(1)'), null);
  assert.equal(getSafeMarkdownHref('//evil.example.com/phish'), null);
  assert.equal(getSafeMarkdownHref('/projects/relaymark'), '/projects/relaymark');
  assert.equal(getSafeMarkdownHref('https://github.com/AndreasPr'), 'https://github.com/AndreasPr');
  assert.equal(
    getSafeMarkdownHref('mailto:andreaspriftisdev@gmail.com'),
    'mailto:andreaspriftisdev@gmail.com'
  );

  assert.equal(sanitizeSingleLineHeader('Hello\r\nBcc: evil@example.com'), 'Hello Bcc: evil@example.com');
  assert.equal(EMAIL_REGEX.test('engineer@example.com'), true);
  assert.equal(EMAIL_REGEX.test('invalid-email'), false);
});

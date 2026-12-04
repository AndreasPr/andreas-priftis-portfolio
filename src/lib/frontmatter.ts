import type { BlogPostMeta } from '@/src/data/types';

export function parseMdxFrontmatter(raw: string): {
  meta: BlogPostMeta;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!match) {
    throw new Error('Invalid MDX frontmatter block');
  }

  const frontmatterText = match[1];
  const body = match[2].trim();
  const record: Record<string, string> = {};

  for (const line of frontmatterText.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const val = line.slice(colonIdx + 1).trim();
    record[key] = val;
  }

  const related =
    record.relatedProjectSlug === 'relaymark' || record.relatedProjectSlug === 'ai-travel-agent'
      ? record.relatedProjectSlug
      : undefined;

  const status = record.status === 'draft' ? 'draft' : 'published';

  return {
    meta: {
      slug: record.slug ?? '',
      title: record.title ?? '',
      description: record.description ?? '',
      publishedAt: record.publishedAt ?? '',
      readingTime: record.readingTime ?? '',
      topic: record.topic ?? '',
      status,
      relatedProjectSlug: related,
    },
    body,
  };
}

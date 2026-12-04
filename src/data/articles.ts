import type { BlogPostMeta } from './types';
import { blogPosts } from '@/src/lib/mdx';

export const articlesIndexData: BlogPostMeta[] = blogPosts.map(
  ({ rawContent: _raw, ...meta }) => meta
);

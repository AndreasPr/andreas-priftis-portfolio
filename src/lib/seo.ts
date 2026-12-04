import { useEffect } from 'react';
import { buildRouteJsonLdGraph, resolveRouteSeo } from '@/src/data/seo';
import { resolveSiteUrl, siteConfig } from '@/src/data/siteConfig';
import { getBlogPostBySlug } from '@/src/lib/mdx';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function usePageMetadata(pathname: string) {
  useEffect(() => {
    const blogSlug = pathname.startsWith('/blog/')
      ? pathname.slice('/blog/'.length)
      : undefined;
    const blogPost = blogSlug ? getBlogPostBySlug(blogSlug) : undefined;

    const resolved = resolveRouteSeo(pathname, blogPost);
    const canonicalUrl = resolveSiteUrl(pathname);
    const ogImageUrl = resolveSiteUrl(resolved.ogImage);

    document.title = resolved.title;

    upsertLink('canonical', canonicalUrl);

    upsertMeta('name', 'description', resolved.description);
    upsertMeta('name', 'keywords', resolved.keywords.join(', '));

    upsertMeta('property', 'og:type', resolved.ogType);
    upsertMeta('property', 'og:site_name', siteConfig.siteName);
    upsertMeta('property', 'og:title', resolved.title);
    upsertMeta('property', 'og:description', resolved.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', resolved.ogImageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', resolved.title);
    upsertMeta('name', 'twitter:description', resolved.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    const scriptId = 'portfolio-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(
      buildRouteJsonLdGraph(pathname, blogPost)
    );
  }, [pathname]);
}

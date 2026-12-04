/**
 * Centralized domain and site configuration.
 *
 * Canonical production domain: https://andreaspriftis.com
 * Override via VITE_SITE_URL at build time only when targeting a staging host.
 */

export const PRODUCTION_SITE_URL = 'https://andreaspriftis.com';

function normalizeBaseUrl(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return trimmed;
}

const configuredViteUrl =
  typeof import.meta !== 'undefined' && import.meta.env
    ? normalizeBaseUrl(import.meta.env.VITE_SITE_URL as string | undefined)
    : '';

export const siteConfig = {
  siteName: 'Andreas Priftis',
  configuredBaseUrl: configuredViteUrl || PRODUCTION_SITE_URL,
  defaultOgImagePath: '/og/og-home.png',
  rssFeedPath: '/feed.xml',
  manifestPath: '/site.webmanifest',
  llmsPath: '/llms.txt',
  llmsFullPath: '/llms-full.txt',
} as const;

/**
 * Resolves the active canonical base URL:
 * 1. Explicit VITE_SITE_URL environment variable when configured.
 * 2. Canonical production domain (https://andreaspriftis.com) so preview URLs
 *    do not emit competing canonical/OG URLs.
 */
export function getCanonicalBaseUrl(): string {
  return siteConfig.configuredBaseUrl || PRODUCTION_SITE_URL;
}

export function resolveSiteUrl(path: string, explicitBaseUrl?: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base =
    explicitBaseUrl !== undefined
      ? normalizeBaseUrl(explicitBaseUrl)
      : getCanonicalBaseUrl();

  if (!base) {
    return normalizedPath;
  }
  return normalizedPath === '/' ? `${base}/` : `${base}${normalizedPath}`;
}

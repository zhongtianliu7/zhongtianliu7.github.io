import type { Locale, NavKey, PageKey } from '../i18n/types';

export const siteConfig = {
  brandName: 'MID',
  defaultLocale: 'zh' as Locale,
  copyrightYear: 2026,
  themeStorageKey: 'mid-site-theme',
  favoritesStorageKey: 'mid-fitness-favorites',
  themeColors: {
    dark: '#0B1117',
    light: '#F4F8FB',
  },
  /** Optional search engine ownership verification tokens (leave empty until verified). */
  searchVerification: {
    google: '',
    bing: '',
    baidu: '',
  },
} as const;

export const PAGE_SLUGS: Record<PageKey, string> = {
  home: '',
  about: 'about/',
  interests: 'interests/',
  explore: 'explore/',
  fitness: 'interests/fitness/',
};

export const NAV_ORDER: NavKey[] = ['home', 'about', 'interests', 'explore'];

/**
 * Joins an internal path cleanly onto Astro's configured BASE_URL,
 * ensuring compatibility with user sites (/), project subpaths (/repo/),
 * and future custom domains.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function getPagePath(page: PageKey, locale: Locale): string {
  const slug = PAGE_SLUGS[page];
  const prefix = locale === 'en' ? 'en/' : '';
  return withBase(`${prefix}${slug}`);
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'zh' ? 'en' : 'zh';
}

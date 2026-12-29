import type { APIRoute } from 'astro';
import { getPagePath, PAGE_SLUGS } from '../data/site';
import type { Locale, PageKey } from '../i18n/types';

export const prerender = true;

const LOCALES: Locale[] = ['zh', 'en'];
const FALLBACK_SITE = 'https://zhongtianliu7.github.io';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(FALLBACK_SITE);
  const pages = Object.keys(PAGE_SLUGS) as PageKey[];
  const entries: string[] = [];

  for (const page of pages) {
    const zhUrl = escapeXml(new URL(getPagePath(page, 'zh'), origin).toString());
    const enUrl = escapeXml(new URL(getPagePath(page, 'en'), origin).toString());

    for (const locale of LOCALES) {
      const loc = locale === 'zh' ? zhUrl : enUrl;
      entries.push(
        [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${zhUrl}" />`,
          '  </url>',
        ].join('\n')
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

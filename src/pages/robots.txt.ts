import type { APIRoute } from 'astro';
import { withBase } from '../data/site';

export const prerender = true;

const FALLBACK_SITE = 'https://zhongtianliu7.github.io';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(FALLBACK_SITE);
  const sitemapUrl = new URL(withBase('/sitemap.xml'), origin).toString();
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

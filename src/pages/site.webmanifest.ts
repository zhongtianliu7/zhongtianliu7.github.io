import type { APIRoute } from 'astro';
import { siteConfig, withBase } from '../data/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const manifest = {
    name: `${siteConfig.brandName} — 个人空间`,
    short_name: siteConfig.brandName,
    description: '学习、探索与生活的个人空间',
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'standalone',
    background_color: siteConfig.themeColors.dark,
    theme_color: siteConfig.themeColors.dark,
    icons: [
      {
        src: withBase('/icons/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: withBase('/icons/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  };

  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
    },
  });
};

import type { APIRoute } from 'astro';
import { withBase } from '../data/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const version = `mid-site-${Date.now().toString(36)}`;
  const basePath = withBase('/');
  const astroPrefix = withBase('/_astro/');
  const iconsPrefix = withBase('/icons/');
  const imagesPrefix = withBase('/images/');
  const swPath = withBase('/sw.js');

  const coreAssets = [
    withBase('/'),
    withBase('/about/'),
    withBase('/interests/'),
    withBase('/explore/'),
    withBase('/favicon.svg'),
    withBase('/apple-touch-icon.png'),
    withBase('/icons/icon-192.png'),
    withBase('/site.webmanifest'),
  ];

  const script = `/* MID Personal Website — Lightweight Offline Service Worker */
const CACHE_PREFIX = 'mid-site-';
const CACHE_NAME = ${JSON.stringify(version)};
const BASE_PATH = ${JSON.stringify(basePath)};
const ASTRO_PREFIX = ${JSON.stringify(astroPrefix)};
const ICONS_PREFIX = ${JSON.stringify(iconsPrefix)};
const IMAGES_PREFIX = ${JSON.stringify(imagesPrefix)};
const SW_PATH = ${JSON.stringify(swPath)};
const CORE_ASSETS = ${JSON.stringify(coreAssets)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isCacheableStatic(pathname) {
  return (
    pathname.startsWith(ASTRO_PREFIX) ||
    pathname.startsWith(ICONS_PREFIX) ||
    pathname.startsWith(IMAGES_PREFIX) ||
    pathname === BASE_PATH + 'favicon.svg' ||
    pathname === BASE_PATH + 'apple-touch-icon.png'
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(BASE_PATH) || url.pathname === SW_PATH) return;

  // Immutable hashed assets & static icons: Cache-First with network fill
  if (isCacheableStatic(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        });
      }),
    );
    return;
  }

  // HTML navigations & manifests: Network-First, fall back to offline cache (ignoring query params)
  const isNavigation =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html');

  if (isNavigation || url.pathname.endsWith('.webmanifest')) {
    const cacheKey = new Request(url.origin + url.pathname);
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(cacheKey, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (isNavigation) return caches.match(BASE_PATH, { ignoreSearch: true });
            return undefined;
          }),
        ),
    );
  }
});
`;

  return new Response(script, {
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
    },
  });
};

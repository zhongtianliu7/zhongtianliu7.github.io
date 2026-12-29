import { defineConfig } from 'astro/config';

const rawSite = process.env.SITE_URL?.trim();
const rawBase = process.env.BASE_PATH?.trim();

const site = rawSite && rawSite.length > 0 ? rawSite : 'https://zhongtianliu7.github.io';
const base = rawBase && rawBase.length > 0 ? rawBase : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    assets: '_astro',
  },
});

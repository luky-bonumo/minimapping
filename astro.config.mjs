// @ts-check
import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';
import { siteUrl } from './src/config/site.ts';

// A static one-page site. The logo image lives in src/assets and is turned into WebP at build time by Astro's own
// image service (sharp), so it is served by Vercel as a static file.
export default defineConfig({
  site: siteUrl,
  trailingSlash: 'never',
  build: { format: 'directory' },
  adapter: vercel(),
  devToolbar: { enabled: false },
});

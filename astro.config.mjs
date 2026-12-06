// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL y BASE_PATH permiten publicar la demo en GitHub Pages
// (https://usuario.github.io/repo/) y la web final en lossantanales.com sin tocar código.
const site = process.env.SITE_URL ?? 'https://lossantanales.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { format: 'directory' },
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL y BASE_PATH permiten publicar la demo en GitHub Pages
// (https://usuario.github.io/repo/) y la web final en lossantanales.com sin tocar código.
const site = process.env.SITE_URL ?? 'https://lossantanales.com';
const base = process.env.BASE_PATH ?? '/';
const to = (/** @type {string} */ path) => base.replace(/\/$/, '') + path;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // URLs de la web anterior (WordPress) → páginas nuevas, para conservar enlaces y posicionamiento.
  redirects: {
    '/el-restaurante': to('/espacios/'),
    '/carta-del-restaurante': to('/carta/'),
    '/nuestra-bodega': to('/bodega/'),
    '/eventos-y-comuniones': to('/carta/#menu-grupos'),
    '/grupos': to('/carta/#menu-grupos'),
    '/galeria': to('/espacios/'),
    '/aviso-legal-y-politica-de-cookies': to('/aviso-legal/'),
    '/quieres-trabajar-con-nosotros': to('/'),
    '/como-llegar': to('/nosotros/#como-llegar'),
  },
  // /imprimir/ son los moldes de los PDF de la carta: no van al mapa del sitio.
  integrations: [sitemap({ filter: (page) => !page.includes('/imprimir/') })],
  build: { format: 'directory' },
});

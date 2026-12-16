// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço do site: https://victorptoledo.dev, na raiz (publicado pela Cloudflare, veja wrangler.jsonc).
// Tudo que é absoluto (canonical, sitemap, robots.txt, Open Graph, JSON-LD) sai daqui.
// O workflow do GitHub Pages passa SITE_URL e BASE_PATH próprios para a cópia antiga em
// victorptoledo.github.io/meu-portfolio enquanto ela existir.
const SITE_URL = process.env.SITE_URL ?? 'https://victorptoledo.dev';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  // 'always': cada página tem um endereço só (com / no fim), igual ao canonical e ao sitemap.
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    // Página única: o CSS vai dentro do HTML, sem um pedido a mais bloqueando a primeira pintura.
    inlineStylesheets: 'always',
  },
});

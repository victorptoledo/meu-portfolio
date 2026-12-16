// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço do site. Hoje: GitHub Pages em victorptoledo.github.io/meu-portfolio.
// Para usar um domínio próprio, defina SITE_URL=https://seudominio.com.br e BASE_PATH=/
// (no workflow .github/workflows/deploy.yml) e crie public/CNAME com o domínio.
const SITE_URL = process.env.SITE_URL ?? 'https://victorptoledo.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/meu-portfolio';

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

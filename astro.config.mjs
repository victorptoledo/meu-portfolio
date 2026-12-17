// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import { WHATSAPP, MENSAGEM_WHATSAPP } from './src/data/perfil.ts';

// Endereço do site: https://victorptoledo.dev, na raiz (publicado pela Cloudflare, veja wrangler.jsonc).
// Tudo que é absoluto (canonical, sitemap, robots.txt, Open Graph, JSON-LD) sai daqui.
// O workflow do GitHub Pages passa SITE_URL e BASE_PATH próprios para a cópia antiga em
// victorptoledo.github.io/meu-portfolio enquanto ela existir.
const SITE_URL = process.env.SITE_URL ?? 'https://victorptoledo.dev';
const BASE_PATH = process.env.BASE_PATH ?? '/';

// Contagem de cliques no WhatsApp sem cookie e sem script: os botões apontam para /whatsapp,
// e a Cloudflare responde com um redirecionamento (arquivo dist/_redirects) para o wa.me.
// Cada clique vira um pedido a /whatsapp no Analytics da zona (filtrar o caminho /whatsapp).
// Só vale na raiz do domínio (Cloudflare); o README explica como ler o número.
const whatsappRedirecionado = BASE_PATH === '/' && Boolean(WHATSAPP);
const redirecionamentos = {
  name: 'redirecionamentos',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!whatsappRedirecionado) return;
      const destino = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;
      await writeFile(new URL('_redirects', dir), `/whatsapp ${destino} 302\n/whatsapp/ ${destino} 302\n`);
    },
  },
};

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  // 'always': cada página tem um endereço só (com / no fim), igual ao canonical e ao sitemap.
  trailingSlash: 'always',
  // Sites de exemplo (src/pages/modelos/) ficam fora do sitemap e têm noindex: conteúdo fictício.
  // Propostas para clientes (src/pages/propostas/) também: são páginas não listadas.
  integrations: [
    sitemap({ filter: (pagina) => !pagina.includes('/modelos/') && !pagina.includes('/propostas/') }),
    redirecionamentos,
  ],
  build: {
    // Página única: o CSS vai dentro do HTML, sem um pedido a mais bloqueando a primeira pintura.
    inlineStylesheets: 'always',
  },
});

import type { APIRoute } from 'astro';

// robots.txt com o endereço do sitemap montado a partir de site + base.
// Atenção: o Google só lê o robots.txt na raiz do domínio. Em victorptoledo.github.io/meu-portfolio
// este arquivo não é lido (a raiz é de outro repositório); passa a valer com domínio próprio.
// Até lá, o sitemap é enviado à mão no Google Search Console.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = new URL(`${base}/sitemap-index.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

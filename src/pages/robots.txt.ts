import type { APIRoute } from 'astro';

// robots.txt com o endereço do sitemap montado a partir de site + base.
// O Google só lê o robots.txt na raiz do domínio: vale em victorptoledo.dev/robots.txt.
// Na cópia antiga em victorptoledo.github.io/meu-portfolio ele não é lido.
// /whatsapp só redireciona para o WhatsApp (conta cliques): robôs ficam fora para não inflar a conta.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = new URL(`${base}/sitemap-index.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\nDisallow: ${base}/whatsapp\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

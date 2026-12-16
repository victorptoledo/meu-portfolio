import { WHATSAPP, MENSAGEM_WHATSAPP } from '../data/perfil';

// No site publicado na raiz, o botão passa por /whatsapp para a Cloudflare contar o clique
// (sem cookie, veja astro.config.mjs). No npm run dev não existe esse redirecionamento.
export const WHATSAPP_CONTADO = import.meta.env.PROD && import.meta.env.BASE_URL === '/';
export const LINK_WHATSAPP = WHATSAPP_CONTADO
  ? '/whatsapp'
  : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;

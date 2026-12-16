// Sites de exemplo (src/pages/modelos/) mostrados na seção "Modelos de site" da página inicial.
// Conteúdo fictício: as páginas têm noindex e ficam fora do sitemap (astro.config.mjs).
// Linkar daqui não muda isso: o noindex está em cada página.
import type { ImageMetadata } from 'astro';
import esteticista from '../assets/modelos/esteticista.jpg';
import lojaOnline from '../assets/modelos/loja-online.jpg';

export interface ModeloSite {
  nome: string;
  segmento: string;
  texto: string;
  href: string;
  imagem: ImageMetadata;
  alt: string;
}

export const MODELOS: ModeloSite[] = [
  {
    nome: 'Estúdio Alecrim',
    segmento: 'Estética facial e corporal',
    texto:
      'Site para quem atende com hora marcada: tratamentos com duração, horários livres na semana, perguntas frequentes e botão de WhatsApp.',
    href: '/modelos/esteticista/',
    imagem: esteticista,
    alt: 'Topo do site de exemplo do Estúdio Alecrim, em tons de verde e bege',
  },
  {
    nome: 'Ponto Listrado',
    segmento: 'Loja online de meias',
    texto:
      'Loja para pequeno negócio: vitrine com filtro, carrinho, cálculo de frete e política de troca. O pagamento é simulado.',
    href: '/modelos/loja-online/',
    imagem: lojaOnline,
    alt: 'Topo do site de exemplo da loja Ponto Listrado, com letras grandes e faixas laranja e azul',
  },
];

export const AVISO_MODELOS =
  'Os dois negócios não existem: nomes, endereços, preços e depoimentos são inventados, para você ver como o seu site pode ficar.';

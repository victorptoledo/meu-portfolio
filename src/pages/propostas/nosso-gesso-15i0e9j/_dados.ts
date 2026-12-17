// Dados comuns aos cinco modelos da proposta para a Nosso Gesso. O "_" no nome deixa o
// arquivo fora das rotas do Astro. Para tirar a proposta do ar: apagar a pasta inteira
// (src/pages/propostas/nosso-gesso-15i0e9j/) e mergear.
//
// Só dados públicos da empresa, conferidos no site dela em 2026-12-17: nome, serviços,
// categorias da loja, endereço, telefone fixo e e-mail. Sem logo, fotos, texto copiado,
// depoimentos ou números inventados. O WhatsApp fica "a confirmar": o site atual mostra
// dois celulares diferentes.

export const EMPRESA = {
  nome: 'Nosso Gesso',
  endereco: 'Av. Sapopemba, 129, Água Rasa, São Paulo',
  enderecoCurto: 'Av. Sapopemba, 129, Água Rasa',
  telefone: '(11) 2028-1260',
  telefoneLink: 'tel:+551120281260',
  email: 'nossogesso@gmail.com',
};

export const AVISO_WHATS =
  'Proposta de conceito: no site de verdade, este botão abre o WhatsApp da Nosso Gesso com a mensagem pronta. O número ainda será confirmado com a empresa, então nada é enviado daqui.';

// Serviços que a empresa já oferece. Textos curtos escritos para a proposta.
export const SERVICOS = [
  { nome: 'Forro de gesso', curto: 'Teto liso que esconde fiação e recebe luminárias embutidas.' },
  { nome: 'Sanca', curto: 'Rebaixo no contorno, aberto para luz indireta ou fechado com spots.' },
  { nome: 'Molduras', curto: 'Acabamento no encontro do teto com a parede.' },
  { nome: 'Painel 3D', curto: 'Placas com relevo para marcar uma parede.' },
  { nome: 'Forro drywall', curto: 'Chapas sobre perfis metálicos, montagem a seco.' },
  { nome: 'Divisória drywall', curto: 'Parede leve para dividir um ambiente sem quebra-quebra.' },
];

// Categorias que a loja já mostra no site atual. Os itens são exemplos genéricos, para a
// empresa trocar pela lista real.
export const LOJA = [
  { nome: 'Gesso', itens: ['Placa de gesso', 'Gesso em pó', 'Cola de gesso'] },
  { nome: 'Drywall', itens: ['Chapa de drywall', 'Perfil montante', 'Perfil guia', 'Parafuso', 'Fita'] },
  { nome: 'Molduras', itens: ['Moldura para teto', 'Moldura para parede'] },
  { nome: 'Acessórios', itens: ['Espátula', 'Desempenadeira', 'Serrote de gesso'] },
];

export const CODIGO = 'nosso-gesso-15i0e9j';

export interface ModeloProposta {
  n: number;
  nome: string;
  ideia: string;
  paraQuem: string;
  fontes: string;
}

export const MODELOS: ModeloProposta[] = [
  {
    n: 1,
    nome: 'Balcão',
    ideia: 'A página abre com duas portas: quem vai reformar e quem é gesseiro. Cada um segue para o seu balcão.',
    paraQuem: 'Separar logo de cara o cliente da obra do cliente da loja.',
    fontes: 'Bricolage Grotesque e Atkinson Hyperlegible Next',
  },
  {
    n: 2,
    nome: 'Prancha',
    ideia: 'O site inteiro é uma folha de projeto: perfis de teto em corte, obras com legenda e um pedido que calcula a área.',
    paraQuem: 'Passar a ideia de trabalho técnico, medido antes de começar.',
    fontes: 'Archivo e Red Hat Mono',
  },
  {
    n: 3,
    nome: 'Vitrine',
    ideia: 'Fotos grandes de antes e depois, com um comparador que se arrasta. Tipografia enorme e pouca explicação.',
    paraQuem: 'Quando a empresa tiver boas fotos das obras para mostrar.',
    fontes: 'Anton e Barlow',
  },
  {
    n: 4,
    nome: 'Depósito',
    ideia: 'A loja vem primeiro: busca, categorias e uma lista de material que vira mensagem com as quantidades.',
    paraQuem: 'Gesseiros e quem compra o próprio material, que voltam sempre.',
    fontes: 'Public Sans',
  },
  {
    n: 5,
    nome: 'Passo a passo',
    ideia: 'Um orçamento guiado em quatro perguntas logo no topo e a obra explicada numa linha do tempo.',
    paraQuem: 'Quem nunca fez forro e não sabe por onde começar.',
    fontes: 'Lexend',
  },
];

// Navegação da faixa: links relativos (cada modelo mora em .../modelo-N/), funcionam com
// qualquer caminho base.
export const navModelo = (n: number) => ({
  n,
  total: MODELOS.length,
  indice: '../',
  anterior: n > 1 ? `../modelo-${n - 1}/` : undefined,
  proximo: n < MODELOS.length ? `../modelo-${n + 1}/` : undefined,
});

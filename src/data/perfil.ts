// Dados pessoais e textos da página num lugar só.

export const NOME = 'Victor Toledo';
export const CARGO = 'Desenvolvedor full stack';
export const STACK_CURTA = 'Java/Spring Boot + React';
export const EMAIL = 'victorptoledo@protonmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/victor-toledo-dev/';
export const GITHUB = 'https://github.com/victorptoledo';

// Quando tiver a foto, coloque o arquivo em src/assets/ e importe aqui, por exemplo:
// import foto from '../assets/victor-toledo.jpg'; export const FOTO = foto;
// Enquanto for undefined, o topo mostra o logo no lugar da foto.
export const FOTO: ImageMetadata | undefined = undefined;

export const TITULO_PAGINA = 'Victor Toledo | Desenvolvedor full stack Java/Spring Boot + React';
export const DESCRICAO =
  'Desenvolvedor full stack com mais de 7 anos de experiência, quase todos no setor financeiro. Sites rápidos, APIs em Java/Spring Boot e sistemas web em React.';

export const APRESENTACAO =
  'Desenvolvo sites, APIs e sistemas web de ponta a ponta. São mais de 7 anos de experiência, quase todos no setor financeiro, com Java e Spring Boot no back end e React e TypeScript no front end.';

export const DESTAQUES = [
  { valor: '7+ anos', rotulo: 'de experiência em desenvolvimento' },
  { valor: 'Pagamentos', rotulo: 'PIX, captura de cartão e e-commerce' },
  { valor: 'FIAP', rotulo: 'pós em Arquitetura e Desenvolvimento Java' },
];

export const ENTREGAS = [
  {
    titulo: 'Sites e landing pages',
    texto:
      'Páginas rápidas e responsivas, prontas para o Google, com aviso de cookies (LGPD), medição de contatos e hospedagem de baixo custo.',
    tags: ['Astro', 'TypeScript', 'SEO', 'Cloudflare'],
  },
  {
    titulo: 'APIs e back end',
    texto:
      'APIs REST em Java e Spring Boot, integrações com outros sistemas, filas de mensagens e bancos relacionais e não relacionais.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'RabbitMQ'],
  },
  {
    titulo: 'Sistemas web',
    texto:
      'Painéis e áreas internas em React e TypeScript, ligados à sua API, com deploy em contêiner quando o projeto pede.',
    tags: ['React', 'TypeScript', 'Docker', 'Kubernetes'],
  },
];

export const TRAJETORIA = [
  'APIs de PIX no lançamento do sistema, na Wipro.',
  'Integração de PIX para pessoa jurídica do Bradesco, pela 7COMm.',
  'Desde 2021 na Getnet, em captura de cartão e e-commerce, onde também fui líder de suporte.',
];

export const STACK = [
  'Java',
  'Spring Boot',
  'APIs REST',
  'React',
  'TypeScript',
  'Astro',
  'PostgreSQL',
  'Oracle',
  'MongoDB',
  'RabbitMQ',
  'Docker',
  'Kubernetes',
];

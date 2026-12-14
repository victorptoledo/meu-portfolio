// Dados pessoais e textos da página num lugar só.

export const NOME = 'Victor Toledo';
export const CARGO = 'Desenvolvedor web';
export const STACK_CURTA = 'sites e sistemas';
export const EMAIL = 'victorptoledo@protonmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/victor-toledo-dev/';
export const GITHUB = 'https://github.com/victorptoledo';

// WhatsApp: só dígitos, no formato 55DDDNÚMERO (sem +, espaço ou traço).
// Se ficar vazio, o botão some e a frase do contato deixa de citar o WhatsApp.
export const WHATSAPP = '5511982342568';
// Mensagem que já vem escrita quando a pessoa abre a conversa.
export const MENSAGEM_WHATSAPP =
  'Olá, Victor! Vi seu portfólio e gostaria de conversar sobre um site para o meu negócio.';

// Quando tiver a foto, coloque o arquivo em src/assets/ e importe aqui, por exemplo:
// import foto from '../assets/victor-toledo.jpg'; export const FOTO = foto;
// Enquanto for undefined, o topo mostra o logo no lugar da foto.
export const FOTO: ImageMetadata | undefined = undefined;

export const TITULO_PAGINA = 'Criação de sites profissionais | Victor Toledo';
export const DESCRICAO =
  'Sou o Victor, desenvolvedor web com mais de 7 anos de experiência, quase todos no setor financeiro. Faço sites profissionais e sistemas para o seu negócio.';

export const ALT_IMAGEM_OG =
  'Logo com a letra v entre chaves, o nome Victor Toledo, o cargo Desenvolvedor web e a frase: Crio o site do seu negócio e deixo no ar.';

export const APRESENTACAO =
  'Sou o Victor e tenho mais de 7 anos de experiência, quase todos no setor financeiro. Cuido de cada projeto do começo ao fim.';

export const DESTAQUES = [
  { valor: '7+ anos', rotulo: 'de experiência criando sistemas e sites' },
  { valor: 'Pagamentos', rotulo: 'PIX, cartão e lojas virtuais' },
  { valor: 'Pós-graduação', rotulo: 'em Arquitetura e Desenvolvimento Java, pela FIAP' },
];

export const ENTREGAS = [
  {
    titulo: 'Site para o seu negócio',
    texto:
      'Um site que abre bem no celular e no computador, organizado para o Google listar nas buscas. Inclui aviso de cookies e a contagem de quantas pessoas clicam para falar com você.',
    tags: ['Celular', 'Google', 'Aviso de cookies', 'Contagem de contatos'],
  },
  {
    titulo: 'Sistemas e integrações',
    texto:
      'A parte que o visitante não vê: cadastros, ligação com outros sistemas e tarefas que o sistema faz sozinho, com tudo guardado em banco de dados.',
    tags: ['Integrações', 'Banco de dados', 'Java'],
  },
  {
    titulo: 'Painéis e áreas internas',
    texto:
      'Telas para você ou sua equipe cadastrar, consultar e acompanhar informações pelo navegador, ligadas ao sistema que guarda os dados.',
    tags: ['Painel', 'Cadastros', 'Consultas'],
  },
];

export const TRAJETORIA = [
  'Na Wipro, trabalhei nas APIs de PIX no lançamento do sistema.',
  'Pela 7COMm, trabalhei na integração de PIX para empresas (pessoa jurídica) do Bradesco.',
  'Desde 2021 na Getnet, com pagamentos por cartão e em lojas virtuais, onde também fui líder de suporte.',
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

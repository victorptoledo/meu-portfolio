// Dados pessoais e textos da página num lugar só.

export const NOME = 'Victor Toledo';
export const CARGO = 'Desenvolvedor web';
export const STACK_CURTA = 'sites e sistemas';
// contato@ encaminha para o Proton pelo Email Routing da Cloudflare (vault D017).
export const EMAIL = 'contato@victorptoledo.dev';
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

export const TITULO_PAGINA = 'Criação de sites e sistemas web | Victor Toledo';
// Descrição curta (cerca de 100 caracteres) para caber inteira na prévia do WhatsApp.
export const DESCRICAO =
  'Planejo, construo e publico o site ou o sistema web do seu negócio. Mais de 7 anos de experiência.';

// Código de verificação do Google Search Console (método "Tag HTML"): só o valor de content,
// por exemplo 'AbC123...'. Vazio = a tag não é gerada. Não é segredo; pode ficar no código.
export const GOOGLE_VERIFICACAO = '';

export const ALT_IMAGEM_OG =
  'Logo com a letra v entre chaves, o nome Victor Toledo, o cargo Desenvolvedor web e a frase: Faço sites e sistemas web para o seu negócio.';

export const APRESENTACAO =
  'Sou o Victor. Planejo, construo e publico o seu site. São mais de 7 anos de experiência, quase todos no setor financeiro.';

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

// Etapas do trabalho, na seção "Como funciona". Só o que acontece de fato em todo projeto.
export const ETAPAS = [
  {
    titulo: 'Conversa',
    texto:
      'Você me conta o que faz, quem quer atender e o que o site precisa ter. Eu pergunto o que faltar.',
  },
  {
    titulo: 'Proposta',
    texto: 'Mando por escrito o que entra no site, o prazo e o valor, antes de começar.',
  },
  {
    titulo: 'Prévia',
    texto: 'Você vê o site funcionando num endereço de teste e pede ajustes antes de ele ir ao ar.',
  },
  {
    titulo: 'No ar',
    texto: 'Publico no seu endereço, envio o mapa do site ao Google e deixo os botões de contato funcionando.',
  },
];

// Sem nome de empresa empregadora nem de cliente de consultoria (pedido do Victor, 2026-12-16).
export const TRAJETORIA = [
  'Por consultorias, trabalhei nas APIs de PIX de um grande banco brasileiro: primeiro no lançamento do sistema, depois na integração de PIX para empresas (pessoa jurídica).',
  'Desde 2021 numa empresa de meios de pagamento, com pagamentos por cartão e em lojas virtuais, onde também fui líder de suporte.',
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

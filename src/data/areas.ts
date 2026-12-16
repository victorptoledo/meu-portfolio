// Páginas por área (SEO por serviço e público): uma rota cada, em src/pages/[area].astro.
// Atendimento: Brasil todo, pela internet, a partir de São Paulo (Victor, 2026-12-16).
// Sem Perfil da Empresa no Google: o Google não aceita negócio só online.
// Regras de texto: as mesmas do resto do site (skill conteudo-portfolio): sem custo, sem número
// sem fonte, sem nome de empresa empregadora, sem telefone além do WhatsApp do Victor.

export interface Item {
  titulo: string;
  texto: string;
}

export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export interface PaginaArea {
  slug: string;
  // Nome no rodapé e na lista da página inicial.
  nomeCurto: string;
  // <title> e description: o que aparece no resultado do Google.
  titulo: string;
  descricao: string;
  h1: string;
  intro: string;
  // Para o JSON-LD (Service.audience).
  publico: string;
  itensTitulo: string;
  itens: Item[];
  cuidadosTitulo: string;
  cuidados: string[];
  cuidadosLista?: string[];
  // Link de fonte dos cuidados (texto e endereço), quando houver.
  cuidadosFonte?: { texto: string; url: string };
  perguntas: Pergunta[];
  // Case da coleção src/content/cases mostrado como exemplo.
  caseId: string;
  caseTitulo: string;
  // Site de exemplo (src/pages/modelos/), com conteúdo fictício e fora do Google.
  modelo?: { href: string; titulo: string; texto: string };
}

const AGENDA: Item = {
  titulo: 'Agenda online',
  texto:
    'O paciente escolhe um horário livre na sua agenda sem precisar trocar mensagens. Uso a página de agendamento do Google Agenda, ligada aos botões do site.',
};

const WHATSAPP_ITEM: Item = {
  titulo: 'WhatsApp com mensagem pronta',
  texto:
    'O botão abre a conversa com você com uma frase inicial já escrita, e o site conta quantas pessoas clicaram, sem identificar ninguém.',
};

const CELULAR: Item = {
  titulo: 'Rápido no celular',
  texto:
    'Cada foto existe em vários tamanhos, e o celular baixa só a que cabe na tela. A página abre rápido mesmo com internet fraca.',
};

const OUTRAS_CIDADES: Pergunta = {
  pergunta: 'Você atende quem é de outra cidade?',
  resposta:
    'Atendo. Sou de São Paulo e faço tudo pela internet: a conversa é pelo WhatsApp ou por e-mail, a proposta vai por escrito e você vê o site funcionando num endereço de teste antes de ele ir ao ar.',
};

const VALOR: Pergunta = {
  pergunta: 'Quanto custa?',
  resposta:
    'Depende do que entra no site, por exemplo agenda online ou mais de uma página. Depois da primeira conversa, mando por escrito o que entra, o prazo e o valor, antes de começar.',
};

const TROCAR_SITE: Pergunta = {
  pergunta: 'Já tenho um site. Dá para trocar sem sair do ar?',
  resposta:
    'Dá. No site da psicóloga Natália, troquei o site antigo pelo novo no mesmo endereço sem tirar o site do ar, e deixei anotado o caminho de volta, caso algo desse errado.',
};

export const PAGINAS_AREA: PaginaArea[] = [
  {
    slug: 'sites-para-psicologos',
    nomeCurto: 'Psicólogos',
    titulo: 'Site para psicólogos e psicólogas | Victor Toledo',
    descricao:
      'Faço o site do seu consultório de psicologia: agenda online, WhatsApp e texto que respeita as regras de publicidade da profissão.',
    h1: 'Site para psicólogas e psicólogos',
    intro:
      'Faço o site do seu consultório, presencial ou online: uma página clara para quem procura atendimento, com seu nome e seu CRP à vista, agenda online e botão de WhatsApp. Sou de São Paulo e atendo profissionais de todo o Brasil pela internet.',
    publico: 'Psicólogas e psicólogos',
    itensTitulo: 'O que entra no seu site',
    itens: [
      {
        titulo: 'Nome e CRP no topo',
        texto:
          'O Código de Ética pede seu nome completo e o número do CRP em toda divulgação. Os dois aparecem logo no início da página, junto com a sua abordagem e o público que você atende.',
      },
      AGENDA,
      WHATSAPP_ITEM,
      {
        titulo: 'Fácil de achar no Google',
        texto:
          'Títulos e textos com as palavras que as pessoas usam para procurar atendimento: psicólogo, a sua abordagem, atendimento online ou a sua cidade. Quando o site vai ao ar, envio o mapa do site ao Google.',
      },
      {
        titulo: 'Privacidade',
        texto:
          'Aviso de cookies e política de privacidade. O site não pede dados de saúde em formulário: o primeiro contato vai direto para você, pelo WhatsApp ou pela agenda.',
      },
      CELULAR,
    ],
    cuidadosTitulo: 'O que fica fora do texto',
    cuidados: [
      'O artigo 20 do Código de Ética Profissional do Psicólogo limita o que a divulgação pode dizer. Escrevo o texto com você seguindo essas regras, e nada vai ao ar sem a sua aprovação. Por isso o site não tem:',
    ],
    cuidadosLista: [
      'preço usado como chamariz, como desconto, pacote ou promoção;',
      'promessa ou previsão de resultado do tratamento;',
      'depoimento de paciente ou qualquer informação que identifique alguém atendido;',
      'título que você não tem, como "Dra." sem doutorado.',
    ],
    cuidadosFonte: {
      texto: 'Código de Ética Profissional do Psicólogo, no site do CFP',
      url: 'https://site.cfp.org.br/legislacao/codigo-de-etica-psicologia/',
    },
    perguntas: [
      OUTRAS_CIDADES,
      TROCAR_SITE,
      {
        pergunta: 'Atendo só online. O site serve para mim?',
        resposta:
          'Serve. O texto fala do atendimento online, a agenda mostra os horários livres e o paciente marca de onde estiver.',
      },
      VALOR,
    ],
    caseId: 'nat-psicologia',
    caseTitulo: 'Um site de psicóloga que fiz',
  },
  {
    slug: 'sites-para-profissionais-de-saude',
    nomeCurto: 'Profissionais de saúde',
    titulo: 'Site para profissionais de saúde | Victor Toledo',
    descricao:
      'Site para nutricionistas, fisioterapeutas, fonoaudiólogos e outros profissionais de saúde: agenda online, WhatsApp e Google.',
    h1: 'Site para nutricionistas, fisioterapeutas e outros profissionais de saúde',
    intro:
      'Faço o site de quem atende pacientes no consultório, em casa ou online: nutricionistas, fisioterapeutas, fonoaudiólogos, terapeutas ocupacionais e outras áreas da saúde. A página explica o que você faz e para quem, e leva o paciente direto para a agenda ou para o WhatsApp. Sou de São Paulo e atendo profissionais de todo o Brasil pela internet.',
    publico: 'Profissionais de saúde',
    itensTitulo: 'O que entra no seu site',
    itens: [
      {
        titulo: 'Registro do conselho à vista',
        texto:
          'Seu nome e o número do registro no seu conselho profissional aparecem no início da página, junto com a sua especialidade e o público que você atende.',
      },
      AGENDA,
      WHATSAPP_ITEM,
      {
        titulo: 'Fácil de achar no Google',
        texto:
          'Títulos e textos com as palavras que os pacientes usam para procurar: a sua profissão, a sua especialidade, atendimento online ou a sua cidade. Quando o site vai ao ar, envio o mapa do site ao Google.',
      },
      {
        titulo: 'Locais e horários',
        texto:
          'Se você atende em mais de um lugar, cada local aparece com endereço, dias de atendimento e um link para o mapa.',
      },
      CELULAR,
    ],
    cuidadosTitulo: 'Regras do seu conselho',
    cuidados: [
      'Cada conselho profissional tem regras próprias de publicidade, por exemplo sobre preço, fotos de pacientes e promessa de resultado. Antes de escrever, leio com você as regras do seu conselho, e o texto só vai ao ar depois da sua aprovação.',
      'O site também tem aviso de cookies e política de privacidade, e não pede dados de saúde em formulário: o primeiro contato vai direto para você.',
    ],
    perguntas: [
      OUTRAS_CIDADES,
      TROCAR_SITE,
      {
        pergunta: 'Já tenho Instagram. Preciso de site?',
        resposta:
          'O Instagram mostra o dia a dia. O site é o endereço que aparece no Google quando alguém procura pela sua especialidade, e junta num lugar só quem você é, onde atende e como marcar.',
      },
      VALOR,
    ],
    caseId: 'nat-psicologia',
    caseTitulo: 'Um site de saúde que fiz',
    modelo: {
      href: '/modelos/esteticista/',
      titulo: 'Um site de exemplo: estúdio de estética',
      texto:
        'Montei um site completo para um estúdio de estética que não existe, para você ver como o seu pode ficar: tratamentos, agenda, perguntas e botão de WhatsApp. Nomes, endereço e depoimentos são inventados.',
    },
  },
  {
    slug: 'sites-para-pequenos-negocios',
    nomeCurto: 'Pequenos negócios',
    titulo: 'Site para pequenos negócios e autônomos | Victor Toledo',
    descricao:
      'Site para pequeno negócio ou profissional autônomo: abre bem no celular, aparece no Google e leva o cliente ao WhatsApp.',
    h1: 'Site para pequenos negócios e profissionais autônomos',
    intro:
      'Faço o site de quem vende um serviço ou recebe clientes: escritórios, prestadores de serviço, lojas, restaurantes e quem trabalha por conta própria. Uma página que diz o que você faz, onde e como falar com você. Sou de São Paulo e atendo clientes de todo o Brasil pela internet.',
    publico: 'Pequenos negócios e profissionais autônomos',
    itensTitulo: 'O que entra no seu site',
    itens: [
      {
        titulo: 'O que você faz, em poucas linhas',
        texto:
          'Quem chega ao site entende em segundos o que você oferece e para quem. Escrevo o texto a partir da nossa conversa, e você aprova antes de ir ao ar.',
      },
      {
        titulo: 'Serviços, produtos ou cardápio',
        texto:
          'A lista do que você vende, organizada para ler no celular. Você me manda as informações e eu monto a página.',
      },
      {
        titulo: 'Endereço, horário e mapa',
        texto:
          'Se você recebe clientes, o endereço, o horário de funcionamento e um link para o mapa ficam fáceis de achar.',
      },
      WHATSAPP_ITEM,
      {
        titulo: 'Fácil de achar no Google',
        texto:
          'Títulos e textos com as palavras que os clientes usam para procurar o seu serviço. Quando o site vai ao ar, envio o mapa do site ao Google.',
      },
      CELULAR,
    ],
    cuidadosTitulo: 'Site e Perfil da Empresa no Google',
    cuidados: [
      'Se você recebe clientes num endereço ou vai até eles, vale ter também o Perfil da Empresa no Google, o cartão com mapa, horário e avaliações que aparece nas buscas. Posso criar o perfil com você e ligá-lo ao site.',
    ],
    perguntas: [
      OUTRAS_CIDADES,
      {
        pergunta: 'Já tenho Instagram. Preciso de site?',
        resposta:
          'O Instagram mostra o dia a dia. O site é o endereço que aparece no Google quando alguém procura pelo seu serviço, e junta num lugar só o que você faz, onde fica e como falar com você.',
      },
      {
        pergunta: 'Já tenho um site. Dá para trocar sem sair do ar?',
        resposta:
          'Dá. Já troquei um site antigo por um novo no mesmo endereço sem tirar o site do ar, e deixei anotado o caminho de volta, caso algo desse errado.',
      },
      VALOR,
    ],
    caseId: 'nat-psicologia',
    caseTitulo: 'Um site que fiz',
    modelo: {
      href: '/modelos/loja-online/',
      titulo: 'Um site de exemplo: loja online',
      texto:
        'Montei uma loja online de meias que não existe, para você ver como a sua pode ficar: vitrine com filtro, carrinho, frete e política de troca. O pagamento é simulado, e nomes, preços e depoimentos são inventados.',
    },
  },
];

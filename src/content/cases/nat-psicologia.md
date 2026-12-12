---
titulo: Site de psicologia para Natália
cliente: Natália Toledo, psicóloga clínica
resumo: Site novo para uma psicóloga clínica que atende online, feito em Astro, rápido, com agendamento online e dentro das regras da LGPD e do Conselho Federal de Psicologia.
link: https://natpsicologia.com
linkTexto: natpsicologia.com
ano: 2026
ordem: 1
stack: [Astro, TypeScript, CSS, Cloudflare Pages, Google Tag Manager, Search Console]
numeros:
  - valor: '100'
    rotulo: em acessibilidade no Lighthouse
  - valor: '100'
    rotulo: em SEO no Lighthouse
fonteNumeros: Lighthouse, modo celular, no código publicado, em 12/12/2026.
imagens:
  desktop: ./nat-psicologia/desktop.jpg
  mobile: ./nat-psicologia/mobile.jpg
  alt: Página inicial do site da psicóloga Natália Toledo
---

## O problema

O site antigo rodava em WordPress com um construtor de páginas. A psicóloga queria um site próprio, mais leve e rápido, sem perder o domínio, a posição no Google e o contato por WhatsApp, e que seguisse as regras do Conselho Federal de Psicologia (CFP) e a LGPD.

## A solução

Um site novo de página única em **Astro**, gerado como arquivos estáticos e hospedado no **Cloudflare Pages**, com publicação automática a cada alteração no repositório. A troca de servidor foi feita sem tirar o site do ar e com o caminho de volta documentado. Depois do site novo, vieram a agenda online (página de agendamento do Google Agenda ligada aos botões do site) e a medição dos contatos.

## Decisões técnicas

- **LGPD:** aviso de cookies próprio. O Google Tag Manager carrega com o consentimento negado (Consent Mode v2) e só grava cookies de medição e anúncios depois do "Aceitar". Política de privacidade com uma seção para cada ferramenta usada.
- **Fotos otimizadas:** as fotos passam pelo `astro:assets`, que gera versões em AVIF e WebP em vários tamanhos. O navegador baixa só a que cabe na tela.
- **Regras do CFP:** sem valor da sessão, sem depoimentos e sem promessas de resultado no site. A titulação aparece como "formação em TCC" até o título de especialista ser registrado no conselho.
- **SEO:** títulos com os termos que os pacientes buscam, dados estruturados, sitemap enviado ao Search Console e redirecionamento do `www` para o domínio principal, mantendo os parâmetros dos anúncios.
- **Medição:** cliques no WhatsApp e na agenda viram conversões no Google Ads, pelo Tag Manager.
- **Segurança e fluxo:** cabeçalhos HTTP de segurança (HSTS, bloqueio de iframe, permissões do navegador) e git flow com prévia de cada mudança antes de ir ao ar.

## Resultado

O site novo está no ar em [natpsicologia.com](https://natpsicologia.com) desde dezembro de 2026, com identidade visual nova, agendamento online e medição dos contatos que chegam pelo site.

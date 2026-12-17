# meu-portfolio

Portfólio de Victor Toledo, desenvolvedor full stack (Java/Spring Boot + React). Página única em português, feita em [Astro](https://astro.build).

No ar em: https://victorptoledo.dev/

## Rodar localmente
Precisa de Node 22.12 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # gera o site estático em dist/
npm run preview  # serve o dist/
```

## Onde mexer
- `src/data/perfil.ts`: nome, textos do topo, serviços, experiência, stack, e-mail e links. A experiência não cita nome de empresa empregadora nem de cliente de consultoria. A foto também entra aqui (`FOTO`).
- WhatsApp, também em `src/data/perfil.ts`: o número vai em `WHATSAPP`, só dígitos no formato 55DDDNÚMERO (por exemplo `5511999999999`). Vazio, o botão some e a frase do contato deixa de citar o WhatsApp. A mensagem pronta fica em `MENSAGEM_WHATSAPP`.
- `src/data/areas.ts`: páginas por área (`/sites-para-psicologos/`, `/sites-para-profissionais-de-saude/`, `/sites-para-pequenos-negocios/`). Cada item do array vira uma página pelo `src/pages/[area].astro`, entra no sitemap, no rodapé e na lista "Sites por área" da página inicial. Para criar outra, acrescente um item com `slug` novo; o case de exemplo (`caseId`) precisa existir e não ser rascunho.
- `src/components/`: cabeçalho (`Topo`), "Como funciona" (`Etapas`), `Contato` e `Rodape`, usados em todas as páginas.
- `src/content/cases/`: um arquivo Markdown por case, com as imagens numa pasta de mesmo nome.
- `src/components/Logo.astro` e `public/favicon.svg`: logo (chaves com o v).
- `src/pages/index.astro`: a página e os estilos das seções. `src/styles/global.css`: cores e estilos gerais (modo claro e escuro).

## Como acrescentar um case
1. Copie `src/content/cases/nat-psicologia.md` para `src/content/cases/<nome-do-case>.md`.
2. Crie a pasta `src/content/cases/<nome-do-case>/` com um print de computador (`desktop.jpg`, 1440 x 900 ou maior) e, se quiser, um de celular (`mobile.jpg`).
3. Preencha o cabeçalho: `titulo`, `cliente`, `resumo`, `ano`, `stack`, `imagens` e, se houver, `link`, `numeros` (só números reais, com a fonte em `fonteNumeros`) e `ordem` (menor aparece primeiro).
4. Escreva o texto com as seções `#### O problema`, `#### A solução`, `#### Decisões técnicas` e `#### Resultado` (quatro `#`: na página elas ficam abaixo do título do case, que é h3; o build falha se usar `##` ou `###`).
5. Use `rascunho: true` para esconder o case enquanto ele não está pronto.

O Astro confere o cabeçalho no build: se faltar um campo obrigatório, o build falha dizendo qual.

## Propostas para clientes (páginas não listadas)
Exemplos navegáveis feitos para mostrar a um possível cliente, em `src/pages/propostas/`, com a casca `src/layouts/Proposta.astro` (faixa "Proposta de conceito... Não é o site oficial", tema claro/escuro, aviso dos botões de exemplo).
- Endereço com código aleatório no nome do arquivo ou da pasta, para ninguém achar por tentativa. Proposta com vários modelos vira uma pasta: `nosso-gesso-15i0e9j/index.astro` é o índice (`/propostas/nosso-gesso-15i0e9j/`) e `modelo-1.astro` a `modelo-5.astro` são os modelos; arquivos com `_` no começo (`_dados.ts`, `_previas/`) não viram página.
- Fora do Google: `noindex, nofollow` no HTML e no cabeçalho `X-Robots-Tag` (`public/_headers`), fora do sitemap (filtro no `astro.config.mjs`) e sem link a partir do portfólio. O `robots.txt` não bloqueia a pasta de propósito: bloqueada, o Google não leria o noindex.
- Só dados públicos da empresa; nada de logo, fotos, textos copiados do site dela, depoimentos ou números inventados. O que falta fica marcado como exemplo ou "a confirmar".
- **Tirar uma proposta do ar** (se o dono não quiser): apagar o arquivo ou a pasta dela em `src/pages/propostas/` e mergear no `master`. A Cloudflare publica em um ou dois minutos e o endereço passa a dar 404. Para trocar o endereço sem apagar, renomear o arquivo com outro código.

## Publicação
O site principal fica na Cloudflare, em https://victorptoledo.dev/ (na raiz, sem subpasta). A Cloudflare acompanha o `master`: cada push roda `npm run build` e `npx wrangler deploy`, que sobe a pasta `dist` conforme o `wrangler.jsonc`. Endereço do site e caminho base saem do `astro.config.mjs` (`SITE_URL` e `BASE_PATH`, padrão `https://victorptoledo.dev` e `/`).

O workflow `.github/workflows/deploy.yml` mantém a cópia antiga em https://victorptoledo.github.io/meu-portfolio/. Com a variável de repositório `DOMINIO_NOVO` preenchida, ele passa a publicar lá só um redirecionamento para o domínio novo, mantendo o caminho.

### Ligar a Cloudflare (uma vez)
1. Comprar `victorptoledo.dev` em Domain Registration > Register Domains. O domínio já fica com o DNS na Cloudflare.
2. Workers & Pages > Create > Import a repository > GitHub: autorizar o app da Cloudflare só no repositório `meu-portfolio` e escolhê-lo.
3. Configuração do projeto: nome `meu-portfolio`, branch de produção `master`, build command `npm run build`, deploy command `npx wrangler deploy` (os dois costumam vir preenchidos). Sem variáveis de ambiente. Deploy.
4. Conferir o build e o endereço `meu-portfolio.<conta>.workers.dev`.
5. No projeto: Settings > Domains & Routes > Add > Custom domain > `victorptoledo.dev`. A Cloudflare cria o DNS e o certificado sozinha. Opcional: o mesmo com `www.victorptoledo.dev` e uma regra de redirecionamento (Rules > Redirect Rules, modelo "Redirect from WWW to root").

### Cache e medição
- `public/_headers` vai para o `dist` e a Cloudflare aplica: `/_astro/*` (arquivos com hash no nome) fica um ano no navegador, com `immutable`. O HTML segue o padrão da Cloudflare (`max-age=0, must-revalidate`), então uma publicação nova aparece na hora.
- Medir o desempenho sempre no site publicado, no celular: [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fvictorptoledo.dev%2F&form_factor=mobile) ou Lighthouse numa janela anônima (extensões do Chrome derrubam a nota e o próprio Lighthouse avisa). O Lighthouse local no `npm run preview` não mede a Cloudflare.
- O "5xx error rate" do Analytics da zona soma os subdomínios sem registro DNS (`app.`, `www.`, `dev.`), que só recebem robôs e devolvem 530. Para ver o site de verdade, filtrar Host = `victorptoledo.dev`.

### Cliques no WhatsApp (sem cookie)
- No site publicado, os botões do WhatsApp apontam para `/whatsapp`. O build gera `dist/_redirects` (integração em `astro.config.mjs`) e a Cloudflare responde com um redirecionamento 302 para o `wa.me` com a mensagem pronta. Sem script e sem cookie.
- Para ler o número: Cloudflare > `victorptoledo.dev` > Analytics & Logs > HTTP Traffic, filtro Path = `/whatsapp` (e Host = `victorptoledo.dev`). O `robots.txt` bloqueia `/whatsapp` para robôs não inflarem a conta. Cada pedido conta como um clique; alguém que clica duas vezes conta duas.
- No `npm run dev` e na cópia do github.io o botão vai direto ao `wa.me` (não existe o redirecionamento lá).
- O rodapé diz o que é medido. Ao mudar a medição, mudar o rodapé junto.

### Google (SEO)
- O build gera `sitemap-index.xml` e `robots.txt` a partir de `SITE_URL` + `BASE_PATH`. Na raiz do domínio, o `robots.txt` é lido pelo Google e já aponta o sitemap.
- Search Console: propriedade do tipo "Domínio" com `victorptoledo.dev`. A verificação é por um registro TXT no DNS; como o DNS está na Cloudflare, o Google costuma oferecer verificar pela Cloudflare com um clique. Se pedir o TXT à mão: Cloudflare > o domínio > DNS > Records > Add record, tipo `TXT`, nome `@`, conteúdo `google-site-verification=...` copiado do Search Console.
- Depois de verificar, enviar `https://victorptoledo.dev/sitemap-index.xml` em Sitemaps.
- A tag `GOOGLE_VERIFICACAO` (`src/data/perfil.ts`) é só para propriedades "Prefixo do URL" (a antiga, do github.io). A propriedade "Domínio" não precisa dela.
- Na propriedade antiga (`https://victorptoledo.github.io/meu-portfolio/`), depois do redirecionamento no ar, inspecionar a página inicial e pedir reindexação: o Google segue o canonical para o domínio novo.

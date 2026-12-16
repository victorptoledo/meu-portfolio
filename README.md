# meu-portfolio

Portfólio de Victor Toledo, desenvolvedor full stack (Java/Spring Boot + React). Página única em português, feita em [Astro](https://astro.build).

No ar em: https://victorptoledo.github.io/meu-portfolio/

## Rodar localmente
Precisa de Node 22.12 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321/meu-portfolio/
npm run build    # gera o site estático em dist/
npm run preview  # serve o dist/
```

## Onde mexer
- `src/data/perfil.ts`: nome, textos do topo, serviços, experiência, stack, e-mail e links. A foto também entra aqui (`FOTO`).
- WhatsApp, também em `src/data/perfil.ts`: o número vai em `WHATSAPP`, só dígitos no formato 55DDDNÚMERO (por exemplo `5511999999999`). Vazio, o botão some e a frase do contato deixa de citar o WhatsApp. A mensagem pronta fica em `MENSAGEM_WHATSAPP`.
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

## Publicação
Cada push no `master` publica o site no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.

### Google (SEO)
- O build gera `sitemap-index.xml` e `robots.txt` a partir de `SITE_URL` + `BASE_PATH`.
- No GitHub Pages em subpasta (`/meu-portfolio`), o Google não lê o `robots.txt` (ele só vale na raiz do domínio). Envie o sitemap no Google Search Console.
- Verificação do Search Console: propriedade do tipo "Prefixo do URL" com `https://victorptoledo.github.io/meu-portfolio/`, método "Tag HTML"; cole só o valor de `content` em `GOOGLE_VERIFICACAO` (`src/data/perfil.ts`) e publique.
- Ao trocar para domínio próprio, crie uma nova propriedade no Search Console para o domínio e envie o sitemap de novo.

### Trocar para um domínio próprio
1. No workflow, troque `SITE_URL` pelo domínio (ex.: `https://victortoledo.dev`) e `BASE_PATH` por `/`.
2. Crie `public/CNAME` com o domínio, sem `https://`.
3. No DNS do domínio, aponte para o GitHub Pages (registros A/AAAA do apex ou CNAME `victorptoledo.github.io` no `www`) e informe o domínio em Settings > Pages.

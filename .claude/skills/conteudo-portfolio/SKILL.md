---
name: conteudo-portfolio
description: Regras de conteúdo do portfólio do Victor e passo a passo de case novo. Use sempre que for escrever, mudar ou revisar texto, número, logo ou case neste repositório. Gatilhos - "novo case", "muda o texto do portfólio", "põe esse número no site", "atualiza o perfil", "troca o logo".
---

# Conteúdo do portfólio

Camada de projeto: vence as regras globais do `C:\claude-kit` quando for mais dura. Documentação e decisões: `C:\claude-brain\01 Projetos\Portfólio\`.

## Regras de conteúdo
1. **Só número real, com fonte e data** (Portfólio D002). Vale para cases e para o topo. Fontes aceitas: Lighthouse ou PageSpeed (dizer celular ou computador, e a data), anos de experiência. Todo case com `numeros` preenche `fonteNumeros`.
2. **Nada de custo.** Sem "R$ 0", "grátis", "gratuito", "baixo custo" nem economia do cliente: faz o projeto parecer barato (ajuste da D002 em 2026-12-12).
3. **Nada do negócio do cliente** que ele não autorizou: faturamento, preço, número de pacientes ou clientes, custo antigo.
4. **Só projeto público ou autorizado** (Freelas D008). Nome, link e print de cliente exigem autorização registrada (skill `licencas-e-direitos`). Projeto do emprego não entra.
5. **Só experiência real** (Freelas D006). Sem tecnologia que não foi usada em produção apresentada como experiência.
6. **Logo:** ícone quadrado arredondado grafite `#161A22`, chaves brancas e "v" azul-claro `#7F98FF` (Portfólio D003). É o logo e o favicon; no modo escuro ganha borda clara. Não trocar sem decisão nova. Arquivos: `src\components\Logo.astro` e `public\favicon.svg`.
7. **Contato:** e-mail, LinkedIn e o WhatsApp do próprio Victor (Portfólio D013, número e mensagem pronta em `src\data\perfil.ts`). Nenhum outro telefone, nem número de cliente.
8. **Voz:** a do Victor em `C:\claude-kit\regras-texto.md` (primeira pessoa, direta, sem adjetivo sobre si mesmo).
9. **Publicação:** GitHub Pages pelo workflow a cada push no `master` (Portfólio D001). Push, PR e merge só com o OK do Victor.
10. **Experiência:** começou em desenvolvimento em 2019 (base do "mais de 7 anos"). O PIX foi feito por consultorias para um banco, então não escrever como se fosse trabalho direto para o banco.
11. **Sem nome de empresa** empregadora nem de cliente de consultoria no site (texto, JSON-LD, metatags, imagem OG, README): descrever pelo tipo ("um grande banco brasileiro", "uma empresa de meios de pagamento"). Pedido do Victor em 2026-12-16. O case autorizado (Nat Psicologia) continua com nome.

## Passo a passo de case novo
Complementa a skill global `novo-case-portfolio` com os caminhos deste repositório.
1. **Autorização:** confirme que o cliente autorizou nome, link e prints, e onde isso está registrado no vault. Sem registro, pare.
2. Copie `src\content\cases\nat-psicologia.md` para `src\content\cases\<nome-do-case>.md`.
3. Crie `src\content\cases\<nome-do-case>\` com `desktop.jpg` (1440 x 900 ou maior) e, se houver, `mobile.jpg`. Prints do site no ar ou do build do código publicado, sem dado pessoal de terceiros na tela.
4. Preencha o cabeçalho: `titulo`, `cliente`, `resumo`, `ano`, `stack`, `imagens`, e se houver `link`, `linkTexto`, `numeros`, `fonteNumeros`, `ordem`. Comece com `rascunho: true`.
5. Escreva as seções `#### O problema`, `#### A solução`, `#### Decisões técnicas`, `#### Resultado` (quatro `#`, porque ficam abaixo do título do case; o build falha com `##` ou `###`). Resultado sem número medido fica em fato observável (está no ar desde quando, o que passou a existir).
6. Rode `npm run build`: o Astro confere o cabeçalho e falha dizendo o campo que falta.
7. Rode `C:\claude-kit\scripts\confere-texto.ps1 -Caminho src\content\cases\<nome-do-case>.md` e passe o texto ao `editor-texto`.
8. Portão: skill `portao-de-entrega` com `site-estatico.md` e `texto.md`. Só então tire o `rascunho: true`.

## Checklist do revisor-final neste repositório
- [ ] Todo número tem `fonteNumeros` com ferramenta, modo e data, e a fonte confirma o número.
- [ ] Nenhuma menção a custo, gratuidade ou dado do negócio do cliente.
- [ ] Autorização do cliente registrada para nome, link e prints.
- [ ] Stack e experiência citadas existem no `src\data\perfil.ts` ou no código do case.
- [ ] Logo e favicon iguais à D003.

Regras comuns: `C:\claude-kit\regras-comuns.md`.

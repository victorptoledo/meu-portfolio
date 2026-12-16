// Gera em dist/ uma versão do GitHub Pages que só manda o visitante para o domínio novo,
// mantendo o caminho (victorptoledo.github.io/meu-portfolio/x/ -> https://victorptoledo.dev/x/).
// O GitHub Pages não faz redirecionamento 301; isto usa JavaScript, meta refresh e canonical,
// que o Google trata como mudança de endereço.
// Uso: node scripts/redirecionar-github-pages.mjs https://victorptoledo.dev /meu-portfolio
import { mkdirSync, writeFileSync } from 'node:fs';

const destino = (process.argv[2] ?? '').replace(/\/$/, '');
const base = (process.argv[3] ?? '/meu-portfolio').replace(/\/$/, '');
if (!/^https:\/\/[a-z0-9.-]+$/i.test(destino)) {
  console.error('Informe o domínio novo, ex.: https://victorptoledo.dev');
  process.exit(1);
}

const pagina = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>O site mudou para ${destino.replace('https://', '')}</title>
<link rel="canonical" href="${destino}/">
<meta http-equiv="refresh" content="0; url=${destino}/">
<script>
  var base = ${JSON.stringify(base)}, caminho = location.pathname;
  if (caminho.indexOf(base) === 0) caminho = caminho.slice(base.length);
  if (caminho.charAt(0) !== '/') caminho = '/' + caminho;
  location.replace(${JSON.stringify(destino)} + caminho + location.search + location.hash);
</script>
</head>
<body>
<p>Este site mudou para <a href="${destino}/">${destino.replace('https://', '')}</a>.</p>
</body>
</html>
`;

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', pagina);
// O GitHub Pages serve o 404.html para qualquer endereço que não existe: assim todo caminho antigo redireciona.
writeFileSync('dist/404.html', pagina);
console.log(`dist/ redireciona ${base}/* para ${destino}/*`);

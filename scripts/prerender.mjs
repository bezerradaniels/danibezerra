// Escreve o HTML da página dentro do #root de dist/index.html, para quem não roda JS
// (buscadores, rastreadores de IA) e para a página aparecer antes do bundle carregar.
// Também gera dist/index.md e dist/dados.json para agentes de IA.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const file = new URL('../dist/index.html', import.meta.url);
const ssrDir = new URL('../dist-ssr/', import.meta.url);
const { render, buildMarkdown, buildAgentData } = await import(new URL('entry-server.js', ssrDir));

// O React antepõe preloads das imagens; o hero já tem o seu no <head>.
const html = render().replace(/^(?:<link[^>]*\/>)+/, '');
const template = readFileSync(file, 'utf8');
const empty = '<div id="root"></div>';
if (!template.includes(empty)) throw new Error(`${empty} não encontrado em dist/index.html`);
if (!html.includes('id="contato"')) throw new Error('O HTML renderizado está incompleto');

writeFileSync(file, template.replace(empty, () => `<div id="root">${html}</div>`));

// Versão em Markdown, servida a quem pede Accept: text/markdown (ver dist/.htaccess),
// e os dados que o servidor MCP (api/mcp.php) responde.
writeFileSync(new URL('../dist/index.md', import.meta.url), buildMarkdown());
writeFileSync(new URL('../dist/dados.json', import.meta.url), JSON.stringify(buildAgentData(), null, 2));
rmSync(ssrDir, { recursive: true });
console.log(`prerender: ${(html.length / 1024).toFixed(0)} KB em dist/index.html, mais dist/index.md e dist/dados.json`);

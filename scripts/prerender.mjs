// Escreve o HTML da página dentro do #root de dist/index.html, para quem não roda JS
// (buscadores, rastreadores de IA) e para a página aparecer antes do bundle carregar.
// Também gera dist/index.md e dist/dados.json para agentes de IA.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const file = new URL('../dist/index.html', import.meta.url);
const ssrDir = new URL('../dist-ssr/', import.meta.url);
const { render, renderCatalog, renderDemo, renderLp, buildMarkdown, buildAgentData } = await import(new URL('entry-server.js', ssrDir));

// O React antepõe preloads das imagens; o hero já tem o seu no <head>.
const html = render().replace(/^(?:<link[^>]*\/>)+/, '');
const template = readFileSync(file, 'utf8');
const empty = '<div id="root"></div>';
if (!template.includes(empty)) throw new Error(`${empty} não encontrado em dist/index.html`);
if (!html.includes('id="contato"')) throw new Error('O HTML renderizado está incompleto');

writeFileSync(file, template.replace(empty, () => `<div id="root">${html}</div>`));

// Página de catálogo, com o mesmo tratamento.
const catalogFile = new URL('../dist/catalogo/index.html', import.meta.url);
const catalogHtml = renderCatalog().replace(/^(?:<link[^>]*\/>)+/, '');
const catalogTemplate = readFileSync(catalogFile, 'utf8');
if (!catalogTemplate.includes(empty)) throw new Error(`${empty} não encontrado em dist/catalogo/index.html`);
if (!catalogHtml.includes('id="contato"')) throw new Error('O HTML do catálogo está incompleto');
writeFileSync(catalogFile, catalogTemplate.replace(empty, () => `<div id="root">${catalogHtml}</div>`));

// Demonstração do catálogo.
const demoFile = new URL('../dist/catalogo/demonstracao/index.html', import.meta.url);
const demoTemplate = readFileSync(demoFile, 'utf8');
if (!demoTemplate.includes(empty)) throw new Error(`${empty} não encontrado em dist/catalogo/demonstracao/index.html`);
writeFileSync(demoFile, demoTemplate.replace(empty, () => `<div id="root">${renderDemo()}</div>`));

// Landing page de campanha (/gestao-de-trafego-pago/).
const lpFile = new URL('../dist/gestao-de-trafego-pago/index.html', import.meta.url);
const lpHtml = renderLp().replace(/^(?:<link[^>]*\/>)+/, '');
const lpTemplate = readFileSync(lpFile, 'utf8');
if (!lpTemplate.includes(empty)) throw new Error(`${empty} não encontrado em dist/gestao-de-trafego-pago/index.html`);
if (!lpHtml.includes('wa.me')) throw new Error('O HTML da landing page está incompleto');
writeFileSync(lpFile, lpTemplate.replace(empty, () => `<div id="root">${lpHtml}</div>`));

// Versão em Markdown, servida a quem pede Accept: text/markdown (ver dist/.htaccess),
// e os dados que o servidor MCP (api/mcp.php) responde.
writeFileSync(new URL('../dist/index.md', import.meta.url), buildMarkdown());
writeFileSync(new URL('../dist/dados.json', import.meta.url), JSON.stringify(buildAgentData(), null, 2));
rmSync(ssrDir, { recursive: true });
console.log(`prerender: ${(html.length / 1024).toFixed(0)} KB em dist/index.html, mais dist/index.md e dist/dados.json`);

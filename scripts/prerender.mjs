// Escreve o HTML da página dentro do #root de dist/index.html, para quem não roda JS
// (buscadores, rastreadores de IA) e para a página aparecer antes do bundle carregar.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const file = new URL('../dist/index.html', import.meta.url);
const ssrDir = new URL('../dist-ssr/', import.meta.url);
const { render } = await import(new URL('entry-server.js', ssrDir));

// O React antepõe preloads das imagens; o hero já tem o seu no <head>.
const html = render().replace(/^(?:<link[^>]*\/>)+/, '');
const template = readFileSync(file, 'utf8');
const empty = '<div id="root"></div>';
if (!template.includes(empty)) throw new Error(`${empty} não encontrado em dist/index.html`);
if (!html.includes('id="contato"')) throw new Error('O HTML renderizado está incompleto');

writeFileSync(file, template.replace(empty, () => `<div id="root">${html}</div>`));
rmSync(ssrDir, { recursive: true });
console.log(`prerender: ${(html.length / 1024).toFixed(0)} KB em dist/index.html`);

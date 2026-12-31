// Escreve o HTML da página dentro do #root de dist/index.html, para quem não roda JS
// (buscadores, rastreadores de IA) e para a página aparecer antes do bundle carregar.
// Também gera dist/index.md e dist/dados.json para agentes de IA.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const file = new URL('../dist/index.html', import.meta.url);
const ssrDir = new URL('../dist-ssr/', import.meta.url);
const { render, renderCatalog, renderDemo, renderLp, renderGuia, renderWhiteLabel, renderBlog, buildBlogFiles, renderService, buildServiceFiles, buildMarkdown, buildAgentData, staticParts, DADOS, LLMS } = await import(new URL('entry-server.js', ssrDir));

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

// Página de captura do guia (/guia-trafego-pago-2027/). O PDF fica na pasta de mesmo nome, na raiz.
const guiaFile = new URL('../dist/guia-trafego-pago-2027/index.html', import.meta.url);
const guiaHtml = renderGuia().replace(/^(?:<link[^>]*\/>)+/, '');
const guiaTemplate = readFileSync(guiaFile, 'utf8');
if (!guiaTemplate.includes(empty)) throw new Error(`${empty} não encontrado em dist/guia-trafego-pago-2027/index.html`);
if (!guiaHtml.includes('form-guia-2027')) throw new Error('O HTML da página do guia está incompleto');
if (!existsSync(new URL('../guia-trafego-pago-2027/guia-trafego-pago-2027.pdf', import.meta.url))) throw new Error('Falta o PDF do guia');
writeFileSync(guiaFile, guiaTemplate.replace(empty, () => `<div id="root">${guiaHtml}</div>`));

// Parceria com agências (/trafego-pago-white-label/).
const wlFile = new URL('../dist/trafego-pago-white-label/index.html', import.meta.url);
const wlHtml = renderWhiteLabel().replace(/^(?:<link[^>]*\/>)+/, '');
const wlTemplate = readFileSync(wlFile, 'utf8');
if (!wlTemplate.includes(empty)) throw new Error(`${empty} não encontrado em dist/trafego-pago-white-label/index.html`);
if (!wlHtml.includes('wa.me')) throw new Error('O HTML da página white label está incompleto');
writeFileSync(wlFile, wlTemplate.replace(empty, () => `<div id="root">${wlHtml}</div>`));

// Blog: uma página e um .md por artigo de content/blog/, a lista e o RSS.
const blogDir = new URL('../dist/blog/', import.meta.url);
const blogTemplate = readFileSync(new URL('index.html', blogDir), 'utf8');
const blog = buildBlogFiles();
writeFileSync(new URL('index.html', blogDir), renderBlog(blogTemplate));
for (const slug of blog.slugs) {
  mkdirSync(new URL(`${slug}/`, blogDir), { recursive: true });
  writeFileSync(new URL(`${slug}/index.html`, blogDir), renderBlog(blogTemplate, slug));
}
for (const [name, text] of Object.entries(blog.markdown)) writeFileSync(new URL(`${name}.md`, blogDir), text);
writeFileSync(new URL('feed.xml', blogDir), blog.feed);

// Páginas de serviço por nicho e cidade (content/servicos.json). O molde não vai para o ar.
const serviceDir = new URL('../dist/servico/', import.meta.url);
const serviceTemplate = readFileSync(new URL('index.html', serviceDir), 'utf8');
const services = buildServiceFiles();
for (const slug of services.slugs) {
  mkdirSync(new URL(`../dist/${slug}/`, import.meta.url), { recursive: true });
  writeFileSync(new URL(`../dist/${slug}/index.html`, import.meta.url), renderService(serviceTemplate, slug));
}
rmSync(serviceDir, { recursive: true });

// sitemap.xml e llms.txt ficam na raiz: só os trechos do blog e dos serviços são reescritos.
function updateBlock(path, start, end, text) {
  const target = new URL(path, import.meta.url);
  const current = readFileSync(target, 'utf8').replace(/\r\n/g, '\n');
  const from = current.indexOf(start);
  const to = current.indexOf(end, from + start.length);
  if (from < 0 || to < 0) throw new Error(`Trecho gerado não encontrado em ${path}`);
  writeFileSync(target, `${current.slice(0, from + start.length)}\n${text}\n${current.slice(to)}`);
}
updateBlock('../sitemap.xml', '<!-- blog: gerado no build -->', '  <!-- /blog -->', blog.sitemap);
updateBlock('../sitemap.xml', '<!-- servicos: gerado no build -->', '  <!-- /servicos -->', services.sitemap);
updateBlock('../llms.txt', '## Blog\n', '\n## ', blog.llms);

// Contato e preços nas páginas estáticas da raiz (content/site.json).
for (const page of ['about', 'contact', 'privacidade', 'terms']) {
  const target = new URL(`../${page}/index.html`, import.meta.url);
  const current = readFileSync(target, 'utf8');
  let count = 0;
  const next = current.replace(/<(a|span) data-site="(\w+)"[^>]*>[^<]*<\/\1>/g, (_, tag, name) => {
    if (!staticParts[name]) throw new Error(`Trecho ${name} desconhecido em ${page}/index.html`);
    count += 1;
    return staticParts[name];
  }).replace(/das \d+h às \d+h/g, `das ${DADOS.abre}h às ${DADOS.fecha}h`);
  if (!count) throw new Error(`Nenhum trecho data-site em ${page}/index.html`);
  if (next !== current) writeFileSync(target, next);
}
const llmsFile = new URL('../llms.txt', import.meta.url);
let llms = readFileSync(llmsFile, 'utf8');
for (const [start, line] of [['Contato: ', LLMS.contato], ['Preço: ', LLMS.preco]]) {
  const from = llms.indexOf(`\n${start}`);
  if (from < 0) throw new Error(`"${start}" não encontrado em llms.txt`);
  llms = `${llms.slice(0, from + 1)}${line}${llms.slice(llms.indexOf('\n', from + 1))}`;
}
writeFileSync(llmsFile, llms);

// Versão em Markdown, servida a quem pede Accept: text/markdown (ver dist/.htaccess),
// e os dados que o servidor MCP (api/mcp.php) responde.
writeFileSync(new URL('../dist/index.md', import.meta.url), buildMarkdown());
// O painel confere por aqui se as páginas de serviço no ar já são as que ele enviou (mesma conta do git).
const servicos = Buffer.from(readFileSync(new URL('../content/servicos.json', import.meta.url), 'utf8').replace(/\r\n/g, '\n'));
const versao = createHash('sha1').update(`blob ${servicos.length}\0`).update(servicos).digest('hex');
writeFileSync(new URL('../dist/dados.json', import.meta.url), JSON.stringify({ ...buildAgentData(), blog: blog.data, servicos: versao }, null, 2));
rmSync(ssrDir, { recursive: true });
console.log(`prerender: ${(html.length / 1024).toFixed(0)} KB em dist/index.html, mais dist/index.md, dist/dados.json e ${blog.slugs.length} artigos do blog e ${services.slugs.length} páginas de serviço`);

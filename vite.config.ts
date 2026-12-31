import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
// @ts-expect-error script em JavaScript puro
import { buildCovers } from './scripts/blog-covers.mjs';
// @ts-expect-error script em JavaScript puro
import { buildWorks } from './scripts/works.mjs';
import { PRECO } from './src/data/dados';

// No dev, o CSS chega pelo JS e o HTML já pronto apareceria sem estilo por um instante.
// Com os <link>, a página espera o CSS, como no build.
const withStyles = (html: string, ...names: string[]) =>
  html.replace(
    '</head>',
    () => `${names.map((name) => `<link rel="stylesheet" href="/src/styles/${name}.css" />`).join('')}</head>`,
  );

// Blog: gera as capas e, no dev, monta /blog/ e /blog/<artigo>/ na hora.
// No build, quem escreve as páginas é scripts/prerender.mjs.
function blog(): Plugin {
  return {
    name: 'blog',
    buildStart: async () => {
      await Promise.all([buildCovers(), buildWorks()]);
    },
    configureServer(server) {
      server.watcher.on('all', (_event, file) => {
        if (/content[\\/]blog/.test(file)) server.ws.send({ type: 'full-reload' });
      });
      server.middlewares.use(async (req, res, next) => {
        const match = (req.url ?? '').match(/^\/blog\/(?:([a-z0-9-]+)\/)?(?:\?.*)?$/);
        if (!match) return next();
        try {
          const { renderBlog } = await server.ssrLoadModule('/src/entry-server.tsx');
          const html = renderBlog(readFileSync('blog/index.html', 'utf8'), match[1]);
          if (!html) return next();
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(req.url!, withStyles(html, 'globals', 'blog')));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

// Páginas de serviço (src/data/servicos.ts): no dev, montadas na hora.
function services(): Plugin {
  return {
    name: 'servicos',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = (req.url ?? '').match(/^\/((?:google-ads-para|(?:google-ads|trafego-pago|seo|criacao-de-sites)-em)-[a-z0-9-]+)\/(?:\?.*)?$/);
        if (!match) return next();
        try {
          const { renderService } = await server.ssrLoadModule('/src/entry-server.tsx');
          const html = renderService(readFileSync('servico/index.html', 'utf8'), match[1]);
          if (!html) return next();
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(req.url!, withStyles(html, 'globals', 'lp', 'servicos')));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

// Preço no <head> da landing page, que é HTML puro.
const prices = (): Plugin => ({
  name: 'precos',
  transformIndexHtml: (html) => html.replaceAll('%PRECO%', PRECO.inicial).replaceAll('%PRECO_MES%', PRECO.porMesInicial),
});

export default defineConfig({
  // O HTML do build já sai com ou sem a promoção do catálogo (src/CatalogPage.tsx).
  define: { __BUILD_TIME__: JSON.stringify(Date.now()) },
  plugins: [react(), blog(), services(), prices()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        catalogo: 'catalogo/index.html',
        demonstracao: 'catalogo/demonstracao/index.html',
        lp: 'gestao-de-trafego-pago/index.html',
        guia: 'guia-trafego-pago-2027/index.html',
        whitelabel: 'trafego-pago-white-label/index.html',
        blog: 'blog/index.html',
        servico: 'servico/index.html',
      },
    },
  },
});

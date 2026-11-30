// Gera os PNGs do key visual dos anúncios a partir de src/img/anuncios/key-visual.html.
// Uso: node scripts/anuncios.mjs   (precisa do Playwright com Chromium: npx playwright install chromium)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');

const ORIGEM = resolve('src/img/anuncios/key-visual.html');
const DESTINO = resolve('src/img/anuncios/png');

// id: [largura, altura, nome do arquivo]
const FORMATOS = {
    'feed-4x5': [1080, 1350, 'meta-feed-4x5-1080x1350'],
    'feed-1x1': [1080, 1080, 'meta-feed-1x1-1080x1080'],
    'story-9x16': [1080, 1920, 'meta-stories-reels-9x16-1080x1920'],
    'pmax-191x1': [1200, 628, 'pmax-paisagem-1.91x1-1200x628'],
    'pmax-1x1': [1200, 1200, 'pmax-quadrado-1x1-1200x1200'],
    'pmax-4x5': [960, 1200, 'pmax-retrato-4x5-960x1200'],
    'logo-1x1': [1200, 1200, 'pmax-logo-1x1-1200x1200'],
    'logo-4x1': [1200, 300, 'pmax-logo-4x1-1200x300'],
};

mkdirSync(DESTINO, { recursive: true });
const browser = await chromium.launch();
// Cada formato sai com a foto e, exceto os logos, também nas variantes sem foto
// (painel de campanhas, página de busca e feed do Instagram).
// Tudo sai duas vezes: fundo escuro (png/) e fundo claro (png/fundo-claro/, sufixo -claro).
for (const tema of ['', 'claro']) {
    const pasta = tema ? `${DESTINO}/fundo-claro` : DESTINO;
    mkdirSync(pasta, { recursive: true });
    for (const [id, [width, height, nome]] of Object.entries(FORMATOS)) {
        for (const variante of id.startsWith('logo') ? [''] : ['', 'sem-foto', 'serp', 'insta']) {
            const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
            await page.goto(`${pathToFileURL(ORIGEM).href}?f=${id}&v=${variante}&t=${tema}`, { waitUntil: 'load' });
            await page.evaluate(() => document.fonts.ready);
            const arquivo = `${nome}${variante ? `-${variante}` : ''}${tema ? `-${tema}` : ''}.png`;
            await page.screenshot({ path: `${pasta}/${arquivo}` });
            await page.close();
            console.log(arquivo);
        }
    }
}
// Título "mais vendas" em verde: só os formatos do Meta (os do PMax não têm título) e só sem foto.
const VENDAS = `${DESTINO}/mais-vendas`;
mkdirSync(VENDAS, { recursive: true });
for (const tema of ['', 'claro']) {
    for (const id of ['feed-4x5', 'feed-1x1', 'story-9x16']) {
        const [width, height, nome] = FORMATOS[id];
        for (const variante of ['sem-foto', 'serp', 'insta']) {
            const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
            await page.goto(`${pathToFileURL(ORIGEM).href}?f=${id}&v=${variante}&t=${tema}&h=vendas`, { waitUntil: 'load' });
            await page.evaluate(() => document.fonts.ready);
            const arquivo = `${nome}-${variante}-vendas${tema ? `-${tema}` : ''}.png`;
            await page.screenshot({ path: `${VENDAS}/${arquivo}` });
            await page.close();
            console.log(arquivo);
        }
    }
}
// Versão para clínicas: sem foto, com a agenda lotada, a busca e o Instagram, nos dois fundos.
// Os formatos do PMax só saem com a agenda (a busca e o Instagram do PMax já existem sem título).
const CLINICAS = `${DESTINO}/clinicas`;
mkdirSync(CLINICAS, { recursive: true });
for (const tema of ['', 'claro']) {
    for (const [id, [width, height, nome]] of Object.entries(FORMATOS)) {
        if (id.startsWith('logo')) continue;
        for (const variante of id.startsWith('pmax') ? ['agenda'] : ['agenda', 'serp', 'insta']) {
            const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
            await page.goto(`${pathToFileURL(ORIGEM).href}?f=${id}&v=${variante}&t=${tema}&h=clinicas`, { waitUntil: 'load' });
            await page.evaluate(() => document.fonts.ready);
            const arquivo = `${nome}-${variante}-clinicas${tema ? `-${tema}` : ''}.png`;
            await page.screenshot({ path: `${CLINICAS}/${arquivo}` });
            await page.close();
            console.log(arquivo);
        }
    }
}
await browser.close();

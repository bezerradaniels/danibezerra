/// <reference types="vite/client" />
// Artigos do blog, lidos de content/blog/*.md (modelo em content/blog/_modelo.md).
// Só roda no build e no servidor de dev: nada daqui vai para o JS do navegador.
import { Marked } from 'marked';
import { SITE } from './home';

export interface PostHeading {
  id: string;
  text: string;
}

export interface PostFaq {
  question: string;
  answerHtml: string;
  answerText: string;
}

export interface Post {
  slug: string;
  url: string;
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  answer: string;
  category: string;
  keywords: string[];
  date: string;
  updated: string;
  coverAlt: string;
  words: number;
  html: string;
  headings: PostHeading[];
  faqs: PostFaq[];
  sourcesHtml: string;
  sources: { name: string; url: string }[];
  markdown: string;
}

const FAQ_TITLE = 'Perguntas frequentes';
const SOURCES_TITLE = 'Fontes';

const files = import.meta.glob<string>('/content/blog/[!_]*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };
const toText = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&(amp|lt|gt|quot|#39);/g, (_, name: string) => ENTITIES[name])
    .replace(/\s+/g, ' ')
    .trim();

function createMarkdown(headings: PostHeading[]) {
  return new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = toText(html);
        const id = slugify(text);
        if (depth === 2) headings.push({ id, text });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      link({ href, tokens }) {
        const html = this.parser.parseInline(tokens);
        const external = /^https?:/.test(href) && !href.startsWith(SITE.url);
        return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${html}</a>`;
      },
    },
    hooks: {
      // Tabela larga rola dentro da própria caixa no celular.
      postprocess: (html) =>
        html
          .replace(/<table>/g, '<div class="table-scroll" tabindex="0" role="region" aria-label="Tabela"><table>')
          .replace(/<\/table>/g, '</table></div>'),
    },
  });
}

/** Separa a seção `## título` do resto do texto. */
function takeSection(body: string, title: string): [rest: string, section: string] {
  const start = body.search(new RegExp(`^## ${title}\\s*$`, 'm'));
  if (start < 0) return [body, ''];
  const after = body.slice(start).replace(/^.*\r?\n/, '');
  const next = after.search(/^## /m);
  return next < 0
    ? [body.slice(0, start), after]
    : [body.slice(0, start) + after.slice(next), after.slice(0, next)];
}

function parsePost(file: string, raw: string): Post {
  const slug = file.split('/').pop()!.replace(/\.md$/, '');
  if (slug !== slugify(slug)) throw new Error(`${file}: use só letras minúsculas sem acento, números e hífens no nome`);

  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: faltam os dados entre --- no começo do arquivo`);

  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) data[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  for (const key of ['titulo', 'descricao', 'resposta', 'categoria', 'data', 'capa_alt']) {
    if (!data[key]) throw new Error(`${file}: falta "${key}"`);
  }
  for (const key of ['data', 'atualizado']) {
    if (data[key] && !/^\d{4}-\d{2}-\d{2}$/.test(data[key])) throw new Error(`${file}: "${key}" deve ser AAAA-MM-DD`);
  }

  const body = match[2].trim();
  const [withoutFaq, faqSection] = takeSection(body, FAQ_TITLE);
  const [article, sourcesSection] = takeSection(withoutFaq, SOURCES_TITLE);

  const headings: PostHeading[] = [];
  const markdown = createMarkdown(headings);
  const html = markdown.parse(article) as string;
  const inline = createMarkdown([]);

  const faqs = faqSection
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [question, ...answer] = block.split('\n');
      const answerHtml = inline.parse(answer.join('\n').trim()) as string;
      return { question: question.trim(), answerHtml, answerText: toText(answerHtml) };
    });
  if (faqs.length) headings.push({ id: slugify(FAQ_TITLE), text: FAQ_TITLE });

  const words = toText(`${html} ${faqs.map((faq) => faq.answerHtml).join(' ')}`).split(' ').length;
  const url = `${SITE.url}/blog/${slug}/`;
  const updated = data.atualizado || data.data;

  return {
    slug,
    url,
    path: `/blog/${slug}/`,
    title: data.titulo,
    seoTitle: data.titulo_seo || data.titulo,
    description: data.descricao,
    answer: data.resposta,
    category: data.categoria,
    keywords: (data.palavras_chave ?? '').split(',').map((word) => word.trim()).filter(Boolean),
    date: data.data,
    updated,
    coverAlt: data.capa_alt,
    words,
    html,
    headings,
    faqs,
    sourcesHtml: sourcesSection ? (inline.parse(sourcesSection) as string) : '',
    sources: [...sourcesSection.matchAll(/\[([^\]]+)\]\((https?:[^)]+)\)/g)].map(([, name, link]) => ({ name, url: link })),
    markdown: `# ${data.titulo}

> ${data.resposta}

Autor: ${SITE.name} (${SITE.url}/about/)
Publicado em: ${data.data}
Atualizado em: ${updated}
Página: ${url}

${body.replace(/\]\(\//g, `](${SITE.url}/`)}
`,
  };
}

export const POSTS: Post[] = Object.entries(files)
  .map(([file, raw]) => parsePost(file, raw))
  .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));

/** Os mais próximos: primeiro os da mesma categoria, depois os mais novos. */
export const relatedPosts = (post: Post, limit = 4) =>
  POSTS.filter((item) => item !== post)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, limit);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );

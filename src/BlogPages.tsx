// Páginas do blog. Saem prontas do build em HTML; no navegador só o menu usa React (src/blog.tsx).
import { StrictMode } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { BLOG_MESSAGE, BLOG_NAV } from './blogNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppIcon } from './components/Icons';
import { POSTS, formatDate, relatedPosts, slugify, type Post } from './data/blog';
import { CERTIFICATIONS, SITE, getWhatsAppUrl } from './data/home';
import { WL_PATH } from './data/whitelabel';

const BLOG_URL = `${SITE.url}/blog/`;
const BLOG_TITLE = 'Blog de tráfego pago, Google Ads e SEO | Daniel Bezerra';
const BLOG_DESCRIPTION =
  'Guias diretos sobre Google Ads, Meta Ads, mensuração, SEO e presença nas respostas de IA, para empresas de serviços, clínicas e PMEs.';
const AVATAR = '/assets/daniel-bezerra-avatar.webp';

// A certificação de Pesquisa em português usa o mesmo selo da versão em inglês: aqui entra uma só.
const AUTHOR_CERTS = CERTIFICATIONS.filter((cert) => !cert.img.includes('ptbr'));

const cover = (post: Post) => ({
  large: `/assets/blog/${post.slug}.webp`,
  small: `/assets/blog/${post.slug}-640.webp`,
  share: `${SITE.url}/assets/blog/${post.slug}.jpg`,
});

function Cover({ post, sizes, eager = false, alt = '' }: { post: Post; sizes: string; eager?: boolean; alt?: string }) {
  const { large, small } = cover(post);
  return (
    <img
      src={large}
      srcSet={`${small} 640w, ${large} 1200w`}
      sizes={sizes}
      width={1200}
      height={630}
      alt={alt}
      loading={eager ? undefined : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}

function PostCard({ post, featured = false, as: Title = 'h2' }: { post: Post; featured?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <article className={`post-card${featured ? ' post-card--featured' : ''}`}>
      <div className="post-card-cover">
        <Cover
          post={post}
          eager={featured}
          sizes={featured ? '(max-width: 900px) 92vw, 680px' : '(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 290px'}
        />
      </div>
      <div className="post-card-copy">
        <p className="post-category">{post.category}</p>
        <Title className="post-card-title">
          <a href={post.path}>{post.title}</a>
        </Title>
        <p className="post-card-desc">{post.description}</p>
      </div>
    </article>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  const header = renderToString(
    <StrictMode>
      <Header links={BLOG_NAV} homeHref="/" activeHref="/blog/" whatsappMessage={BLOG_MESSAGE} />
    </StrictMode>,
  );
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div id="blog-header" dangerouslySetInnerHTML={{ __html: header }} />
      <main id="conteudo" className="blog">
        {children}
      </main>
      <Footer links={BLOG_NAV} homeHref="/" whatsappMessage={BLOG_MESSAGE} />
    </>
  );
}

function BlogIndex() {
  const [latest, ...others] = POSTS;
  return (
    <Shell>
      <div className="wrap blog-index">
        {/* Fora da tela, mas presente para buscadores e leitores de tela. */}
        <h1 className="sr-only">Blog de tráfego pago, Google Ads e SEO</h1>
        <PostCard post={latest} featured />
        {others.length > 0 && (
          <div className="post-grid">
            {others.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}

// Segunda mensagem da barra, conforme a categoria do artigo; as demais falam de tráfego pago.
const BAR_OFFERS: Record<string, { text: string; topic: string; subject: string }> = {
  'SEO e IA': { text: 'SEO para o site da sua empresa?', topic: 'SEO', subject: 'SEO para o site da minha empresa' },
  Sites: { text: 'Site novo para sua empresa?', topic: 'criação de sites', subject: 'um site novo para a minha empresa' },
};
const BAR_DEFAULT = { text: 'Tráfego pago para sua empresa?', topic: 'tráfego pago', subject: 'tráfego pago para a minha empresa' };

/** Só no celular, durante a leitura: src/blog.tsx mostra, esconde e alterna as mensagens. */
function PostBar({ post }: { post: Post }) {
  const offer = BAR_OFFERS[post.category] ?? BAR_DEFAULT;
  const messages = [
    { id: 'whatsapp_blog_barra_duvida', text: 'Ficou com alguma dúvida?', button: 'Conversar', href: getWhatsAppUrl(`Oi, Daniel! Queria tirar uma dúvida sobre ${offer.topic}.`) },
    { id: 'whatsapp_blog_barra_servico', text: offer.text, button: 'Vamos conversar', href: getWhatsAppUrl(`Oi, Daniel! Queria falar sobre ${offer.subject}.`) },
  ];
  return (
    <a className="post-bar" data-cta={messages[0].id} href={messages[0].href} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon className="post-bar-icon" />
      <span className="post-bar-msgs">
        {messages.map((message, index) => (
          <span
            key={message.id}
            className={`post-bar-msg${index === 0 ? ' is-active' : ''}`}
            data-id={message.id}
            data-href={message.href}
          >
            <span className="post-bar-copy">
              <span className="post-bar-text">{message.text}</span>
              <span className="post-bar-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </span>
            <span className="post-bar-btn">
              {message.button}
              <span className="sr-only"> no WhatsApp</span>
            </span>
          </span>
        ))}
      </span>
    </a>
  );
}

function BlogPost({ post }: { post: Post }) {
  const related = relatedPosts(post);
  const faqId = slugify('Perguntas frequentes');
  return (
    <Shell>
      <article className="wrap post-layout">
        <header className="post-head">
          <nav className="crumbs" aria-label="Você está em">
            <ol>
              <li>
                <a href="/">Início</a>
              </li>
              <li>
                <a href="/blog/">Blog</a>
              </li>
              <li aria-current="page">{post.category}</li>
            </ol>
          </nav>
          <figure className="post-cover">
            <Cover post={post} eager alt={post.coverAlt} sizes="(max-width: 1024px) 92vw, 760px" />
          </figure>
          <h1>{post.title}</h1>
          <p className="post-lede">{post.description}</p>
          <div className="byline">
            <img src={AVATAR} width={44} height={44} alt="" />
            <p>
              <a href="/about/" rel="author">
                {SITE.name}
              </a>
              <span>
                {post.updated === post.date ? (
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                ) : (
                  <>
                    Atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </>
                )}
              </span>
            </p>
          </div>
        </header>

        <aside className="post-aside">
          <div className="post-aside-in">
            <section className="post-cta is-playing" aria-labelledby="falar">
              <h2 id="falar">Quer ajuda com os seus anúncios?</h2>
              <div className="post-cta-chat">
                <img src={AVATAR} width={40} height={40} alt="" />
                <p>
                  <span className="post-cta-text">Me conte o que você vende e quanto pode investir. Eu respondo pessoalmente.</span>
                  <span className="post-cta-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </p>
              </div>
              <a
                className="btn btn--primary btn--block"
                data-cta="whatsapp_blog"
                href={getWhatsAppUrl('Oi, Daniel! Queria falar sobre os meus anúncios.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn-in">
                  <WhatsAppIcon className="btn-icon" />
                  <span>Falar no WhatsApp</span>
                </span>
              </a>
            </section>
            {/* Sem data-cta: no GTM, todo clique em data-cta conta como conversão no Google Ads. */}
            <a className="post-wl" href={WL_PATH}>
              <strong>Tem uma agência?</strong>
              <span>Eu cuido do Google Ads e do Meta Ads dos seus clientes, com a sua marca.</span>
              <span className="post-wl-more">Conhecer o white label</span>
            </a>
            {related.length > 0 && (
              <nav className="post-more" aria-labelledby="leia-tambem">
                <h2 id="leia-tambem">Leia também</h2>
                <ul>
                  {related.slice(0, 3).map((item) => (
                    <li key={item.slug}>
                      <a href={item.path}>
                        <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true" focusable="false">
                          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4" />
                        </svg>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </aside>

        <div className="post-main">
          <section className="post-answer" aria-labelledby="resposta-rapida">
            <h2 id="resposta-rapida">Resposta rápida</h2>
            <p>{post.answer}</p>
          </section>

        <details className="toc">
          <summary>Neste artigo</summary>
          <nav aria-label="Neste artigo">
            <ol>
              {post.headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`}>{heading.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        </details>
          {/* Já nasce aberto no computador, sem empurrar o texto quando o JS carrega. */}
          <script
            dangerouslySetInnerHTML={{
              __html: "document.currentScript.previousElementSibling.open=matchMedia('(min-width: 1025px)').matches",
            }}
          />

          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faqs.length > 0 && (
            <section className="post-faq" aria-labelledby={faqId}>
              <h2 id={faqId}>Perguntas frequentes</h2>
              <div className="faq">
                {post.faqs.map((faq) => (
                  <details className="faq-item" key={faq.question}>
                    <summary>
                      <h3>{faq.question}</h3>
                      <span className="faq-icon" aria-hidden="true" />
                    </summary>
                    <div className="prose" dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                  </details>
                ))}
              </div>
            </section>
          )}

          {post.sourcesHtml && (
            <section className="post-sources" aria-labelledby="fontes">
              <h2 id="fontes">Fontes</h2>
              <div dangerouslySetInnerHTML={{ __html: post.sourcesHtml }} />
            </section>
          )}

          <section className="post-author" aria-label="Sobre o autor">
            <img src={AVATAR} width={88} height={88} alt="Daniel Bezerra" loading="lazy" />
            <div>
              <h2>Escrito por {SITE.name}</h2>
              <p>
                Trabalho há 16 anos com tráfego pago, páginas de conversão e dados. Sou certificado pelo Google
                Ads e opero pessoalmente as campanhas dos meus clientes. <a href="/about/">Conheça meu trabalho</a>
              </p>
              <ul className="author-certs" aria-label="Certificações oficiais Google Ads">
                {AUTHOR_CERTS.map((cert) => (
                  <li key={cert.url}>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={cert.name}
                      aria-label={`${cert.name}: ver certificado`}
                    >
                      <img src={cert.img} width={52} height={52} alt="" loading="lazy" decoding="async" />
                    </a>
                  </li>
                ))}
                <li>
                  <a className="author-certs-more" href="/#certificacoes" title="Ver todas" aria-label="Ver todas as certificações">
                    <span aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </section>
        </div>

        <PostBar post={post} />
      </article>

      {related.length > 0 && (
        <section className="wrap post-related" aria-labelledby="continue">
          <div className="post-related-head">
            <h2 id="continue">Continue lendo</h2>
            <a href="/blog/">Ver todos os artigos</a>
          </div>
          <div className="post-grid">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} as="h3" />
            ))}
          </div>
        </section>
      )}
    </Shell>
  );
}

const author = {
  '@type': 'Person',
  '@id': `${SITE.url}/#daniel`,
  name: SITE.name,
  url: `${SITE.url}/about/`,
  image: `${SITE.url}/assets/daniel-bezerra.jpg`,
  jobTitle: 'Especialista em tráfego pago e Google Ads',
  sameAs: [SITE.instagramUrl, SITE.linkedinUrl],
};

const publisher = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', url: `${SITE.url}/assets/favicon/icon-512.png`, width: 512, height: 512 },
};

const breadcrumbs = (items: [name: string, url: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
});

// Horário de Brasília: data sem fuso vira o dia anterior em alguns leitores.
const isoDate = (date: string) => `${date}T09:00:00-03:00`;

function indexGraph() {
  return [
    {
      '@type': 'Blog',
      '@id': `${BLOG_URL}#blog`,
      url: BLOG_URL,
      name: 'Blog de Daniel Bezerra',
      description: BLOG_DESCRIPTION,
      inLanguage: 'pt-BR',
      author,
      publisher,
      blogPost: POSTS.map((post) => ({
        '@type': 'BlogPosting',
        '@id': `${post.url}#artigo`,
        headline: post.title,
        url: post.url,
        image: cover(post).share,
        datePublished: isoDate(post.date),
        dateModified: isoDate(post.updated),
        author: { '@id': author['@id'] },
      })),
    },
    breadcrumbs([['Início', `${SITE.url}/`], ['Blog', BLOG_URL]]),
  ];
}

function postGraph(post: Post) {
  return [
    {
      '@type': 'BlogPosting',
      '@id': `${post.url}#artigo`,
      mainEntityOfPage: post.url,
      url: post.url,
      headline: post.title,
      description: post.description,
      abstract: post.answer,
      image: { '@type': 'ImageObject', url: cover(post).share, width: 1200, height: 630 },
      datePublished: isoDate(post.date),
      dateModified: isoDate(post.updated),
      inLanguage: 'pt-BR',
      articleSection: post.category,
      keywords: post.keywords,
      wordCount: post.words,
      author,
      publisher,
      isPartOf: { '@type': 'Blog', '@id': `${BLOG_URL}#blog`, name: 'Blog de Daniel Bezerra', url: BLOG_URL },
      citation: post.sources.map((source) => ({ '@type': 'CreativeWork', name: source.name, url: source.url })),
    },
    breadcrumbs([['Início', `${SITE.url}/`], ['Blog', BLOG_URL], [post.title, post.url]]),
    ...(post.faqs.length
      ? [
          {
            '@type': 'FAQPage',
            '@id': `${post.url}#faq`,
            mainEntity: post.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answerText },
            })),
          },
        ]
      : []),
  ];
}

function Head({ post }: { post?: Post }) {
  const title = post ? `${post.seoTitle} | ${SITE.name}` : BLOG_TITLE;
  const shareTitle = post?.title ?? BLOG_TITLE;
  const description = post?.description ?? BLOG_DESCRIPTION;
  const url = post?.url ?? BLOG_URL;
  const lead = post ?? POSTS[0];
  const image = post ? cover(post).share : `${SITE.url}/assets/og/og-padrao-v2.png`;
  const { large, small } = cover(lead);
  const graph = { '@context': 'https://schema.org', '@graph': post ? postGraph(post) : indexGraph() };
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={SITE.name} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <link rel="canonical" href={url} />
      <link rel="alternate" type="application/rss+xml" title="Blog de Daniel Bezerra" href="/blog/feed.xml" />
      <link rel="alternate" type="text/markdown" href={post ? `/blog/${post.slug}.md` : '/blog/index.md'} />
      <link
        rel="preload"
        as="image"
        href={large}
        imageSrcSet={`${small} 640w, ${large} 1200w`}
        imageSizes={post ? '(max-width: 1024px) 92vw, 760px' : '(max-width: 900px) 92vw, 680px'}
        fetchPriority="high"
      />
      <meta property="og:type" content={post ? 'article' : 'website'} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={post?.coverAlt ?? 'Daniel Bezerra: tráfego pago para conquistar mais clientes'} />
      {post && (
        <>
          <meta property="article:published_time" content={isoDate(post.date)} />
          <meta property="article:modified_time" content={isoDate(post.updated)} />
          <meta property="article:author" content={author.url} />
          <meta property="article:section" content={post.category} />
        </>
      )}
      <meta name="twitter:card" content="summary_large_image" />
      <script
        type="application/ld+json"
        // "<" escapado: um título com </script> não pode fechar a tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
      />
    </>
  );
}

/** Página do blog a partir do molde blog/index.html; null se o artigo não existe. */
export function renderBlog(template: string, slug?: string): string | null {
  const post = slug ? POSTS.find((item) => item.slug === slug) : undefined;
  if (slug && !post) return null;
  const head = renderToStaticMarkup(<Head post={post} />);
  const body = renderToStaticMarkup(post ? <BlogPost post={post} /> : <BlogIndex />);
  // Os preloads que o React antepõe ao corpo já estão no <head>.
  const content = body.replace(/^(?:<link[^>]*\/>)+/, '');
  for (const mark of ['<!--blog:head-->', '<!--blog:body-->']) {
    if (!template.includes(mark)) throw new Error(`${mark} não encontrado em blog/index.html`);
  }
  return template.replace('<!--blog:head-->', () => head).replace('<!--blog:body-->', () => content);
}

/** Texto completo do artigo para o RSS: endereços inteiros, sem a caixa de rolagem das tabelas. */
const feedHtml = (post: Post) =>
  [
    `<p><strong>${xml(post.answer)}</strong></p>`,
    post.html,
    ...(post.faqs.length
      ? ['<h2>Perguntas frequentes</h2>', ...post.faqs.map((faq) => `<h3>${xml(faq.question)}</h3>${faq.answerHtml}`)]
      : []),
    ...(post.sourcesHtml ? ['<h2>Fontes</h2>', post.sourcesHtml] : []),
  ]
    .join('\n')
    .replace(/<div class="table-scroll"[^>]*>|(?<=<\/table>)<\/div>/g, '')
    .replace(/href="\//g, `href="${SITE.url}/`)
    .replace(/href="#/g, `href="${post.url}#`)
    // "]]>" fecharia o CDATA no meio do texto.
    .replace(/]]>/g, ']]&gt;');

const xml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Arquivos para leitores de RSS, buscadores e agentes de IA. */
export function buildBlogFiles() {
  const list = POSTS.map((post) => `- [${post.title}](${post.url}): ${post.description}`).join('\n');
  const lastUpdate = POSTS.map((post) => post.updated).sort().at(-1)!;
  const rssDate = (date: string) => new Date(isoDate(date)).toUTCString();
  return {
    slugs: POSTS.map((post) => post.slug),
    markdown: {
      index: `# Blog de ${SITE.name}\n\n> ${BLOG_DESCRIPTION}\n\nPágina: ${BLOG_URL}\n\n${list}\n`,
      ...Object.fromEntries(POSTS.map((post) => [post.slug, post.markdown])),
    } as Record<string, string>,
    feed: `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>Blog de ${SITE.name}</title>
<link>${BLOG_URL}</link>
<description>${xml(BLOG_DESCRIPTION)}</description>
<language>pt-BR</language>
<lastBuildDate>${rssDate(lastUpdate)}</lastBuildDate>
<atom:link href="${BLOG_URL}feed.xml" rel="self" type="application/rss+xml"/>
${POSTS.map(
  (post) => `<item>
<title>${xml(post.title)}</title>
<link>${post.url}</link>
<guid isPermaLink="true">${post.url}</guid>
<pubDate>${rssDate(post.date)}</pubDate>
<category>${xml(post.category)}</category>
<dc:creator>${xml(SITE.name)}</dc:creator>
<description>${xml(post.description)}</description>
<media:content url="${cover(post).share}" medium="image" type="image/jpeg" width="1200" height="630">
<media:description>${xml(post.coverAlt)}</media:description>
</media:content>
<content:encoded><![CDATA[${feedHtml(post)}]]></content:encoded>
</item>`,
).join('\n')}
</channel>
</rss>
`,
    sitemap: [{ url: BLOG_URL, updated: lastUpdate, image: '' }, ...POSTS.map((post) => ({ url: post.url, updated: post.updated, image: cover(post).share }))]
      .map(
        ({ url, updated, image }) => `  <url>
    <loc>${url}</loc>
    <lastmod>${updated}</lastmod>${image && `\n    <image:image><image:loc>${image}</image:loc></image:image>`}
  </url>`,
      )
      .join('\n'),
    llms: `- [Todos os artigos](${BLOG_URL}): cada artigo também existe em Markdown, trocando a barra final do endereço por .md.\n${list}`,
    data: POSTS.map((post) => ({
      title: post.title,
      description: post.description,
      answer: post.answer,
      category: post.category,
      keywords: post.keywords,
      published: post.date,
      updated: post.updated,
      url: post.url,
      markdown: `${SITE.url}/blog/${post.slug}.md`,
    })),
  };
}

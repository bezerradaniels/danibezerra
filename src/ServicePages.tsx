import { renderToStaticMarkup } from 'react-dom/server';
import { LineIcon, WhatsAppIcon, type LineIconName } from './components/Icons';
import {
  AdTestIcon,
  BudgetIcon,
  DailyIcon,
  DashboardIcon,
  MetricsIcon,
  ReportIcon,
} from './components/LpIncludeIcons';
import { CERTIFICATIONS, PORTFOLIO, SITE, getWhatsAppUrl } from './data/home';
import { SERVICE_PAGES, type ServicePageData } from './data/servicos';

// Estas páginas são só HTML: nada aqui roda no navegador (ver src/servico.tsx).

const lineIcon = (name: LineIconName) => () => (
  <LineIcon name={name} className="lp-include-icon sv-line-icon" />
);

const ADS = {
    includesTitle: 'O que está incluído na gestão',
    includes: [
      { Icon: DailyIcon, name: 'Acompanhamento diário', detail: 'Confiro suas campanhas todos os dias e faço ajustes toda semana.' },
      { Icon: BudgetIcon, name: 'Gestão do orçamento', detail: 'A verba vai para o que traz cliente, não para buscas erradas.' },
      { Icon: AdTestIcon, name: 'Testes de anúncios', detail: 'Comparo versões e mantenho no ar as que trazem mais contatos.' },
      { Icon: MetricsIcon, name: 'Contatos medidos', detail: 'WhatsApp, ligações e formulários medidos antes de anunciar.' },
      { Icon: ReportIcon, name: 'Relatórios explicados', detail: 'Quem explica os números é quem cuida das suas campanhas.' },
      { Icon: DashboardIcon, name: 'Dashboard exclusivo', detail: 'Você acompanha seus resultados em tempo real.' },
    ],
    stepsTitle: 'Do primeiro contato ao anúncio no ar',
    steps: [
      { title: 'Conversa', text: 'Você me conta o que atende, onde e o que quer vender mais.' },
      { title: 'Medição', text: 'Configuro o que conta como contato: WhatsApp, ligação e formulário.' },
      { title: 'Campanha', text: 'Monto as campanhas e os anúncios. Você aprova antes de publicar.' },
      { title: 'Ajuste semanal', text: 'Corto o que não traz cliente e reforço o que funciona.' },
    ],
    priceTitle: ['Gestão a partir de', 'R$\u00a0400 por mês'],
    price:
      'Valor dos 6 primeiros meses, com 50% de desconto. Depois, a partir de R$\u00a0800 por mês. A verba dos anúncios é à parte.',
    cta: 'Falar no WhatsApp',
    reads: [
      { label: 'Quanto custa anunciar no Google Ads', href: '/blog/quanto-custa-anunciar-no-google-ads/' },
      { label: 'Google Ads ou Meta Ads: qual escolher', href: '/blog/google-ads-ou-meta-ads/' },
    ],
} as const;

const KINDS = {
  ads: ADS,
  trafego: {
    ...ADS,
    includes: [
      { Icon: lineIcon('search'), name: 'Campanhas no Google', detail: 'Anúncios para quem procura o seu serviço na região que você atende.' },
      { Icon: lineIcon('megaphone'), name: 'Instagram e Facebook', detail: 'Públicos, textos e criativos testados para gerar contato.' },
      { Icon: BudgetIcon, name: 'Verba entre os canais', detail: 'O dinheiro vai para o canal que traz contato pelo melhor custo.' },
      { Icon: MetricsIcon, name: 'Contatos medidos', detail: 'WhatsApp, ligações e formulários, com a origem de cada um.' },
      { Icon: DailyIcon, name: 'Acompanhamento diário', detail: 'Confiro as campanhas todos os dias e faço ajustes toda semana.' },
      { Icon: DashboardIcon, name: 'Tudo num só painel', detail: 'Google e Meta lado a lado, com os números explicados por mim.' },
    ],
  },
  seo: {
    includesTitle: 'O que está incluído no SEO',
    includes: [
      { Icon: lineIcon('search'), name: 'Pesquisa de buscas', detail: 'O que o seu cliente digita e quais buscas valem uma página.' },
      { Icon: lineIcon('window'), name: 'Ajustes técnicos', detail: 'Velocidade, indexação, títulos e dados estruturados.' },
      { Icon: lineIcon('chat'), name: 'Páginas de serviço', detail: 'Textos claros, que respondem à dúvida e levam ao contato.' },
      { Icon: lineIcon('pin'), name: 'Perfil da Empresa', detail: 'Cadastro no Google revisado: serviços, horários e endereço.' },
      { Icon: lineIcon('spark'), name: 'Respostas de IA', detail: 'Conteúdo organizado para ChatGPT e Google poderem citar.' },
      { Icon: lineIcon('chart'), name: 'Relatório de buscas', detail: 'Posições, cliques e contatos, explicados sem termos difíceis.' },
    ],
    stepsTitle: 'Do diagnóstico às páginas no ar',
    steps: [
      { title: 'Diagnóstico', text: 'Vejo o que o Google já lê no seu site e o que está travado.' },
      { title: 'Prioridades', text: 'Você recebe uma lista em ordem: o que fazer primeiro e por quê.' },
      { title: 'Ajustes', text: 'Corrijo a parte técnica e escrevo ou refaço as páginas.' },
      { title: 'Acompanhamento', text: 'Olho as buscas no Search Console e decido o próximo passo.' },
    ],
    priceTitle: ['Peça o diagnóstico', 'do seu site'],
    price: 'Me envie o endereço do site e o que você quer vender mais. Eu respondo com as prioridades e o valor.',
    cta: 'Falar sobre SEO',
    reads: [
      { label: 'Como aparecer no ChatGPT e na IA do Google', href: '/blog/como-aparecer-no-chatgpt-e-na-ia-do-google/' },
    ],
  },
  site: {
    includesTitle: 'O que está incluído no site',
    includes: [
      { Icon: lineIcon('window'), name: 'Layout próprio', detail: 'Desenhado para o seu negócio, com as cores e o logo da sua marca.' },
      { Icon: lineIcon('phone'), name: 'Pronto para o celular', detail: 'Leitura fácil e botões do tamanho certo em qualquer tela.' },
      { Icon: lineIcon('chat'), name: 'Contato pelo WhatsApp', detail: 'O cliente chama com um toque, em qualquer parte da página.' },
      { Icon: lineIcon('search'), name: 'Preparado para o Google', detail: 'Títulos, textos e endereço organizados para a busca da sua região.' },
      { Icon: lineIcon('chart'), name: 'Visitas medidas', detail: 'GA4 instalado para você saber de onde vêm os contatos.' },
      { Icon: lineIcon('check'), name: 'Tudo no seu nome', detail: 'Domínio, hospedagem e site ficam com a sua empresa.' },
    ],
    stepsTitle: 'Da conversa ao site no ar',
    steps: [
      { title: 'Conversa', text: 'Você me conta o que vende, para quem e o que o site precisa resolver.' },
      { title: 'Roteiro', text: 'Defino as páginas e escrevo os textos. Você confere antes do layout.' },
      { title: 'Layout', text: 'Você vê o site funcionando no computador e no celular e pede ajustes.' },
      { title: 'No ar', text: 'Publico no seu domínio, com a medição e o Google configurados.' },
    ],
    priceTitle: ['Peça o orçamento', 'do seu site'],
    price: 'Me conte o que a sua empresa faz e quais páginas imagina. Eu respondo com o valor e o que está incluído.',
    cta: 'Pedir orçamento',
    reads: [
      { label: 'Como aparecer no ChatGPT e na IA do Google', href: '/blog/como-aparecer-no-chatgpt-e-na-ia-do-google/' },
    ],
  },
} as const;

const pageUrl = (page: ServicePageData) => `${SITE.url}/${page.slug}/`;

function Head({ page }: { page: ServicePageData }) {
  const url = pageUrl(page);
  const image = `${SITE.url}/assets/og/og-padrao-v2.png`;
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}

const structuredData = (page: ServicePageData) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${pageUrl(page)}#servico`,
      name: page.h1.join(' '),
      serviceType: page.serviceType,
      description: page.description,
      url: pageUrl(page),
      provider: { '@id': `${SITE.url}/#business`, '@type': 'ProfessionalService', name: SITE.name, url: SITE.url },
      areaServed: page.city
        ? { '@type': 'City', name: page.city }
        : { '@type': 'Country', name: 'Brasil' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
});

/** A busca do cliente e o anúncio, ou o resultado comum, que responde a ela. */
function SearchVisual({ search }: { search: NonNullable<ServicePageData['search']> }) {
  const others = (
    <div className="sv-rest">
      <i />
      <i />
      <i />
    </div>
  );
  return (
    <div className="sv-search" aria-hidden="true">
      <p className="sv-query">
        <LineIcon name="search" className="sv-line-icon" />
        <span>{search.query}</span>
      </p>
      {search.organic && others}
      <div className="sv-ad">
        {!search.organic && <p className="sv-ad-label">Patrocinado</p>}
        <p className="sv-ad-name">
          <i>{search.name.charAt(0)}</i>
          {search.name}
        </p>
        <p className="sv-ad-title">{search.headline}</p>
        <p className="sv-ad-text">{search.text}</p>
        <p className="sv-ad-action">
          {search.organic ? <LineIcon name="check" className="sv-line-icon" /> : <WhatsAppIcon />}
          {search.organic ? 'Visita sem pagar pelo clique' : 'Novo contato no WhatsApp'}
        </p>
      </div>
      {!search.organic && others}
    </div>
  );
}

/** Os canais de anúncio e quem cada um alcança. */
function ChannelsVisual({ channels }: { channels: NonNullable<ServicePageData['channels']> }) {
  return (
    <ul className="sv-channels">
      {channels.map((channel) => (
        <li key={channel.where}>
          <LineIcon name={channel.icon} className="sv-line-icon" />
          <div>
            <p className="sv-ad-label">{channel.where}</p>
            <p className="sv-channel-title">{channel.title}</p>
            <p className="sv-ad-text">{channel.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const findWork = (name: string) => {
  const item = PORTFOLIO.find((work) => work.name === name);
  if (!item) throw new Error(`"${name}" não existe em PORTFOLIO (src/data/home.ts)`);
  return item;
};

function SiteVisual({ name }: { name: string }) {
  const item = findWork(name);
  return (
    <figure className="sv-frame">
      <img src={item.webp} alt={item.alt} width={1080} height={600} />
      <figcaption>
        {item.name}, {item.category.toLowerCase()}
      </figcaption>
    </figure>
  );
}

function ServicePage({ page }: { page: ServicePageData }) {
  const kind = KINDS[page.kind];
  const whatsappUrl = getWhatsAppUrl(page.message);
  const cta = (id: string, label: string = kind.cta) => (
    <a
      data-cta={id}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="lp-wa-btn lp-wa-btn--lg"
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
  // O primeiro site já aparece no topo das páginas de criação de sites.
  const works = page.work?.names.slice(page.kind === 'site' ? 1 : 0).map(findWork) ?? [];

  return (
    <div className="lp-shell sv-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(page)) }}
      />
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="lp-header">
        <div className="lp-header-inner">
          <a href="/" className="brand lp-brand" aria-label="Daniel Bezerra - início">
            <span className="brand-word">Dani Bezerra</span>
            <span className="brand-dot" aria-hidden="true" />
          </a>
          <a
            data-cta="whatsapp_servico_topo"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-wa-btn lp-wa-btn--sm"
            aria-label="Falar no WhatsApp"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main id="conteudo" className="lp-main">
        <section className="sv-hero" aria-labelledby="sv-titulo">
          <div className="sv-pitch">
            <h1 id="sv-titulo" className="lp-h1">
              {page.h1[0]} <span className="lp-accent">{page.h1[1]}</span>
            </h1>
            <p className="lp-sub">{page.sub}</p>
            {cta('whatsapp_servico_principal')}
          </div>
          {page.search ? (
            <SearchVisual search={page.search} />
          ) : page.channels ? (
            <ChannelsVisual channels={page.channels} />
          ) : (
            page.work && <SiteVisual name={page.work.names[0]} />
          )}
        </section>

        <section className="sv-band sv-white" aria-labelledby="sv-contraste">
          <h2 id="sv-contraste" className="lp-h2">
            {page.contrast.title}
          </h2>
          <div className="sv-contrast">
            <div className="sv-side sv-side--good">
              <h3>{page.contrast.good.title}</h3>
              <ul>
                {page.contrast.good.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="sv-side">
              <h3>{page.contrast.bad.title}</h3>
              <ul>
                {page.contrast.bad.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="sv-band" aria-labelledby="sv-contexto">
          <div className="sv-context-head">
            <h2 id="sv-contexto" className="lp-h2">
              {page.context.title}
            </h2>
            <p>{page.context.intro}</p>
          </div>
          <ul className="sv-points">
            {page.context.points.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="lp-included" aria-labelledby="sv-incluido">
          <h2 id="sv-incluido" className="lp-h2">
            {kind.includesTitle}
          </h2>
          <ul className="lp-includes">
            {kind.includes.map((item) => (
              <li key={item.name}>
                <item.Icon />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="sv-band sv-white sv-start" aria-labelledby="sv-etapas">
          <h2 id="sv-etapas" className="lp-h2">
            {kind.stepsTitle}
          </h2>
          <div className="journey">
            <ol className="journey-base">
              {kind.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="journey-node" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {cta('whatsapp_servico_etapas')}
        </section>

        {page.work && works.length > 0 && (
          <section className="sv-band" aria-labelledby="sv-trabalhos">
            <h2 id="sv-trabalhos" className="lp-h2">
              {page.work.title}
            </h2>
            <ul className={`sv-works${works.length === 1 ? ' sv-works--one' : ''}`}>
              {works.map((item) => (
                <li key={item.name}>
                  <img src={item.webp} alt={item.alt} width={1080} height={600} loading="lazy" decoding="async" />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`lp-about${works.length ? ' sv-about--white' : ''}`} aria-labelledby="sv-sobre">
          <div className="lp-about-in">
            <img
              className="lp-portrait"
              src="/assets/daniel-bezerra-lp.webp"
              alt="Daniel Bezerra trabalhando com tablet e notebook"
              width={768}
              height={768}
              loading="lazy"
              decoding="async"
            />
            <div className="lp-about-text">
              <h2 id="sv-sobre" className="lp-h2">
                Prazer, eu sou o <span className="lp-accent">Daniel Bezerra</span>
              </h2>
              <p>{page.about}</p>
              <h3 id="sv-certificados">Certificações oficiais Google Ads</h3>
              <ul className="lp-certs" aria-labelledby="sv-certificados">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.url}>
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" aria-label={`${cert.name}: ver certificado`}>
                      <img src={cert.img} alt="" width={200} height={200} loading="lazy" decoding="async" />
                      <span>{cert.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="lp-faq" aria-labelledby="sv-duvidas">
          <div className="sv-faq-head">
            <h2 id="sv-duvidas" className="lp-h2">
              {page.faqTitle}
            </h2>
            <h3>Para ler antes de decidir</h3>
            <ul>
              {kind.reads.map((read) => (
                <li key={read.href}>
                  <a href={read.href}>{read.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lp-faq-list">
            {page.faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-close" aria-labelledby="sv-preco">
          <div className="lp-close-in">
            <h2 id="sv-preco" className="lp-h2">
              {kind.priceTitle[0]} <span className="lp-price">{kind.priceTitle[1]}</span>
            </h2>
            <div className="lp-close-action">
              <p>{kind.price}</p>
              {cta('whatsapp_servico_final')}
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-in">
          <div className="lp-footer-company">
            <p className="lp-footer-name">{SITE.legal.company}</p>
            <p>{SITE.legal.cnpj}</p>
            <p>{SITE.legal.address}</p>
          </div>
          <div className="lp-footer-links">
            <a data-cta="whatsapp_servico_rodape" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp {SITE.whatsappDisplay}
            </a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href="/privacidade/" target="_blank" rel="noopener">
              Política de privacidade
            </a>
          </div>
          <p className="lp-footer-copy">
            © {SITE.legal.year} {SITE.name}
          </p>
        </div>
      </footer>
    </div>
  );
}

/** Página pronta, a partir do molde servico/index.html; null se o endereço não existir. */
export function renderService(template: string, slug: string): string | null {
  const page = SERVICE_PAGES.find((item) => item.slug === slug);
  if (!page) return null;
  for (const mark of ['<!--servico:head-->', '<!--servico:body-->']) {
    if (!template.includes(mark)) throw new Error(`${mark} não encontrado em servico/index.html`);
  }
  // Os preloads que o React antepõe ao corpo ficam de fora.
  const body = renderToStaticMarkup(<ServicePage page={page} />).replace(/^(?:<link[^>]*\/>)+/, '');
  return template
    .replace('<!--servico:head-->', () => renderToStaticMarkup(<Head page={page} />))
    .replace('<!--servico:body-->', () => body);
}

export function buildServiceFiles() {
  const slugs = SERVICE_PAGES.map((page) => page.slug);
  for (const slug of slugs) {
    if (!/^(google-ads-para|(google-ads|trafego-pago|seo|criacao-de-sites)-em)-[a-z0-9-]+$/.test(slug)) {
      throw new Error(`Slug "${slug}" fora do padrão aceito pelo .htaccess`);
    }
  }
  if (new Set(slugs).size !== slugs.length) throw new Error('Há slugs repetidos em src/data/servicos.ts');
  return {
    slugs,
    sitemap: SERVICE_PAGES.map(
      (page) => `  <url>\n    <loc>${pageUrl(page)}</loc>\n    <lastmod>${page.updated}</lastmod>\n  </url>`,
    ).join('\n'),
  };
}

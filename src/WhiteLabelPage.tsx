import { ExperienceCollage } from './components/ExperienceCollage';
import { WhatsAppIcon } from './components/Icons';
import {
  AdTestIcon,
  BudgetIcon,
  DailyIcon,
  DashboardIcon,
  MetricsIcon,
  ReportIcon,
} from './components/LpIncludeIcons';
import { CAREER, CERTIFICATIONS, SITE, getWhatsAppUrl } from './data/home';
import { WL_FAQS, WL_PATH, WL_SPLIT, WL_STEPS } from './data/whitelabel';
import { useMotion } from './useMotion';

const INCLUDES = [
  {
    Icon: DailyIcon,
    name: 'Acompanhamento diário',
    detail: 'Confiro as campanhas todos os dias e faço ajustes toda semana.',
  },
  {
    Icon: BudgetIcon,
    name: 'Gestão do orçamento',
    detail: 'A verba do cliente vai para o que traz contatos, não para buscas erradas.',
  },
  {
    Icon: AdTestIcon,
    name: 'Testes de anúncios',
    detail: 'Comparo versões e mantenho no ar as que trazem mais contatos.',
  },
  {
    Icon: MetricsIcon,
    name: 'GA4 e mensuração',
    detail: 'GA4, Tag Manager, eventos de WhatsApp e API de Conversões configurados.',
  },
  {
    Icon: ReportIcon,
    name: 'Relatórios com a sua marca',
    detail: 'Prontos para enviar ao cliente, com o logo e as cores da agência.',
  },
  {
    Icon: DashboardIcon,
    name: 'Dashboard com o seu logo',
    detail: 'O cliente acompanha os resultados em tempo real no painel da sua agência.',
  },
] as const;

const url = `${SITE.url}${WL_PATH}`;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${url}#servico`,
      name: 'Tráfego pago white label para agências',
      serviceType: 'Gestão de Google Ads e Meta Ads white label',
      description:
        'Gestão de Google Ads e Meta Ads para clientes de agências, com relatórios na marca da agência e termo de sigilo.',
      url,
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Agências de marketing' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: WL_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

export function WhiteLabelPage() {
  useMotion(); // Aplica a preferência de animações pausadas também aqui.
  const whatsappUrl = getWhatsAppUrl(
    'Olá, Daniel! Tenho uma agência e quero saber mais sobre a parceria white label de tráfego pago.',
  );

  const cta = (id: string, label = 'Conversar sobre parceria') => (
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

  return (
    <div className="lp-shell wl-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
            data-cta="whatsapp_wl_topo"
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
        <section className="wl-hero" aria-labelledby="wl-titulo">
          <div className="wl-pitch">
            <h1 id="wl-titulo" className="lp-h1">
              Tráfego pago white label com{' '}
              <span className="lp-accent">16 anos de experiência</span>
            </h1>
            <p className="lp-sub">
              Sua agência vende, eu cuido das campanhas de Google Ads e Meta Ads. O cliente recebe
              tudo com a sua marca.
            </p>
            {cta('whatsapp_wl_principal')}
          </div>
          <ExperienceCollage />
        </section>

        <section className="wl-band wl-about" aria-labelledby="lp-sobre">
          <div className="wl-about-grid">
            <div className="wl-about-text">
              <h2 id="lp-sobre" className="lp-h2">
                Prazer, eu sou o <span className="lp-accent">Daniel Bezerra</span>
              </h2>
              <p>
                Trabalho com tráfego pago, páginas de conversão e dados desde 2010. Já estive em
                agência e em empresas como Conta Azul, Full Cycle e Intuit, então conheço os dois
                lados da mesa.
              </p>
              <p>Quem planeja, mede e ajusta as contas dos seus clientes sou eu.</p>
            </div>
            <div className="lp-about-text wl-certs">
              <h3 id="lp-certificados">Certificações oficiais Google Ads</h3>
              <ul className="lp-certs" aria-labelledby="lp-certificados">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.url}>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${cert.name}: ver certificado`}
                    >
                      <img
                        src={cert.img}
                        alt=""
                        width={200}
                        height={200}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{cert.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wl-career">
            <h3>Trajetória profissional</h3>
            <ol className="career-grid">
              {CAREER.map((item, index) => (
                <li key={item.period} className={index === 0 ? 'is-current' : undefined}>
                  <span className="career-period">{item.period}</span>
                  <strong className="career-company">{item.company}</strong>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wl-band wl-split" aria-labelledby="wl-divisao">
          <h2 id="wl-divisao" className="lp-h2">
            Você cuida do cliente, eu cuido dos anúncios
          </h2>
          <div className="wl-split-grid">
            <div className="wl-side">
              <h3>Sua agência</h3>
              <ul>
                {WL_SPLIT.agency.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="wl-side wl-side--me">
              <h3>Daniel Bezerra</h3>
              <ul>
                {WL_SPLIT.me.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wl-band wl-modes" aria-labelledby="wl-modos">
          <h2 id="wl-modos" className="lp-h2">
            Seu cliente me conhece só se você quiser
          </h2>
          <div className="wl-modes-grid">
            <article>
              <div className="wl-link" aria-hidden="true">
                <span>Cliente</span>
                <i />
                <span className="is-agency">Sua agência</span>
                <i className="is-hidden" />
                <span className="is-me">Daniel</span>
              </div>
              <h3>Falo só com a sua equipe</h3>
              <p>
                Você leva os pedidos e apresenta os resultados. Meu nome não aparece em nenhum
                momento.
              </p>
            </article>
            <article>
              <div className="wl-link" aria-hidden="true">
                <span>Cliente</span>
                <i />
                <span className="wl-team">
                  Sua agência
                  <span className="is-me">Daniel</span>
                </span>
              </div>
              <h3>Entro como parte da equipe</h3>
              <p>
                Participo de reuniões e respondo dúvidas técnicas representando a sua agência.
              </p>
            </article>
          </div>
          <p className="wl-pledge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M12 3l7.5 3v5.5c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5" />
            </svg>
            <span>
              <strong>Nos dois casos, assino um termo de sigilo</strong> e me comprometo a não
              oferecer meus serviços aos seus clientes.
            </span>
          </p>
        </section>

        <section className="lp-included" aria-labelledby="lp-incluido">
          <h2 id="lp-incluido" className="lp-h2">
            O que está incluído em cada conta
          </h2>
          <ul className="lp-includes">
            {INCLUDES.map((item) => (
              <li
                key={item.name}
                onPointerEnter={(event) =>
                  event.pointerType === 'mouse' && event.currentTarget.setAttribute('data-play', '')
                }
                onAnimationEnd={(event) => event.currentTarget.removeAttribute('data-play')}
              >
                <item.Icon />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="wl-band wl-start" aria-labelledby="wl-inicio">
          <h2 id="wl-inicio" className="lp-h2">
            Como a parceria começa
          </h2>
          <div className="journey">
            <ol className="journey-base">
              {WL_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="journey-node" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {cta('whatsapp_wl_inicio')}
        </section>

        <section className="lp-faq" aria-labelledby="lp-duvidas">
          <h2 id="lp-duvidas" className="lp-h2">
            Dúvidas das agências
          </h2>
          <div className="lp-faq-list">
            {WL_FAQS.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-close" aria-labelledby="wl-final">
          <div className="lp-close-in">
            <h2 id="wl-final" className="lp-h2">
              Ofereça tráfego pago <span className="lp-price">sem contratar</span>
            </h2>
            <div className="lp-close-action">
              <p>
                O valor é por conta atendida e varia com o volume. Me conte quantos clientes você
                quer atender e eu preparo a proposta.
              </p>
              {cta('whatsapp_wl_final', 'Pedir uma proposta')}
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
            <a data-cta="whatsapp_wl_rodape" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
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

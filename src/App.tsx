import { useEffect, useRef, useState } from 'react';
import { buildStructuredData } from './agent';
import { ContactForm } from './components/ContactForm';
import { Header } from './components/Header';
import { BrandSymbol, LineIcon, WhatsAppIcon } from './components/Icons';
import { MotionToggle } from './components/MotionToggle';
import { ServiceStage } from './components/ServiceStage';
import { isOnlineHours } from './onlineHours';
import { useHydrated } from './useHydrated';
import { useMediaQuery } from './useMediaQuery';
import { useMotion } from './useMotion';
import { useOffscreenPause } from './useOffscreenPause';
import {
  CAREER,
  CERTIFICATIONS,
  CLIENTS,
  COMPANY_LINKS,
  FAQS,
  METHOD_STEPS,
  NAV_LINKS,
  PORTFOLIO,
  PRICE_INCLUDES,
  PROBLEMS,
  SERVICES,
  SITE,
  getWhatsAppUrl,
  type PortfolioItem,
} from './data/home';

function ProblemVisual({ visual }: { visual: 'dark-funnel' | 'wasted-clicks' | 'weak-page' }) {
  if (visual === 'dark-funnel') {
    return (
      <div
        className="problem-scene"
        role="img"
        aria-label="O clique no anúncio foi registrado, mas conversa e venda ficaram sem registro."
      >
        <div className="scene-funnel" aria-hidden="true">
          <div className="scene-step">
            <span className="scene-dot scene-dot--ok">✓</span>
            <span>
              Clique
              <small>registrado</small>
            </span>
          </div>
          <div className="scene-step">
            <span className="scene-dot scene-dot--miss">?</span>
            <span>
              Conversa
              <small>sem registro</small>
            </span>
          </div>
          <div className="scene-step">
            <span className="scene-dot scene-dot--miss">?</span>
            <span>
              Venda
              <small>sem registro</small>
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (visual === 'wasted-clicks') {
    return (
      <div
        className="problem-scene"
        role="img"
        aria-label="Exemplo de cliques pagos por uma clínica: apenas buscas com intenção de compra trazem cliente."
      >
        <ul className="scene-queries" aria-hidden="true">
          <li className="scene-query--ok">
            <span style={{ color: 'var(--lime)' }}>✓</span>
            implante dentário preço
          </li>
          <li className="scene-query--bad">
            <span style={{ color: '#f0629a' }}>×</span>
            curso de implante
          </li>
          <li className="scene-query--bad">
            <span style={{ color: '#f0629a' }}>×</span>
            vaga de dentista
          </li>
          <li className="scene-query--bad">
            <span style={{ color: '#f0629a' }}>×</span>
            implante grátis
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div
      className="problem-scene"
      role="img"
      aria-label="Exemplo de página lenta, sem oferta clara e sem caminho direto para o WhatsApp."
    >
      <div className="scene-page" aria-hidden="true">
        <span style={{ color: 'var(--night-3)' }}>suaempresa.com.br</span>
        <div className="scene-progress">
          <span />
        </div>
        <div className="scene-page-box">Imagem carregando...</div>
        <strong style={{ color: '#fff', fontWeight: 500 }}>Bem-vindo ao nosso site</strong>
        <div className="scene-page-cta">Cadê o WhatsApp?</div>
      </div>
    </div>
  );
}

const CLIENT_GROUPS = [
  CLIENTS.slice(0, 4),
  CLIENTS.slice(4, 8),
  CLIENTS.slice(8, 11),
  CLIENTS.slice(11),
];

// No desktop: duas fileiras de 7 que se revezam com o mesmo fade.
const CLIENT_ROWS = [CLIENTS.slice(0, 7), CLIENTS.slice(7)];

export function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  // Depende da hora da visita, então o HTML do build sai sempre sem o selo.
  const [isOnline, setIsOnline] = useState(false);
  const hydrated = useHydrated();
  const [clientGroup, setClientGroup] = useState(0);
  const [leavingGroup, setLeavingGroup] = useState<number | null>(null);
  const { motion, togglePaused } = useMotion();
  const clientsVisible = useOffscreenPause();
  // O CSS escolhe qual carrossel aparece; o JS só precisa saber quantos grupos estão girando.
  const clientsInRows = useMediaQuery('(min-width: 1025px)');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setIsOnline(isOnlineHours());
    const timer = window.setInterval(() => {
      setIsOnline(isOnlineHours());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    // Ao trocar de tamanho de tela, recomeça do primeiro grupo.
    setClientGroup(0);
    setLeavingGroup(null);
  }, [clientsInRows]);

  useEffect(() => {
    if (motion !== 'on' || !clientsVisible) return;
    const total = clientsInRows ? CLIENT_ROWS.length : CLIENT_GROUPS.length;
    const timer = window.setInterval(() => {
      setClientGroup((prev) => {
        setLeavingGroup(prev);
        return (prev + 1) % total;
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [motion, clientsVisible, clientsInRows]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxItem]);

  const structuredData = buildStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header />

      {hydrated && motion !== 'reduced' && (
        <MotionToggle paused={motion === 'paused'} onToggle={togglePaused} />
      )}

      <main id="conteudo">
        {/* Hero full-bleed com foto de background */}
        <section className="hero" id="topo" aria-label="Apresentação">
          <picture>
            {/* No celular o hero mostra só o centro da foto: um recorte com metade do peso. */}
            <source media="(max-width: 480px)" srcSet="/assets/hero-bg-mobile.webp" />
            <img
              className="hero-bg"
              src="/assets/hero-bg.webp"
              alt="Daniel Bezerra tomando café enquanto trabalha no notebook em um ambiente moderno"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="hero-inner">
            <div className="hero-copy">
              <h1>
                Tráfego pago para você conquistar{' '}
                <span className="grad-brand">mais clientes</span>
              </h1>
              <p className="hero-sub">
                Gestão de Google Ads e Meta Ads com mensuração real no GA4 para empresas de
                serviços, clínicas e negócios locais gerarem leads todos os dias.
              </p>
              <div className="hero-actions">
                <a
                  className="btn"
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isOnline ? 'Falar no WhatsApp — Estou online agora' : 'Falar no WhatsApp'}
                >
                  <span className="btn-in">
                    <WhatsAppIcon className="btn-icon" />
                    {isOnline ? (
                      <span className="btn-flip" aria-hidden="true">
                        <span className="btn-flip-item">Falar no WhatsApp</span>
                        <span className="btn-flip-item">Estou online agora</span>
                      </span>
                    ) : (
                      <span>Falar no WhatsApp</span>
                    )}
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Faixa de clientes */}
        <section className="clients-band" aria-label="Empresas atendidas">
          <p className="clients-title">Clientes que já confiaram no meu trabalho</p>
          <ul className="sr-only">
            {CLIENTS.map((client) => (
              <li key={client.name}>{client.name}</li>
            ))}
          </ul>
          {[
            { groups: CLIENT_GROUPS, layout: 'groups' },
            { groups: CLIENT_ROWS, layout: 'rows' },
          ].map(({ groups, layout }) => (
            <div
              className={`clients-stage clients-stage--${layout}`}
              aria-hidden="true"
              key={layout}
            >
              {groups.map((group, groupIndex) => {
                const stateClass =
                  groupIndex === clientGroup
                    ? ' is-active'
                    : groupIndex === leavingGroup
                      ? ' is-leaving'
                      : '';
                return (
                  <ul
                    className={`clients-group clients-group--${group.length}${stateClass}`}
                    key={groupIndex}
                  >
                    {group.map((client) => (
                      <li key={client.name}>
                        <img
                          src={client.src}
                          alt=""
                          width={384}
                          height={384}
                          style={client.scale ? { transform: `scale(${client.scale})` } : undefined}
                          loading="lazy"
                          decoding="async"
                        />
                      </li>
                    ))}
                  </ul>
                );
              })}
            </div>
          ))}
        </section>

        {/* Serviços */}
        <section className="section" id="servicos" aria-labelledby="servicos-title">
          <div className="wrap stack-lg">
            <div className="head">
              <h2 id="servicos-title" className="h2">
                Tráfego pago no centro, com{' '}
                <span className="grad-text">páginas e dados</span> no mesmo sistema
              </h2>
              <p className="body-copy">
                Anúncios, página de destino e mensuração passam pela mesma mão, sem ruído entre
                agência, desenvolvedor e comercial.
              </p>
            </div>

            <div className="grid-3">
              {SERVICES.map((service) => (
                <article className="card-g" key={service.key}>
                  <div className="card-g-in">
                    <ServiceStage variant={service.key} />
                    <div className="service-copy">
                      <h3 className="h3">{service.name}</h3>
                      <p className="body-copy">{service.description}</p>
                    </div>
                    <ul className="bullets">
                      {service.bullets.map((bullet) => (
                        <li key={bullet.text}>
                          <span className="bullet-icon" aria-hidden="true">
                            <LineIcon name={bullet.icon} />
                          </span>
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      className="card-link"
                      href="#contato"
                      onClick={() => setSelectedService(service.serviceValue)}
                    >
                      {service.ctaLabel} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Os 3 erros (faixa escura) */}
        <section className="section section--night" aria-labelledby="problema-title">
          <div className="wrap problems-layout">
            <div className="problems-sticky">
              <h2 id="problema-title" className="h2">
                Três erros fazem empresas{' '}
                <span className="grad-brand">queimarem verba</span> em anúncios
              </h2>
              <p className="body-copy body-copy--night">
                Nenhum deles é culpa da plataforma. É falta de estrutura, mensuração e página
                preparada para converter.
              </p>
              <a className="btn" href="#contato">
                <span className="btn-in">
                  Auditar minhas campanhas
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
            </div>

            <ul className="problems-list">
              {PROBLEMS.map((problem) => (
                <li className="problem-row" key={problem.title}>
                  <div className="problem-copy">
                    <h3>{problem.title}</h3>
                    <p>{problem.description}</p>
                  </div>
                  <ProblemVisual visual={problem.visual} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Método */}
        <section className="section section--soft" id="metodo" aria-labelledby="metodo-title">
          <div className="wrap stack-lg">
            <div className="head">
              <h2 id="metodo-title" className="h2">
                Seis etapas, <span className="grad-text">nenhuma surpresa</span> no caminho
              </h2>
              <p className="body-copy">
                As quatro primeiras montam a base de medição e campanhas. As duas últimas giram
                toda semana para cortar desperdícios e escalar o que dá retorno.
              </p>
            </div>

            <ol className="steps">
              {METHOD_STEPS.map((step) => (
                <li key={step.title}>
                  <div className="step-bar-track" aria-hidden="true">
                    <span className="step-bar" style={{ width: `${step.progress}%` }} />
                  </div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="body-copy">{step.description}</p>
                </li>
              ))}
            </ol>

            <div className="method-foot">
              <a
                className="btn"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="btn-in">
                  <WhatsAppIcon />
                  Conversar no WhatsApp
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Portfólio */}
        <section className="section section--night" id="portfolio" aria-labelledby="portfolio-title">
          <div className="wrap stack-lg">
            <div className="head head--center">
              <h2 id="portfolio-title" className="h2">
                Sites que criei, em <span className="grad-brand">segmentos diferentes</span>
              </h2>
              <p className="body-copy body-copy--night">
                Páginas rápidas, pensadas para transformar o clique do Google e do Instagram em
                contato qualificado.
              </p>
            </div>

            <div className="pf-showcase">
              {PORTFOLIO.map((item) => (
                <article className="pf-item" key={item.name}>
                  <div className="pf-media">
                    <button
                      className="pf-frame"
                      type="button"
                      aria-label={`Ampliar projeto ${item.name}`}
                      onClick={() => setLightboxItem(item)}
                    >
                      <div className="pf-browser">
                        <div className="pf-bar" aria-hidden="true">
                          <span className="pf-dots">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="pf-url">{item.url ?? `${item.category}`}</span>
                        </div>
                        <div className="pf-viewport">
                          <picture>
                            <source srcSet={item.webp} type="image/webp" />
                            <img
                              src={item.png}
                              alt={item.alt}
                              width={1080}
                              height={600}
                              loading="lazy"
                              decoding="async"
                            />
                          </picture>
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="pf-body">
                    <div className="pf-head">
                      <h3 className="h3">{item.name}</h3>
                      <span className="pf-cat">{item.category}</span>
                    </div>
                    {item.description && <p className="body-copy">{item.description}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre, trajetória e certificações */}
        <section className="section section--soft" id="sobre" aria-labelledby="sobre-title">
          <div className="wrap stack-lg">
            <div className="about-grid">
              <div className="about-media">
                <h2 id="sobre-title" className="h2">
                  Prazer, eu sou o <span className="grad-text">Daniel Bezerra</span>
                </h2>
                <figure className="about-portrait">
                  <picture>
                    <img
                      src="/assets/daniel-bezerra.jpg?v=2"
                      alt="Daniel Bezerra trabalhando com tablet e notebook em um escritório"
                      width={1000}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </figure>
              </div>

              <div className="about-details">
                <p className="body-copy">
                  Há 16 anos trabalho com tráfego pago, páginas de conversão e dados: três frentes
                  que costumam andar separadas. Eu uno as três na mesma estratégia, e quem ganha é o
                  seu caixa.
                </p>
                <p className="body-copy">
                  Sem gerente de conta nem intermediários. Quem planeja suas campanhas, configura as
                  conversões e explica os números é quem opera na prática.
                </p>
                <ul className="about-points">
                  <li>
                    <span className="check-dot" aria-hidden="true">
                      ✓
                    </span>
                    <span>Contas de anúncio, dados e acessos 100% seus</span>
                  </li>
                  <li>
                    <span className="check-dot" aria-hidden="true">
                      ✓
                    </span>
                    <span>Otimização semanal focada em lead qualificado e ROI</span>
                  </li>
                  <li>
                    <span className="check-dot" aria-hidden="true">
                      ✓
                    </span>
                    <span>Campanhas ligadas a conversões validadas no GA4</span>
                  </li>
                </ul>
                <div>
                  <a className="btn" href="#contato">
                    <span className="btn-in">
                      Conversar sobre o meu projeto
                      <span className="btn-arrow" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="career-block">
              <h3 className="h3">Trajetória profissional</h3>
              <ol className="career-list">
                {CAREER.map((item) => (
                  <li key={item.company}>
                    <span className="career-period">{item.period}</span>
                    <span className="career-company">{item.company}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="certs-block" id="certificacoes">
              <h3 className="h3">Certificações oficiais Google Ads</h3>
              <ul className="certs-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.url}>
                    <a
                      className="cert-row"
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={cert.img}
                        alt=""
                        width={200}
                        height={200}
                        loading="lazy"
                        decoding="async"
                      />
                      <strong>{cert.name}</strong>
                      <span className="cert-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Preço */}
        <section className="section section--night" id="preco" aria-labelledby="preco-title">
          <div className="wrap price-grid">
            <div className="price-offer">
              <h2 id="preco-title" className="h2">
                Google Ads e Meta Ads a partir de{' '}
                <span className="grad-brand">R$&nbsp;400 por mês</span>
              </h2>
              <p className="body-copy body-copy--night">
                É o valor nos 6 primeiros meses, com 50% de desconto. Do 7º mês em diante, a partir
                de R$&nbsp;800 por mês, com as duas plataformas juntas.
              </p>
              <a className="btn" href="#contato">
                <span className="btn-in">
                  Quero meu orçamento
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
            </div>

            <div className="price-scope">
              <h3 className="h3">O que a gestão inclui</h3>
              <ul className="price-points">
                {PRICE_INCLUDES.map((item) => (
                  <li key={item}>
                    <LineIcon name="check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="price-media">
                A verba dos anúncios é separada e paga direto ao Google e à Meta. Recomendo a partir
                de R$&nbsp;1.500 a R$&nbsp;3.000 por mês em mídia.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="wrap faq-grid">
            <div className="head">
              <h2 id="faq-title" className="h2">
                As perguntas <span className="grad-text">antes de fechar</span>
              </h2>
              <p className="body-copy">
                Investimento na gestão, verba mínima recomendada, página de destino e autonomia
                total nas suas contas de anúncio.
              </p>
            </div>

            <div className="faq">
              {FAQS.map((item, idx) => (
                <details className="faq-item" name="faq" key={item.question} open={idx === 0}>
                  <summary>
                    <span>{item.question}</span>
                    <i className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="section section--soft" id="contato" aria-labelledby="contato-title">
          <div className="wrap contact-grid">
            <div className="stack-md">
              <h2 id="contato-title" className="h2">
                Vamos colocar seus anúncios para <span className="grad-text">gerar clientes</span>
              </h2>
              <p className="body-copy">
                Preencha os dados ao lado ou chame direto no WhatsApp. Eu respondo pessoalmente em
                até 1 dia útil.
              </p>

              <ul className="channels">
                <li>
                  <a
                    className="channel"
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="channel-text">
                      <span className="channel-label">WhatsApp</span>
                      <span className="channel-value">{SITE.whatsappDisplay}</span>
                    </span>
                    <span className="channel-go" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
                <li>
                  <a className="channel" href={`mailto:${SITE.email}`}>
                    <span className="channel-text">
                      <span className="channel-label">E-mail</span>
                      <span className="channel-value">{SITE.email}</span>
                    </span>
                    <span className="channel-go" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className="channel"
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="channel-text">
                      <span className="channel-label">Instagram</span>
                      <span className="channel-value">{SITE.instagramHandle}</span>
                    </span>
                    <span className="channel-go" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <ContactForm preselectedService={selectedService} />
          </div>
        </section>
      </main>

      {/* Footer escuro no estilo Mintcode */}
      <footer className="site-footer">
        <div className="footer-in">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand-link" href="#topo" aria-label={`${SITE.name}, voltar ao topo`}>
                <span className="brand-badge">
                  <BrandSymbol width={22} height={22} />
                </span>
                <span className="brand-word">{SITE.name}</span>
              </a>
              <p>
                Especialista em tráfego pago e Google Ads. Campanhas mensuradas, páginas de
                conversão e dados integrados.
              </p>
            </div>

            <div className="footer-col">
              <h3>Navegação</h3>
              {NAV_LINKS.map((item) => (
                <a key={item.href} href={item.href}>
                  <span className="footer-link">{item.label}</span>
                </a>
              ))}
            </div>

            <div className="footer-col">
              <h3>Contato</h3>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <span className="footer-link">WhatsApp · {SITE.whatsappDisplay}</span>
              </a>
              <a href={`mailto:${SITE.email}`}>
                <span className="footer-link">{SITE.email}</span>
              </a>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                <span className="footer-link">Instagram · {SITE.instagramHandle}</span>
              </a>
              <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <span className="footer-link">LinkedIn</span>
              </a>
            </div>

            <div className="footer-col">
              <h3>Empresa</h3>
              {COMPANY_LINKS.map((item) => (
                <a key={item.href} href={item.href}>
                  <span className="footer-link">{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-rule" aria-hidden="true" />

          <div className="footer-bottom">
            <span>
              © {SITE.legal.year} {SITE.name} · {SITE.legal.company} · {SITE.legal.cnpj}
            </span>
            <span>{SITE.legal.address}</span>
          </div>
        </div>
      </footer>

      {/* Lightbox do portfólio */}
      <dialog
        ref={dialogRef}
        className="modal"
        aria-label={lightboxItem ? `Visualização do projeto ${lightboxItem.name}` : 'Projeto'}
        onClose={() => setLightboxItem(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setLightboxItem(null);
        }}
      >
        {lightboxItem && (
          <>
            <div className="pf-modal-head">
              <h3>{lightboxItem.name}</h3>
              {lightboxItem.url && (
                <a
                  href={`https://${lightboxItem.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {lightboxItem.url} ↗
                </a>
              )}
              <button
                className="modal-close"
                type="button"
                aria-label="Fechar visualização"
                onClick={() => setLightboxItem(null)}
              >
                ×
              </button>
            </div>
            <picture>
              <source srcSet={lightboxItem.webp} type="image/webp" />
              <img
                className="pf-modal-img"
                src={lightboxItem.png}
                alt={lightboxItem.alt}
                width={1080}
                height={600}
              />
            </picture>
          </>
        )}
      </dialog>
    </>
  );
}

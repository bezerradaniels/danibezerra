import { useEffect, useRef, useState } from 'react';
import { buildStructuredData } from './agent';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LineIcon, WhatsAppIcon } from './components/Icons';
import { MotionToggle } from './components/MotionToggle';
import { isOnlineHours } from './onlineHours';
import { useHydrated } from './useHydrated';
import { useMediaQuery } from './useMediaQuery';
import { useMotion } from './useMotion';
import { useOffscreenPause } from './useOffscreenPause';
import {
  CAREER,
  CERTIFICATIONS,
  CLIENTS,
  FAQS,
  METHOD_STEPS,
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
            <span style={{ color: '#f28b82' }}>×</span>
            curso de implante
          </li>
          <li className="scene-query--bad">
            <span style={{ color: '#f28b82' }}>×</span>
            vaga de dentista
          </li>
          <li className="scene-query--bad">
            <span style={{ color: '#f28b82' }}>×</span>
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

function ServiceIcon({ variant }: { variant: 'ads' | 'web' | 'data' }) {
  if (variant === 'ads') {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle className="svc-anim-pulse" cx="14" cy="14" r="10.5" />
        <circle cx="14" cy="14" r="6.5" />
        <circle cx="14" cy="14" r="2.25" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (variant === 'web') {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4.5" width="22" height="19" rx="3" />
        <line x1="3" y1="10" x2="25" y2="10" />
        <circle cx="6.5" cy="7.25" r="0.85" fill="currentColor" stroke="none" />
        <circle cx="9.5" cy="7.25" r="0.85" fill="currentColor" stroke="none" />
        <g className="svc-anim-slide">
          <rect x="6.5" y="13.5" width="8.5" height="6.5" rx="1.25" />
          <line x1="18" y1="15" x2="21.5" y2="15" />
          <line x1="18" y1="18.5" x2="20.5" y2="18.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" y1="23" x2="24" y2="23" />
      <rect
        className="svc-anim-bar-1"
        x="6"
        y="15"
        width="3.5"
        height="8"
        rx="1"
        fill="currentColor"
        stroke="none"
      />
      <rect
        className="svc-anim-bar-2"
        x="12.25"
        y="11"
        width="3.5"
        height="12"
        rx="1"
        fill="currentColor"
        stroke="none"
      />
      <rect
        className="svc-anim-bar-3"
        x="18.5"
        y="7"
        width="3.5"
        height="16"
        rx="1"
        fill="currentColor"
        stroke="none"
      />
      <path d="M6 10.5L12 6.5L16.5 8.5L22.5 4" />
      <path d="M19.5 4H22.5V7" />
    </svg>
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

const HERO_WORDS = [
  { text: 'mais clientes', colorClass: 'hero-word--blue' },
  { text: 'mais vendas', colorClass: 'hero-word--green' },
  { text: 'mais contatos', colorClass: 'hero-word--red' },
  { text: 'mais visibilidade', colorClass: 'hero-word--yellow' },
] as const;

export function App() {
  const [heroWordIdx, setHeroWordIdx] = useState(0);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [openFaqs, setOpenFaqs] = useState<boolean[]>(() => FAQS.map((_, idx) => idx === 0));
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
    if (motion !== 'on') return;
    if (document.documentElement.dataset.motion === 'off') return;
    const timer = window.setInterval(() => {
      if (document.documentElement.dataset.motion === 'off') return;
      setHeroWordIdx((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [motion]);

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

  const activeWord = HERO_WORDS[heroWordIdx] ?? HERO_WORDS[0];
  const allFaqsOpen = openFaqs.every(Boolean);
  const toggleAllFaqs = () => {
    setOpenFaqs(FAQS.map(() => !allFaqsOpen));
  };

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
        {/* Hero monumental centralizado com palco amplo abaixo */}
        <section className="hero" id="topo" aria-label="Apresentação">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <h1>
                Tráfego pago para você conquistar{' '}
                <span className="hero-rotator" aria-live="polite">
                  <span key={activeWord.text} className={`hero-word ${activeWord.colorClass}`}>
                    {activeWord.text}
                  </span>
                </span>
              </h1>
              <p className="hero-sub">
                Gestão de Google Ads e Meta Ads com mensuração real no GA4 para sua empresa gerar
                leads todos os dias.
              </p>
              <div className="hero-actions">
                <a
                  className="btn btn--primary"
                  data-cta="whatsapp_hero"
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isOnline ? 'Falar no WhatsApp, online agora' : 'Falar no WhatsApp'}
                >
                  <span className="btn-in">
                    <WhatsAppIcon className="btn-icon" />
                    <span>Falar no WhatsApp</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-stage">
              <picture>
                <source media="(max-width: 480px)" srcSet="/assets/hero-bg-mobile.webp" />
                <img
                  className="hero-portrait"
                  src="/assets/hero-bg.webp"
                  alt="Daniel Bezerra tomando café enquanto trabalha no notebook em um ambiente moderno"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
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
        <section id="servicos" className="section section--slate" aria-labelledby="servicos-title">
          <div className="wrap stack-lg">
            <div className="head head--center">
              <h2 id="servicos-title" className="h2">
                Tráfego pago no centro, com{' '}
                <span className="grad-text">páginas e dados</span> no mesmo sistema
              </h2>
              <p className="body-copy">
                Anúncios, página de destino e mensuração passam pela mesma mão, sem ruído entre
                agência, desenvolvedor e comercial.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.key} className="service-card">
                  <div className="service-icon" aria-hidden="true">
                    <ServiceIcon variant={service.key} />
                  </div>
                  <h3 className="service-card-title">{service.name}</h3>
                  <p className="service-card-desc">{service.description}</p>
                  <ul className="service-points">
                    {service.bullets.map((bullet) => (
                      <li key={bullet.text}>{bullet.text}</li>
                    ))}
                  </ul>
                  <a
                    href="#contato"
                    className="service-link"
                    onClick={() => setSelectedService(service.serviceValue)}
                  >
                    Solicitar este serviço
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Os 3 erros (faixa escura) */}
        <section className="section section--night" aria-labelledby="problema-title">
          <div className="wrap problems-layout">
            <div className="problems-sticky">
              <h2 id="problema-title" className="h2 h2--feature">
                Três erros fazem empresas{' '}
                <span className="grad-brand">queimarem verba</span> em anúncios
              </h2>
              <p className="body-copy body-copy--night">
                Nenhum deles é culpa da plataforma. É falta de estrutura, mensuração e página
                preparada para converter.
              </p>
              <a className="btn btn--primary" href="#contato">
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
              <h2 id="metodo-title" className="h2 h2--feature">
                Seis etapas, <span className="grad-text">nenhuma surpresa</span> no caminho
              </h2>
              <p className="body-copy">
                As quatro primeiras montam a base de medição e campanhas. As duas últimas giram
                toda semana para cortar desperdícios e escalar o que dá retorno.
              </p>
            </div>

            <ol className="steps">
              {METHOD_STEPS.map((step, idx) => (
                <li key={step.title}>
                  <div className="step-bar-track" aria-hidden="true">
                    <span className="step-bar" style={{ width: `${step.progress}%` }} />
                  </div>
                  <h3 className="h3">
                    {idx + 1}. {step.title}
                  </h3>
                  <p className="body-copy">{step.description}</p>
                </li>
              ))}
            </ol>

            <div className="method-foot">
              <a
                className="btn btn--primary"
                data-cta="whatsapp_metodo"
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
              <h2 id="portfolio-title" className="h2 h2--feature">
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
                <h2 id="sobre-title" className="h2 h2--feature">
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
                  <a className="btn btn--primary" href="#contato">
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
              <ol className="career-timeline">
                {CAREER.map((item, index) => (
                  <li
                    key={item.period}
                    className={index === 0 ? 'career-row is-current' : 'career-row'}
                  >
                    <span className="career-period">{item.period}</span>
                    <strong className="career-company">{item.company}</strong>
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
        <section className="section" id="preco" aria-labelledby="preco-title">
          <div className="wrap price-grid">
            <div className="price-offer price-card--featured">
              <h2 id="preco-title" className="h2 h2--feature">
                Google Ads e Meta Ads a partir de{' '}
                <span className="grad-brand">R$&nbsp;400 por mês</span>
              </h2>
              <p className="body-copy">
                É o valor nos 6 primeiros meses, com 50% de desconto. Do 7º mês em diante, a partir
                de R$&nbsp;800 por mês, com as duas plataformas juntas.
              </p>
              <a className="btn btn--primary" href="#contato">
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
        <section className="section section--soft" id="faq" aria-labelledby="faq-title">
          <div className="wrap faq-grid">
            <div className="head faq-head">
              <h2 id="faq-title" className="h2 h2--feature">
                As perguntas <span className="grad-text">antes de fechar</span>
              </h2>
              <p className="body-copy">
                Investimento na gestão, verba mínima recomendada, página de destino e autonomia
                total nas suas contas de anúncio.
              </p>
              <button
                type="button"
                className="faq-toggle-all"
                onClick={toggleAllFaqs}
                aria-expanded={allFaqsOpen}
              >
                {allFaqsOpen ? 'Fechar tudo' : 'Abrir tudo'}
              </button>
            </div>

            <div className="faq">
              {FAQS.map((item, idx) => (
                <details
                  className="faq-item"
                  key={item.question}
                  open={openFaqs[idx]}
                  onToggle={(event) => {
                    const isOpen = event.currentTarget.open;
                    setOpenFaqs((prev) => prev.map((val, i) => (i === idx ? isOpen : val)));
                  }}
                >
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
        <section className="section" id="contato" aria-labelledby="contato-title">
          <div className="wrap contact-grid">
            <div className="stack-md">
              <h2 id="contato-title" className="h2 h2--feature">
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
                    data-cta="whatsapp_contato"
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

      <Footer />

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

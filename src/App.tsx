import { useEffect, useRef, useState } from 'react';
import { buildStructuredData } from './agent';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroAnimation } from './components/HeroAnimation';
import { LineIcon, WhatsAppIcon } from './components/Icons';
import { ServiceGlyph } from './components/ServiceGlyphs';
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
  METHOD_BASE_COUNT,
  METHOD_STEPS,
  PORTFOLIO,
  PRICE_INCLUDES,
  PROBLEMS,
  SERVICE_HIGHLIGHTS,
  SITE,
  getWhatsAppUrl,
  type MethodStep,
  type PortfolioItem,
} from './data/home';

type SceneRow = { mark: '✓' | '×' | '?'; text: string; note?: string };

/* Cada erro vira uma história de três passos: começo → o que deu errado → resultado. */
const PROBLEM_SCENES: Record<
  'dark-funnel' | 'wasted-clicks' | 'weak-page',
  { label: string; start: string; title: string; site?: boolean; rows: SceneRow[]; end: string }
> = {
  'dark-funnel': {
    label:
      'Um cliente comprou, mas o relatório só registrou o clique no anúncio. A conversa no WhatsApp e a venda ficaram sem registro, e não dá para saber qual anúncio vendeu.',
    start: 'Cliente comprou',
    title: 'O que seu relatório mostra',
    rows: [
      { mark: '✓', text: 'Clicou no anúncio', note: 'Registrado' },
      { mark: '?', text: 'Chamou no WhatsApp', note: 'Sem registro' },
      { mark: '?', text: 'Fechou a compra', note: 'Sem registro' },
    ],
    end: 'Qual anúncio vendeu?',
  },
  'wasted-clicks': {
    label:
      'Exemplo de uma clínica que anuncia implante e paga por quatro cliques: um de quem quer comprar e três de quem procurava curso, emprego ou atendimento grátis.',
    start: 'Você anuncia implante',
    title: 'Quem clicou, e você pagou',
    rows: [
      { mark: '✓', text: 'implante dentário preço', note: 'Quer comprar' },
      { mark: '×', text: 'curso de implante', note: 'Quer estudar' },
      { mark: '×', text: 'vaga de dentista', note: 'Quer emprego' },
      { mark: '×', text: 'implante grátis', note: 'Não quer pagar' },
    ],
    end: '3 de 4 cliques perdidos',
  },
  'weak-page': {
    label:
      'A pessoa clicou no anúncio, mas a página demora para abrir, não mostra a oferta e não tem botão de WhatsApp. O cliente foi embora.',
    start: 'Clicou no anúncio',
    title: 'suaempresa.com.br',
    site: true,
    rows: [
      { mark: '×', text: 'Demora para abrir' },
      { mark: '×', text: 'Não mostra a oferta' },
      { mark: '×', text: 'Não tem botão de WhatsApp' },
    ],
    end: 'Cliente foi embora',
  },
};

function ProblemVisual({ visual }: { visual: keyof typeof PROBLEM_SCENES }) {
  const scene = PROBLEM_SCENES[visual];
  return (
    <div className="problem-scene" role="img" aria-label={scene.label}>
      <div className="scene-journey" aria-hidden="true">
        <div className="scene-pill scene-pill--ok">
          <span>✓</span>
          {scene.start}
        </div>
        <div className="scene-browser">
          <div className={`scene-browser-bar${scene.site ? '' : ' scene-browser-bar--title'}`}>
            {scene.site && (
              <>
                <i />
                <i />
                <i />
              </>
            )}
            {scene.title}
          </div>
          {scene.site && (
            <div className="scene-loading">
              <span />
            </div>
          )}
          <ul>
            {scene.rows.map((row) => (
              <li key={row.text} className={row.mark === '✓' ? 'is-ok' : undefined}>
                <span>{row.mark}</span>
                <div>
                  {row.text}
                  {row.note && <small>{row.note}</small>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="scene-pill scene-pill--lost">
          <span>{visual === 'dark-funnel' ? '?' : '×'}</span>
          {scene.end}
        </div>
      </div>
    </div>
  );
}

function JourneyStep({ number, step }: { number: number; step: MethodStep }) {
  return (
    <li>
      <span className="journey-node" aria-hidden="true">
        {number}
      </span>
      <div>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
    </li>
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
  'mais clientes',
  'mais vendas',
  'mais contatos',
  'mais visibilidade',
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
        {/* Hero em duas colunas: texto e animação */}
        <section className="hero" id="topo" aria-label="Apresentação">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              {/* A palavra gira sem parar: o leitor de tela recebe uma frase fixa. */}
              <h1 aria-label={`Tráfego pago para você conquistar ${HERO_WORDS[0]}`}>
                Tráfego pago para você conquistar{' '}
                <span className="hero-rotator">
                  <span key={activeWord} className="hero-word">
                    {activeWord}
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

            <HeroAnimation motion={motion} />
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
        <section id="servicos" className="section section--slate services" aria-labelledby="servicos-title">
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

            <ul className="services-list">
              {SERVICE_HIGHLIGHTS.map((service) => (
                <li key={service.name}>
                  <ServiceGlyph icon={service.icon} />
                  <h3>
                    <a
                      href={service.href ?? '#contato'}
                      onClick={() => service.serviceValue && setSelectedService(service.serviceValue)}
                    >
                      {service.name}
                    </a>
                  </h3>
                  <p>{service.description}</p>
                </li>
              ))}
            </ul>

            <div className="section-cta">
              <a
                className="btn btn--primary"
                data-cta="whatsapp_servicos"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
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
        </section>

        {/* Os 3 erros (faixa escura) */}
        <section className="section section--night problems" aria-labelledby="problema-title">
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
        <section className="section method" id="metodo" aria-labelledby="metodo-title">
          <div className="wrap stack-lg">
            <div className="head method-head">
              <h2 id="metodo-title" className="h2 h2--feature">
                Seis etapas, <span className="grad-text">nenhuma surpresa</span> no caminho
              </h2>
              <p className="body-copy">
                As quatro primeiras montam a base de medição e campanhas. As duas últimas giram
                toda semana para cortar desperdícios e escalar o que dá retorno.
              </p>
            </div>

            <div className="journey">
              <p className="journey-tag">Montagem da base</p>
              <ol className="journey-base">
                {METHOD_STEPS.slice(0, METHOD_BASE_COUNT).map((step, idx) => (
                  <JourneyStep key={step.title} number={idx + 1} step={step} />
                ))}
              </ol>
              <span className="journey-down" aria-hidden="true">
                ↓
              </span>
              <div className="journey-loop">
                <i className="journey-dot" aria-hidden="true" />
                <ol start={METHOD_BASE_COUNT + 1}>
                  {METHOD_STEPS.slice(METHOD_BASE_COUNT).map((step, idx) => (
                    <JourneyStep key={step.title} number={METHOD_BASE_COUNT + idx + 1} step={step} />
                  ))}
                </ol>
                <p className="journey-tag journey-tag--loop">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M20 11a8 8 0 0 0-14.5-3.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 3.5L20 15M20 20v-5h-5" />
                  </svg>
                  Repete toda semana
                </p>
              </div>
            </div>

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
        <section className="section portfolio" id="portfolio" aria-labelledby="portfolio-title">
          <div className="wrap stack-lg">
            <div className="head head--center">
              <h2 id="portfolio-title" className="h2 h2--feature">
                Sites que criei, em <span className="grad-text">segmentos diferentes</span>
              </h2>
              <p className="body-copy">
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

            <div className="section-cta">
              <a
                className="btn btn--primary"
                data-cta="whatsapp_portfolio"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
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
        </section>

        {/* Sobre, trajetória e certificações */}
        <section className="section about" id="sobre" aria-labelledby="sobre-title">
          <div className="wrap stack-lg">
            <div className="about-grid">
              <div className="about-media">
                <h2 id="sobre-title" className="h2 h2--feature">
                  Prazer, eu sou o <span className="grad-text">Daniel Bezerra</span>
                </h2>
                <figure className="about-portrait">
                  <picture>
                    <source
                      srcSet="/assets/daniel-bezerra-320.webp 320w, /assets/daniel-bezerra-768.webp 768w"
                      sizes="(max-width: 560px) 88vw, 460px"
                      type="image/webp"
                    />
                    <img
                      src="/assets/daniel-bezerra.jpg?v=2"
                      alt="Daniel Bezerra trabalhando com tablet e notebook em um escritório"
                      width={768}
                      height={1024}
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
              <ol className="career-grid">
                {CAREER.map((item, index) => (
                  <li key={item.period} className={index === 0 ? 'is-current' : undefined}>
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
        <section className="section pricing" id="preco" aria-labelledby="preco-title">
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
        <section className="section questions" id="faq" aria-labelledby="faq-title">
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
        <section className="section contact" id="contato" aria-labelledby="contato-title">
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

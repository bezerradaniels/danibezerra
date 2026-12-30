import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { WhatsAppIcon } from './components/Icons';
import {
  AdTestIcon,
  BudgetIcon,
  DailyIcon,
  DashboardIcon,
  MetricsIcon,
  ReportIcon,
} from './components/LpIncludeIcons';
import { LpPoster } from './components/LpPoster';
import { PRECO, colado } from './data/dados';
import { CERTIFICATIONS, CLIENTS, FAQS, SITE, getWhatsAppUrl } from './data/home';
import type { LpFunnelProps } from './LpFunnel';
import { useMotion } from './useMotion';

// Com poucos logos, repete a lista para a faixa não ficar com um vazio em telas largas.
const MARQUEE_COPIES = 2 * Math.ceil(14 / CLIENTS.length);

const HERO_WORDS = [
  'mais clientes',
  'mais vendas',
  'mais contatos',
  'mais visibilidade',
] as const;

const LP_INCLUDES = [
  {
    Icon: DailyIcon,
    name: 'Acompanhamento diário',
    detail: 'Confiro suas campanhas todos os dias e faço ajustes toda semana.',
  },
  {
    Icon: BudgetIcon,
    name: 'Gestão do orçamento',
    detail: 'A verba vai para o que traz cliente, não para buscas erradas.',
  },
  {
    Icon: AdTestIcon,
    name: 'Testes de anúncios',
    detail: 'Comparo versões e mantenho no ar as que trazem mais contatos.',
  },
  {
    Icon: MetricsIcon,
    name: 'Configurações de métricas',
    detail: 'Antes de anunciar, deixo os contatos do site e do WhatsApp medidos.',
  },
  {
    Icon: ReportIcon,
    name: 'Relatórios personalizados',
    detail: 'Quem explica os números é quem cuida das suas campanhas.',
  },
  {
    Icon: DashboardIcon,
    name: 'Dashboard exclusivo',
    detail: 'Você acompanha seus resultados em tempo real.',
  },
] as const;

/** As perguntas da home, mais duas sobre o atendimento, que é o que esta página promete. */
const LP_FAQS = [
  ...FAQS.slice(0, 1),
  {
    question: 'Quem vai cuidar das minhas campanhas?',
    answer:
      'Eu mesmo. Planejo as campanhas, configuro as conversões, faço os ajustes e explico os números. Você fala direto comigo, sem intermediários.',
  },
  {
    question: 'Como acompanho os resultados?',
    answer:
      'Você tem um dashboard exclusivo, com os resultados em tempo real, e relatórios personalizados, explicados por quem cuida das suas campanhas.',
  },
  ...FAQS.slice(1),
];

/** Liga o gesto do ícone deste item; `stopIcon` desliga no fim, para poder tocar de novo. */
const playIcon = (item: Element) => item.setAttribute('data-play', '');
const stopIcon = (item: Element) => item.removeAttribute('data-play');

export function LpPage() {
  const { motion, togglePaused } = useMotion();
  const [wordIndex, setWordIndex] = useState(0);

  // As palavras passam uma vez e param em "mais clientes": depois disso, só a animação se move.
  const [wordsDone, setWordsDone] = useState(false);
  useEffect(() => {
    if (motion !== 'on' || wordsDone) return;
    if (typeof document !== 'undefined' && document.documentElement.dataset.motion === 'off')
      return;
    const timer = window.setTimeout(() => {
      const next = (wordIndex + 1) % HERO_WORDS.length;
      setWordIndex(next);
      if (next === 0) setWordsDone(true);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [motion, wordIndex, wordsDone]);

  // A animação vem num arquivo à parte, quando o navegador fica ocioso: ela não atrasa a
  // primeira tela. Quem pede menos movimento fica com o quadro parado e não baixa o arquivo.
  const [Funnel, setFunnel] = useState<ComponentType<LpFunnelProps> | null>(null);
  const reduced = motion === 'reduced';
  useEffect(() => {
    if (reduced) return;
    let active = true;
    const load = () => {
      import('./LpFunnel').then(
        (module) => active && setFunnel(() => module.default),
        () => undefined, // Sem a animação, o quadro parado continua no lugar.
      );
    };
    // O Safari antigo não tem requestIdleCallback.
    const hasIdle = 'requestIdleCallback' in window;
    const id = hasIdle ? window.requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 300);
    return () => {
      active = false;
      if (hasIdle) window.cancelIdleCallback(id as number);
      else clearTimeout(id);
    };
  }, [reduced]);

  // Os ícones fazem o gesto uma vez, em sequência, quando a grade aparece.
  const includesRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = includesRef.current;
    if (!list || !('IntersectionObserver' in window)) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          const column = [...list.children].indexOf(target) % 3;
          timers.push(window.setTimeout(playIcon, 200 + column * 140, target));
        }
      },
      { threshold: 0.6 },
    );
    for (const item of list.children) observer.observe(item);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const activeWord = HERO_WORDS[wordIndex];
  const whatsappUrl = getWhatsAppUrl(
    'Olá, Daniel! Vim pelo anúncio e quero saber mais sobre gestão de tráfego pago.',
  );

  return (
    <div className="lp-shell">
      <header className="lp-header">
        <div className="lp-header-inner">
          <a href="/" className="brand lp-brand" aria-label="Daniel Bezerra - início">
            <span className="brand-word">Dani Bezerra</span>
            <span className="brand-dot" aria-hidden="true" />
          </a>

          <a
            data-cta="whatsapp_lp_topo"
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

      <main className="lp-main">
        <div className="lp-hero">
          <div className="lp-stage">
            <div className="lp-funnel">
              {(!Funnel || reduced) && <LpPoster />}
              {Funnel && !reduced && <Funnel paused={motion === 'paused'} onPausedChange={togglePaused} />}
            </div>
            <p className="lp-funnel-note">Exemplo ilustrativo</p>
          </div>

          <section className="lp-pitch" aria-label="Gestão de tráfego pago">
            <h1 className="lp-h1">
              Gestão de tráfego pago para você conquistar{' '}
              <span className="hero-rotator">
                <span key={activeWord} className="hero-word">
                  {activeWord}
                </span>
              </span>
            </h1>

            <div className="lp-offer">
              <p className="lp-sub">
                Gestão de Google Ads e Meta Ads para sua empresa aparecer para quem está pronto para
                comprar. E você vê quais anúncios trouxeram contatos.
              </p>

              <div className="lp-cta-wrap">
                <a
                  data-cta="whatsapp_lp_principal"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lp-wa-btn lp-wa-btn--lg"
                >
                  <WhatsAppIcon />
                  <span>Falar no WhatsApp</span>
                </a>
                <p className="lp-cta-note">Você fala direto comigo, sem intermediários.</p>
              </div>
            </div>
          </section>
        </div>

        <section className="lp-clients" aria-labelledby="lp-clientes">
          <div className="lp-clients-head">
            <h2 id="lp-clientes" className="lp-clients-title">
              Clientes que já confiaram no meu trabalho
            </h2>
          </div>
          {/* A partir da segunda, as listas são só a emenda do carrossel: o leitor de tela lê a primeira. */}
          <div className="lp-marquee">
            <div className="lp-marquee-track">
              {Array.from({ length: MARQUEE_COPIES }, (_, i) => i > 0).map((copy, i) => (
                <ul key={i} className="lp-logos" aria-hidden={copy || undefined}>
                  {CLIENTS.map((client) => (
                    <li key={client.name}>
                      <img
                        src={client.src}
                        alt={copy ? '' : client.name}
                        width={96}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        style={client.scale ? { transform: `scale(${client.scale})` } : undefined}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-included" aria-labelledby="lp-incluido">
          <h2 id="lp-incluido" className="lp-h2">
            O que está incluído na gestão
          </h2>
          <ul ref={includesRef} className="lp-includes">
            {LP_INCLUDES.map((item) => (
              <li
                key={item.name}
                onPointerEnter={(event) =>
                  event.pointerType === 'mouse' && playIcon(event.currentTarget)
                }
                onAnimationEnd={(event) => stopIcon(event.currentTarget)}
              >
                <item.Icon />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            data-cta="whatsapp_lp_incluido"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-wa-btn lp-wa-btn--lg lp-included-cta"
          >
            <WhatsAppIcon />
            <span>Falar no WhatsApp</span>
          </a>
        </section>

        <section className="lp-about" aria-labelledby="lp-sobre">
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
              <h2 id="lp-sobre" className="lp-h2">
                Prazer, eu sou o <span className="lp-accent">Daniel Bezerra</span>
              </h2>
              <p>
                Há 16 anos trabalho com tráfego pago, páginas de conversão e dados. Quem planeja
                suas campanhas, configura as conversões e explica os números sou eu.
              </p>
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
        </section>

        <section className="lp-faq" aria-labelledby="lp-duvidas">
          <h2 id="lp-duvidas" className="lp-h2">
            Dúvidas frequentes
          </h2>
          <div className="lp-faq-list">
            {LP_FAQS.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-close" aria-labelledby="lp-preco">
          <div className="lp-close-in">
            <h2 id="lp-preco" className="lp-h2">
              Gestão a partir de <span className="lp-price">{colado(PRECO.porMes)}</span>
            </h2>
            <div className="lp-close-action">
              <p>
                {colado(PRECO.curto)}
              </p>
              <a
                data-cta="whatsapp_lp_final"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lp-wa-btn lp-wa-btn--lg lp-wa-btn--light"
              >
                <WhatsAppIcon />
                <span>Falar no WhatsApp</span>
              </a>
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
            <a
              data-cta="whatsapp_lp_rodape"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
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

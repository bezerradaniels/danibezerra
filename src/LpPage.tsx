import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './components/Icons';
import { getWhatsAppUrl } from './data/home';
import { useMotion } from './useMotion';

const HERO_WORDS = [
  { text: 'mais clientes', colorClass: 'hero-word--blue' },
  { text: 'mais vendas', colorClass: 'hero-word--green' },
  { text: 'mais contatos', colorClass: 'hero-word--red' },
  { text: 'mais visibilidade', colorClass: 'hero-word--yellow' },
] as const;

const LP_INCLUDES = [
  'Acompanhamento diário',
  'Gestão do orçamento',
  'Configurações de métricas',
  'Relatórios personalizados',
  'Dashboard exclusivo',
] as const;

export function LpPage() {
  const { motion } = useMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (motion !== 'on') return;
    if (typeof document !== 'undefined' && document.documentElement.dataset.motion === 'off') return;
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [motion]);

  const activeWord = HERO_WORDS[wordIndex];
  const whatsappUrl = getWhatsAppUrl(
    'Olá, Daniel! Vim pelo anúncio e quero saber mais sobre gestão de tráfego pago.'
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
        <div className="lp-grid">
          <section className="lp-pitch" aria-label="Gestão de tráfego pago">
            <h1 className="lp-h1">
              Tráfego pago para você conquistar{' '}
              <span className="hero-rotator">
                <span key={activeWord.text} className={`hero-word ${activeWord.colorClass}`}>
                  {activeWord.text}
                </span>
              </span>
            </h1>

            <p className="lp-sub">
              Gestão de Google Ads e Meta Ads com mensuração real no GA4 para sua empresa aparecer
              para quem está pronto para comprar e gerar contatos todos os dias.
            </p>

            <ul className="lp-includes" aria-label="O que está incluído">
              {LP_INCLUDES.map((item) => (
                <li key={item}>
                  <svg
                    className="lp-include-check"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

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
              <a href="/privacidade/" target="_blank" rel="noopener" className="lp-privacy">
                Política de privacidade
              </a>
            </div>
          </section>

          <div className="lp-visual" aria-hidden="true">
            <div className="lp-canvas">
              <div className="lp-phone">
                <div className="lp-search-bar">
                  <svg className="lp-g-mark" viewBox="0 0 24 24" width="18" height="18">
                    <path fill="#4285F4" d="M21.8 12.23c0-.7-.06-1.4-.18-2.06H12v3.9h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.48z" />
                    <path fill="#34A853" d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.91.61-2.08.98-3.47.98-2.67 0-4.93-1.8-5.74-4.22H2.85v2.64A10.22 10.22 0 0 0 12 22z" />
                    <path fill="#FBBC05" d="M6.26 13.73A6.14 6.14 0 0 1 5.94 12c0-.6.11-1.18.32-1.73V7.63H2.85A10.22 10.22 0 0 0 1.78 12c0 1.65.4 3.21 1.07 4.37l3.41-2.64z" />
                    <path fill="#EA4335" d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.99 14.76 2 12 2A10.22 10.22 0 0 0 2.85 7.63l3.41 2.64C7.07 7.85 9.33 6.05 12 6.05z" />
                  </svg>
                  <span>serviço perto de mim</span>
                </div>

                <div className="lp-tabs-bar">
                  <span className="is-active" />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="lp-ad-block">
                  <span className="lp-ad-label">Patrocinado</span>
                  <div className="lp-ad-head">
                    <span className="lp-ad-favicon" />
                    <div className="lp-ad-meta">
                      <strong>Sua Empresa</strong>
                      <span>suaempresa.com.br</span>
                    </div>
                  </div>
                  <p className="lp-ad-title">Atendimento rápido e orçamento hoje</p>
                  <p className="lp-ad-copy">
                    Apareça no topo do Google para quem busca exatamente o que você oferece.
                  </p>
                  <div className="lp-ad-cta">
                    <WhatsAppIcon />
                    <span>Chamar no WhatsApp</span>
                  </div>
                </div>

                <div className="lp-lead-toast">
                  <span className="lp-lead-icon">
                    <WhatsAppIcon />
                  </span>
                  <div className="lp-lead-text">
                    <strong>Novo contato recebido</strong>
                    <span>Olá! Vi o anúncio no Google e quero orçamento.</span>
                  </div>
                </div>

                <div className="lp-rest">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="lp-rest">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

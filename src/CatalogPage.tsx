import { useEffect, useState } from 'react';
import { CatalogIcon } from './components/CatalogIcons';
import { CatalogStage } from './components/CatalogStage';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LineIcon, WhatsAppIcon } from './components/Icons';
import { MotionToggle } from './components/MotionToggle';
import {
  CATALOG_COMPARISON,
  CATALOG_DEMO_URL,
  CATALOG_FAQS,
  CATALOG_FEATURES,
  CATALOG_MESSAGE,
  CATALOG_NAV,
  CATALOG_ONBOARDING,
  CATALOG_PRICE,
  PROMO_DATES,
  CATALOG_PROMO_MESSAGE,
  CATALOG_SERVICE,
  CATALOG_SHARED,
  CATALOG_STEPS,
  isPromoOn,
  money,
} from './data/catalog';
import { readStoreName } from './draft';
import { CLIENTS, SITE, getWhatsAppUrl } from './data/home';
import { useHydrated } from './useHydrated';
import { useMotion } from './useMotion';
import { useOffscreenPause } from './useOffscreenPause';

// O mesmo valor no HTML do build e na hidratação; depois o navegador confere a data real.
const PROMO_AT_BUILD = isPromoOn(__BUILD_TIME__);

const CONTACT_CLIENTS = CLIENTS.filter((client) => client.catalog);

// A primeira é a que vai no HTML do build e a que fica sem animação.
const HERO_CHANNELS = ['WhatsApp', 'Instagram', 'TikTok'];

const url = `${SITE.url}/catalogo/`;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${url}#servico`,
      name: 'Criação de catálogo de produtos',
      description:
        'Catálogo de produtos com pedidos fechados pelo WhatsApp, sem checkout, para comércio local.',
      url,
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      offers: { '@type': 'Offer', price: CATALOG_PRICE.full, priceCurrency: 'BRL', url },
    },
    {
      '@type': 'FAQPage',
      mainEntity: CATALOG_FAQS.filter((item) => !item.promoOnly).map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

export function CatalogPage() {
  const hydrated = useHydrated();
  const { motion, togglePaused } = useMotion();
  const [promo, setPromo] = useState(PROMO_AT_BUILD);
  // Quem deu nome à loja na demonstração é recebido com ele no contato.
  const [storeName, setStoreName] = useState('');
  const [openQuestions, setOpenQuestions] = useState<Set<string>>(() =>
    CATALOG_FAQS[0] ? new Set([CATALOG_FAQS[0].question]) : new Set(),
  );
  const [channelIndex, setChannelIndex] = useState(0);
  useOffscreenPause();

  useEffect(() => {
    if (motion !== 'on') return;
    const timer = window.setInterval(() => {
      if (document.documentElement.dataset.motion === 'off') return;
      setChannelIndex((prev) => (prev + 1) % HERO_CHANNELS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [motion]);

  useEffect(() => {
    setPromo(isPromoOn(Date.now()));
    setStoreName(readStoreName());
  }, []);

  const channel = HERO_CHANNELS[channelIndex] ?? HERO_CHANNELS[0];
  const whatsapp = getWhatsAppUrl(promo ? CATALOG_PROMO_MESSAGE : CATALOG_MESSAGE);
  const faqs = CATALOG_FAQS.filter((item) => promo || !item.promoOnly);
  const allFaqsOpen = faqs.length > 0 && faqs.every((item) => openQuestions.has(item.question));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header links={CATALOG_NAV} homeHref="/" whatsappMessage={CATALOG_MESSAGE} />

      <main id="conteudo" className="cat-page">
        <section className="cat-hero" id="topo" aria-label="Apresentação">
          <div className="wrap cat-hero-grid">
            <div className="cat-hero-copy">
              <h1>
                Catálogo de produtos que vende{' '}
                <span className="cat-hero-line">
                  pelo{' '}
                  <span className="hero-rotator">
                    <span key={channel} className="hero-word grad-brand">
                      {channel}
                    </span>
                  </span>
                </span>
              </h1>
              <p className="hero-sub">
                Mostre seus produtos como em uma loja virtual, sem checkout. O pedido chega no seu
                WhatsApp e você fecha a venda.
              </p>
              <div className="hero-actions">
                <a className="btn" data-cta="whatsapp_catalogo_hero" href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <span className="btn-in">
                    <WhatsAppIcon />
                    Quero meu catálogo
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </a>
              </div>
              <p className="cat-hero-price">
                {promo ? (
                  <>
                    <strong>{money(CATALOG_PRICE.promo)}</strong> para quem chamar até {PROMO_DATES.last}
                  </>
                ) : (
                  <>
                    <strong>{money(CATALOG_PRICE.cash)}</strong> à vista ou {money(CATALOG_PRICE.full)} parcelado
                  </>
                )}
              </p>
            </div>
            <div className="cat-stage-wrap">
              <div className="cat-stage-frame">
                <CatalogStage />
              </div>
              {hydrated && motion !== 'reduced' && (
                <MotionToggle paused={motion === 'paused'} onToggle={togglePaused} />
              )}
            </div>
          </div>
        </section>

        <section className="section" id="comparativo" aria-labelledby="comparativo-title">
          <div className="wrap stack-lg">
            <div className="head">
              <h2 id="comparativo-title" className="h2">
                A vitrine de uma loja virtual, sem o peso de administrar uma
              </h2>
              <p className="body-copy">
                Para o cliente, a experiência de escolher é a mesma. Para você, sai a parte que dá
                trabalho todo dia.
              </p>
            </div>

            <div className="cat-shared">
              <h3 className="cat-shared-title">O que os dois entregam</h3>
              <ul className="cat-shared-list">
                {CATALOG_SHARED.map((item) => (
                  <li key={item.title}>
                    <CatalogIcon name={item.icon} />
                    <div>
                      <h4 className="h3">{item.title}</h4>
                      <p className="body-copy">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cat-versus">
              <div className="cat-versus-head" aria-hidden="true">
                <span>Na loja virtual, você precisa</span>
                <span>No catálogo</span>
              </div>
              <ul>
                {CATALOG_COMPARISON.map((row) => (
                  <li key={row.store}>
                    <p className="cat-versus-store">
                      <span className="cat-versus-label">Na loja virtual: </span>
                      {row.store}
                    </p>
                    <p className="cat-versus-catalog">
                      <LineIcon name="check" />
                      <span>
                        <span className="cat-versus-label">No catálogo: </span>
                        {row.catalog}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a className="cat-demo-link" href={CATALOG_DEMO_URL}>
                Abrir um catálogo de exemplo
              </a>
            </div>
          </div>
        </section>

        <section
          className="section cat-how"
          id="como-funciona"
          aria-labelledby="como-funciona-title"
        >
          <div className="wrap stack-lg">
            <div className="head">
              <h2 id="como-funciona-title" className="h2">
                Feito para o comércio local, que vende conversando
              </h2>
              <p className="body-copy">
                Seu cliente quer perguntar o tamanho, combinar a entrega e saber se tem na loja. O
                catálogo leva essa conversa para o WhatsApp já com os produtos escolhidos.
              </p>
            </div>
            <ol className="cat-steps">
              {CATALOG_STEPS.map((step, index) => (
                <li key={step.title}>
                  <div className="step-bar-track" aria-hidden="true">
                    <span className="step-bar" style={{ width: `${(index + 1) * 25}%` }} />
                  </div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="body-copy">{step.description}</p>
                </li>
              ))}
            </ol>
            <div>
              <a className="btn" href={CATALOG_DEMO_URL}>
                <span className="btn-in">
                  Fazer um pedido de exemplo
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="section cat-beige" id="recursos" aria-labelledby="recursos-title">
          <div className="wrap cat-included">
            <div className="head">
              <h2 id="recursos-title" className="h2">
                O que já vem no seu catálogo
              </h2>
            </div>
            <ul className="cat-features">
              {CATALOG_FEATURES.map((feature) => (
                <li key={feature.title}>
                  <CatalogIcon name={feature.icon} />
                  <div>
                    <h3 className="h3">{feature.title}</h3>
                    <p className="body-copy">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section pricing" id="preco" aria-labelledby="preco-title">
          <div className="wrap price-grid">
            <div className="price-offer price-card price-card--featured">
              <h2 id="preco-title" className="h2">
                {promo ? (
                  <>
                    Seu catálogo por{' '}
                    <span className="grad-brand">{money(CATALOG_PRICE.promo)}</span>
                  </>
                ) : (
                  <>
                    Seu catálogo por{' '}
                    <span className="grad-brand">{money(CATALOG_PRICE.cash)} à vista</span>
                  </>
                )}
              </h2>
              <p className="body-copy">
                {promo
                  ? `Valor promocional para quem chamar no WhatsApp ou enviar o formulário até ${PROMO_DATES.lastFull}.`
                  : CATALOG_PRICE.cashDiscount ? `Valor com ${CATALOG_PRICE.cashDiscount}% de desconto no pagamento à vista.` : 'O mesmo valor à vista ou parcelado sem juros.'}
              </p>
              <p className="cat-price-kind">
                Pagamento único pela criação. Domínio e hospedagem à parte.
              </p>
              <a className="btn" data-cta="whatsapp_catalogo_preco" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="btn-in">
                  <WhatsAppIcon />
                  {promo ? 'Garantir o valor promocional' : 'Quero meu catálogo'}
                </span>
              </a>
            </div>

            <div className="price-scope price-card">
              <h3 className="h3">{promo ? `A partir de ${PROMO_DATES.next}` : 'Formas de pagamento'}</h3>
              <dl className="cat-prices">
                <div>
                  <dt>À vista{CATALOG_PRICE.cashDiscount ? `, com ${CATALOG_PRICE.cashDiscount}% de desconto` : ''}</dt>
                  <dd>{money(CATALOG_PRICE.cash)}</dd>
                </div>
                <div>
                  <dt>Parcelado sem juros</dt>
                  <dd>{money(CATALOG_PRICE.full)}</dd>
                </div>
              </dl>
              <p className="price-media">
                O número de parcelas é combinado no WhatsApp. A gestão de anúncios no Google e no
                Instagram é contratada à parte, e a verba de mídia é paga direto às plataformas.
              </p>
            </div>
          </div>
        </section>

        <section className="section cat-beige" aria-labelledby="depois-title">
          <div className="wrap stack-lg">
            <div className="head">
              <h2 id="depois-title" className="h2">
                Da primeira conversa ao catálogo no ar
              </h2>
              <p className="body-copy">
                A parte técnica fica comigo. Você cuida do que conhece melhor: os seus produtos.
              </p>
            </div>
            <ol className="cat-after-list">
              {CATALOG_ONBOARDING.map((step) => (
                <li key={step.title}>
                  <h3 className="h3">{step.title}</h3>
                  <p className="body-copy">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section questions" id="duvidas" aria-labelledby="duvidas-title">
          <div className="wrap faq-grid">
            <div className="head faq-head">
              <h2 id="duvidas-title" className="h2">
                Dúvidas sobre o catálogo
              </h2>
              <button
                type="button"
                className="faq-toggle-all"
                aria-expanded={allFaqsOpen}
                onClick={() =>
                  setOpenQuestions(
                    allFaqsOpen ? new Set() : new Set(faqs.map((item) => item.question)),
                  )
                }
              >
                {allFaqsOpen ? 'Fechar tudo' : 'Abrir tudo'}
              </button>
            </div>
            <div className="faq">
              {faqs.map((item) => (
                <details
                  className="faq-item"
                  key={item.question}
                  open={openQuestions.has(item.question)}
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenQuestions((prev) => {
                        const next = new Set(prev);
                        if (next.has(item.question)) next.delete(item.question);
                        else next.add(item.question);
                        return next;
                      });
                    }}
                  >
                    <span>{item.question}</span>
                    <i className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contato" aria-labelledby="contato-title">
          <div className="wrap contact-grid">
            <div className="stack-md">
              <h2 id="contato-title" className="h2">
                {storeName
                  ? `${storeName}: vamos colocar seus produtos no ar`
                  : 'Vamos colocar seus produtos no ar'}
              </h2>
              <p className="body-copy">
                Preencha os dados ou chame direto no WhatsApp. Eu respondo pessoalmente em até 1 dia
                útil.
              </p>
              <a className="btn" data-cta="whatsapp_catalogo_contato" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="btn-in">
                  <WhatsAppIcon />
                  Conversar no WhatsApp
                </span>
              </a>
              <div className="cat-person">
                <img
                  src="/assets/daniel-bezerra-320.webp"
                  alt="Daniel Bezerra trabalhando com tablet e notebook em um escritório"
                  width={320}
                  height={427}
                  loading="lazy"
                  decoding="async"
                />
                <p>
                  <strong>Daniel Bezerra</strong>
                  16 anos em tráfego pago e páginas de conversão, com certificação oficial do Google
                  Ads. <a href="/about/">Conheça meu trabalho</a>
                </p>
              </div>
              {CONTACT_CLIENTS.length > 0 && (
                <div className="cat-clients">
                  <p>Algumas empresas que já atendi</p>
                  <ul>
                    {CONTACT_CLIENTS.map((client) => (
                      <li key={client.name}>
                        <img
                          src={client.src}
                          alt={client.name}
                          width={384}
                          height={384}
                          loading="lazy"
                          decoding="async"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <ContactForm
              preselectedService={CATALOG_SERVICE}
              submitLabel="Quero meu catálogo"
              requestName="pedido de catálogo"
              messageLabel="Sobre a sua loja (opcional)"
              messagePlaceholder="O que você vende e quantos produtos tem, mais ou menos?"
              note={
                promo
                  ? `Catálogo por ${money(CATALOG_PRICE.promo)} para quem enviar até ${PROMO_DATES.last}.`
                  : `Catálogo por ${money(CATALOG_PRICE.cash)} à vista ou ${money(CATALOG_PRICE.full)} parcelado sem juros.`
              }
            />
          </div>
        </section>
      </main>

      <Footer links={CATALOG_NAV} homeHref="/" whatsappMessage={CATALOG_MESSAGE} />
    </>
  );
}

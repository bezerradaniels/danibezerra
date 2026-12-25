import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { DemoBag } from './components/DemoBag';
import { WhatsAppIcon } from './components/Icons';
import { ProductArt, type Product } from './components/ProductArt';
import { money } from './data/catalog';
import { DEMO_CATEGORIES, DEMO_COUPON, DEMO_PRODUCTS, type DemoCategory } from './data/demo';
import {
  STORE_NAME_MAX,
  draftStoreMessage,
  readStoreName,
  saveStoreName,
} from './draft';
import { useMotion } from './useMotion';

type Cart = Partial<Record<Product, number>>;

const MAX_QTY = 99;
const DEFAULT_STORE = 'Sua Loja';

type Delivery = 'retirar' | 'receber';

const DELIVERY: Record<Delivery, { label: string; reply: string }> = {
  retirar: { label: 'Vou retirar', reply: 'Combinado! Avisamos por aqui quando estiver separado.' },
  receber: { label: 'Receber em casa', reply: 'Combinado! Pode mandar o endereço por aqui.' },
};

/** O produto faz um arco do cartão até a sacola (ou até o atalho, quando ela está fora da tela). */
function flyToOrder(card: Element | null | undefined) {
  const art = card?.querySelector('.demo-art svg');
  const bag = document.querySelector('.demo-bag');
  if (!art || !bag) return;
  const from = art.getBoundingClientRect();
  const bagBox = bag.getBoundingClientRect();
  const bagInView = bagBox.top >= 0 && bagBox.bottom <= window.innerHeight;
  const target = bagInView ? bag : document.querySelector('.demo-float');
  if (!target) return;
  const to = target.getBoundingClientRect();
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height * 0.35 - (from.top + from.height / 2);

  // Um elemento anda na horizontal e o outro na vertical: a diferença de ritmo faz o arco.
  const flyer = document.createElement('div');
  flyer.className = 'demo-flyer';
  flyer.setAttribute('aria-hidden', 'true');
  Object.assign(flyer.style, {
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
  });
  const copy = art.cloneNode(true) as SVGElement;
  flyer.append(copy);
  document.body.append(flyer);
  const lift = Math.min(0, dy) - 70;
  const timing = { duration: 560, fill: 'forwards' as const };
  copy.animate(
    [
      { transform: 'none', easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' },
      { transform: `translateY(${lift}px) scale(0.8) rotate(-10deg)`, offset: 0.45, easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' },
      { transform: `translateY(${dy}px) scale(0.3) rotate(12deg)` },
    ],
    timing,
  );
  const flight = flyer.animate(
    [{ transform: 'none' }, { transform: `translateX(${dx}px)` }],
    { ...timing, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' },
  );
  flight.onfinish = () => {
    flyer.remove();
    target.animate(
      [{ transform: 'none' }, { transform: 'scale(1.03, 0.95)' }, { transform: 'none' }],
      { duration: 260, easing: 'ease-out' },
    );
  };
  flight.oncancel = () => flyer.remove();
}

const count = (value: number) => `${value} ${value === 1 ? 'item' : 'itens'}`;

export function DemoPage() {
  const [category, setCategory] = useState<DemoCategory | null>(null);
  const [cart, setCart] = useState<Cart>({});
  const [couponText, setCouponText] = useState('');
  const [couponOn, setCouponOn] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [sent, setSent] = useState(false);
  const orderTitle = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const orderRef = useRef<HTMLElement>(null);
  const [orderVisible, setOrderVisible] = useState(false);
  const { motion } = useMotion();
  const [storeName, setStoreName] = useState('');
  const [typing, setTyping] = useState(false);
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const choiceRef = useRef<HTMLDivElement>(null);
  const store = storeName.trim() || DEFAULT_STORE;

  useEffect(() => setStoreName(readStoreName()), []);

  // A loja "digita" antes de cada resposta; com as animações desligadas, responde na hora.
  useEffect(() => {
    if (!typing) return;
    const timer = window.setTimeout(() => setTyping(false), motion === 'on' ? 1100 : 0);
    return () => window.clearTimeout(timer);
  }, [typing, motion]);

  useEffect(() => {
    if (delivery) choiceRef.current?.focus({ preventScroll: true });
  }, [delivery]);

  // Com o pedido na tela, o atalho flutuante "Ver pedido" some.
  useEffect(() => {
    if (!orderRef.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setOrderVisible(entry.isIntersecting), {
      rootMargin: '0px 0px -120px 0px',
    });
    observer.observe(orderRef.current);
    return () => observer.disconnect();
  }, []);

  // Ao trocar o pedido pela conversa (e na volta), o foco acompanha o novo conteúdo.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    orderTitle.current?.focus({ preventScroll: true });
    orderTitle.current?.scrollIntoView({ block: 'nearest' });
  }, [sent]);

  const products = DEMO_PRODUCTS.filter((item) => !category || item.category === category);
  const lines = DEMO_PRODUCTS.flatMap((item) => {
    const qty = cart[item.id] ?? 0;
    return qty > 0 ? [{ ...item, qty }] : [];
  });
  const items = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.qty * line.price, 0);
  const discount = couponOn ? Math.round(subtotal * DEMO_COUPON.rate * 100) / 100 : 0;
  const total = subtotal - discount;

  const change = (event: MouseEvent<HTMLButtonElement>, id: Product, step: number) => {
    // "Adicionar" vira o seletor de quantidade (e vice-versa): o foco vai para o botão que entrou.
    const card = event.currentTarget.closest('li');
    const next = (cart[id] ?? 0) + step;
    if (next === 0 || (next === 1 && step === 1)) {
      window.setTimeout(() => {
        const buttons = card?.querySelectorAll('button');
        buttons?.[buttons.length - 1]?.focus();
      });
    }
    if (step > 0 && motion === 'on') window.requestAnimationFrame(() => flyToOrder(card));
    setSent(false);
    setDelivery(null);
    setCart((current) => ({
      ...current,
      [id]: Math.min(MAX_QTY, Math.max(0, (current[id] ?? 0) + step)),
    }));
  };

  const applyCoupon = (event: FormEvent) => {
    event.preventDefault();
    if (couponText.trim().toUpperCase() === DEMO_COUPON.code) {
      setCouponOn(true);
      setCouponError('');
    } else {
      setCouponError(`Cupom não encontrado. Nesta demonstração, use ${DEMO_COUPON.code}.`);
    }
  };

  const send = () => {
    moveFocus.current = true;
    setDelivery(null);
    setTyping(true);
    setSent(true);
  };

  const restart = () => {
    moveFocus.current = true;
    setCart({});
    setDelivery(null);
    setCouponText('');
    setCouponOn(false);
    setCouponError('');
    setSent(false);
  };

  return (
    <div className="demo">
      <a className="skip-link" href="#produtos">
        Pular para os produtos
      </a>
      <div className="demo-notice">
        <p>
          <strong>Demonstração.</strong> Loja, produtos e preços são fictícios, e nenhum pedido é
          enviado.
        </p>
        <a href="/catalogo/">Voltar para o serviço</a>
      </div>

      <header className="demo-header">
        <div>
          <h1>{store}</h1>
          <p>Escolha os produtos, monte o pedido e envie pelo WhatsApp.</p>
        </div>
        <div className="demo-name">
          <label htmlFor="nome-loja">Veja com o nome da sua loja</label>
          <input
            id="nome-loja"
            value={storeName}
            maxLength={STORE_NAME_MAX}
            autoComplete="organization"
            placeholder="Digite o nome"
            onChange={(event) => {
              setStoreName(event.target.value);
              saveStoreName(event.target.value);
            }}
          />
        </div>
      </header>

      <main className="demo-main">
        <section id="produtos" aria-labelledby="produtos-title">
          <div className="demo-bar">
            <h2 id="produtos-title">Produtos</h2>
            <div className="demo-filters" role="group" aria-label="Filtrar por categoria">
              <button type="button" aria-pressed={!category} onClick={() => setCategory(null)}>
                Todos
              </button>
              {DEMO_CATEGORIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <ul className="demo-products">
            {products.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <li key={item.id}>
                  <div className="demo-art" style={{ background: item.tint }}>
                    <svg viewBox="-46 -40 92 80" aria-hidden="true">
                      <ProductArt name={item.id} />
                    </svg>
                  </div>
                  <h3>{item.name}</h3>
                  <p className="demo-detail">{item.detail}</p>
                  <p className="demo-price">{money(item.price)}</p>
                  {qty === 0 ? (
                    <button
                      type="button"
                      className="demo-add"
                      aria-label={`Adicionar ${item.name}`}
                      onClick={(event) => change(event, item.id, 1)}
                    >
                      Adicionar
                    </button>
                  ) : (
                    <div className="demo-qty" role="group" aria-label={`Quantidade de ${item.name}`}>
                      <button type="button" aria-label="Tirar um" onClick={(event) => change(event, item.id, -1)}>
                        −
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        aria-label="Colocar mais um"
                        disabled={qty >= MAX_QTY}
                        onClick={(event) => change(event, item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section ref={orderRef} className="demo-order" id="pedido" aria-labelledby="pedido-title">
          {sent ? (
            <>
              <h2 id="pedido-title" ref={orderTitle} tabIndex={-1}>
                O pedido chega assim no WhatsApp da loja
              </h2>
              <div className="demo-chat">
                <p className="demo-chat-name">
                  <WhatsAppIcon />
                  {store}
                </p>
                <div className="demo-messages" role="log" aria-label="Conversa de exemplo">
                  <div className="demo-bubble">
                    <p>Olá! Quero fazer este pedido:</p>
                    <ul>
                      {lines.map((line) => (
                        <li key={line.id}>
                          {line.qty}x {line.name}, {money(line.qty * line.price)}
                        </li>
                      ))}
                    </ul>
                    {couponOn && <p>Cupom {DEMO_COUPON.code}: −{money(discount)}</p>}
                    <p>
                      <strong>Total: {money(total)}</strong>
                    </p>
                    <svg className="demo-ticks" viewBox="0 0 22 12" aria-hidden="true">
                      <path d="m1 6 4 4 8-9M9 8.5l1.5 1.5 8-9" />
                    </svg>
                  </div>
                  {(!typing || delivery) && (
                    <div className="demo-bubble demo-bubble--store">
                      <p>
                        Oi! Recebemos seu pedido de {count(items)}. Prefere retirar na loja ou
                        receber em casa?
                      </p>
                    </div>
                  )}
                  {delivery && (
                    <div className="demo-bubble" ref={choiceRef} tabIndex={-1}>
                      <p>{DELIVERY[delivery].label}</p>
                    </div>
                  )}
                  {delivery && !typing && (
                    <div className="demo-bubble demo-bubble--store">
                      <p>{DELIVERY[delivery].reply}</p>
                    </div>
                  )}
                  {typing && (
                    <div className="demo-bubble demo-bubble--store demo-typing">
                      <span className="demo-hidden">A loja está digitando</span>
                      <i />
                      <i />
                      <i />
                    </div>
                  )}
                </div>
                {!delivery && !typing && (
                  <div className="demo-replies" role="group" aria-label="Responder como cliente">
                    {(Object.keys(DELIVERY) as Delivery[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setDelivery(key);
                          setTyping(true);
                        }}
                      >
                        {DELIVERY[key].label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <p className="demo-detail">
                {delivery && !typing
                  ? 'Pronto: tudo combinado sem página de pagamento. O valor a loja acerta na mesma conversa.'
                  : 'Agora responda como se fosse o cliente e veja a venda ser combinada.'}
              </p>
              <a
                className="demo-send"
                href="/catalogo/#contato"
                onClick={() => draftStoreMessage(storeName)}
              >
                Quero um catálogo assim
              </a>
              <button type="button" className="demo-restart" onClick={restart}>
                Fazer outro pedido
              </button>
            </>
          ) : (
            <>
              <h2 id="pedido-title" ref={orderTitle} tabIndex={-1}>
                Seu pedido
              </h2>
              <DemoBag
                products={lines.map((line) => line.id)}
                initial={store.charAt(0).toUpperCase()}
              />
              {lines.length === 0 ? (
                <p className="demo-detail">
                  A sacola ainda está vazia. Toque em “Adicionar” em um produto para começar.
                </p>
              ) : (
                <>
                  <ul className="demo-lines">
                    {lines.map((line) => (
                      <li key={line.id}>
                        <span>
                          {line.qty}x {line.name}
                        </span>
                        <span>{money(line.qty * line.price)}</span>
                      </li>
                    ))}
                  </ul>
                  {couponOn ? (
                    <p className="demo-line">
                      <span>Cupom {DEMO_COUPON.code}</span>
                      <span>−{money(discount)}</span>
                    </p>
                  ) : (
                    <form className="demo-coupon" onSubmit={applyCoupon} noValidate>
                      <label htmlFor="cupom">Cupom (experimente {DEMO_COUPON.code})</label>
                      <div>
                        <input
                          id="cupom"
                          value={couponText}
                          autoComplete="off"
                          autoCapitalize="characters"
                          aria-invalid={couponError ? true : undefined}
                          aria-describedby={couponError ? 'cupom-erro' : undefined}
                          onChange={(event) => setCouponText(event.target.value)}
                        />
                        <button type="submit">Aplicar</button>
                      </div>
                      {couponError && (
                        <p id="cupom-erro" className="demo-error" role="alert">
                          {couponError}
                        </p>
                      )}
                    </form>
                  )}
                  <p className="demo-line demo-total">
                    <span>Total</span>
                    <span>{money(total)}</span>
                  </p>
                  <button type="button" className="demo-send" onClick={send}>
                    <WhatsAppIcon />
                    Enviar pedido
                  </button>
                </>
              )}
            </>
          )}
        </section>
      </main>

      <p className="demo-status" role="status">
        {items > 0 && !sent ? `${count(items)} no pedido, total ${money(total)}` : ''}
      </p>
      {items > 0 && !sent && !orderVisible && (
        <a className="demo-float" href="#pedido">
          <span>Ver pedido ({count(items)})</span>
          <span>{money(total)}</span>
        </a>
      )}
    </div>
  );
}

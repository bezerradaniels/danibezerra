import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/blog.css';
import { BLOG_MESSAGE, BLOG_NAV } from './blogNav';
import { Header } from './components/Header';
import { recordVisit } from './visita';

recordVisit();

// O artigo já vem pronto no HTML (src/BlogPages.tsx); só o menu precisa do React.
hydrateRoot(
  document.getElementById('blog-header')!,
  <StrictMode>
    <Header links={BLOG_NAV} homeHref="/" activeHref="/blog/" whatsappMessage={BLOG_MESSAGE} />
  </StrictMode>,
);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const isStill = () => reduced.matches || ['paused', 'reduced'].includes(document.documentElement.dataset.motion ?? '');

// Sumário: aberto no computador, recolhido no celular (o estado inicial vem de src/BlogPages.tsx).
const toc = document.querySelector<HTMLDetailsElement>('.toc');
if (toc) {
  const wide = window.matchMedia('(min-width: 1025px)');
  wide.addEventListener('change', () => {
    toc.open = wide.matches;
  });
  for (const link of toc.querySelectorAll('a')) {
    link.addEventListener('click', () => {
      if (!wide.matches) toc.open = false;
    });
  }
}

// Convite: a mensagem "chega digitando" ao abrir a página. Repete uma vez no meio da leitura
// e outra no fim; em uma coluna, quando o convite aparece na tela.
const cta = document.querySelector<HTMLElement>('.post-cta');
const article = document.querySelector<HTMLElement>('.post-main > .prose');
if (cta && article) {
  const replay = () => {
    if (isStill() || cta.matches(':hover, :focus-within')) return;
    cta.classList.remove('is-playing');
    void cta.offsetWidth;
    cta.classList.add('is-playing');
  };
  const onEnter = (target: Element, rootMargin: string) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        replay();
      },
      { rootMargin },
    );
    observer.observe(target);
  };
  if (window.matchMedia('(min-width: 1025px)').matches) {
    const headings = article.querySelectorAll('h2');
    const middle = headings[Math.floor(headings.length / 2)];
    const end = document.querySelector('.post-faq, .post-sources, .post-author');
    if (middle) onEnter(middle, '0px 0px -40%');
    if (end) onEnter(end, '0px 0px -40%');
  } else {
    onEnter(cta, '0px');
  }
}

// Barra do WhatsApp no celular: entra quando a leitura começa e sai quando a matéria termina.
const bar = document.querySelector<HTMLAnchorElement>('.post-bar');
const prose = document.querySelector<HTMLElement>('.post-main > .prose');
if (bar && prose) {
  // As mensagens se alternam enquanto a barra está à vista; sem animação, fica só a primeira.
  const messages = [...bar.querySelectorAll<HTMLElement>('.post-bar-msg')];
  let current = 0;
  let timer = 0;
  const swap = () => {
    // Não troca o link debaixo do dedo nem de quem navega pelo teclado.
    if (isStill() || document.hidden || bar.matches(':active, :focus-visible')) return;
    current = (current + 1) % messages.length;
    bar.classList.add('is-cycling');
    messages.forEach((message, index) => message.classList.toggle('is-active', index === current));
    bar.href = messages[current].dataset.href!;
    bar.dataset.cta = messages[current].dataset.id;
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    const { top, bottom } = prose.getBoundingClientRect();
    const reading = top < window.innerHeight * 0.5 && bottom > window.innerHeight * 0.5;
    bar.classList.toggle('is-on', reading);
    // A chegada roda uma vez; nas próximas a barra só desliza.
    if (reading) bar.classList.add('is-played');
    if (reading && !timer) timer = window.setInterval(swap, 8000);
    if (!reading) {
      window.clearInterval(timer);
      timer = 0;
    }
  };
  const request = () => {
    if (!ticking) requestAnimationFrame(update);
    ticking = true;
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

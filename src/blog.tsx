import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import './styles/blog.css';
import { BLOG_MESSAGE, BLOG_NAV } from './blogNav';
import { Header } from './components/Header';

// O artigo já vem pronto no HTML (src/BlogPages.tsx); só o menu precisa do React.
hydrateRoot(
  document.getElementById('blog-header')!,
  <StrictMode>
    <Header links={BLOG_NAV} homeHref="/" activeHref="/blog/" whatsappMessage={BLOG_MESSAGE} />
  </StrictMode>,
);

// Sumário: aberto ao lado do texto no computador, recolhido no celular.
const toc = document.querySelector<HTMLDetailsElement>('.toc');
if (toc) {
  const wide = window.matchMedia('(min-width: 1025px)');
  const sync = () => {
    toc.open = wide.matches;
  };
  sync();
  wide.addEventListener('change', sync);

  const links = [...toc.querySelectorAll<HTMLAnchorElement>('a')];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1))!);
  let ticking = false;
  const mark = () => {
    ticking = false;
    let current = -1;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top < 140) current = index;
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) requestAnimationFrame(mark);
      ticking = true;
    },
    { passive: true },
  );
  mark();
  for (const link of links) {
    link.addEventListener('click', () => {
      if (!wide.matches) toc.open = false;
    });
  }
}

// Barra do WhatsApp no celular: entra quando a leitura começa e sai quando a matéria termina.
const bar = document.querySelector<HTMLAnchorElement>('.post-bar');
const prose = document.querySelector<HTMLElement>('.post-main > .prose');
if (bar && prose) {
  // As mensagens se alternam enquanto a barra está à vista; sem animação, fica só a primeira.
  const messages = [...bar.querySelectorAll<HTMLElement>('.post-bar-msg')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer = 0;
  const swap = () => {
    const still = reduced.matches || ['paused', 'reduced'].includes(document.documentElement.dataset.motion ?? '');
    // Não troca o link debaixo do dedo nem de quem navega pelo teclado.
    if (still || document.hidden || bar.matches(':active, :focus-visible')) return;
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

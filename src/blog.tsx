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

import { HOME_NAV_LINKS } from './components/Header';

// As seções do menu ficam na página inicial; fora dela o link precisa da barra.
export const BLOG_NAV = HOME_NAV_LINKS.map((item) => ({
  label: item.label,
  href: item.href.startsWith('#') ? `/${item.href}` : item.href,
}));

export const BLOG_MESSAGE = 'Oi, Daniel! Queria falar sobre tráfego pago.';

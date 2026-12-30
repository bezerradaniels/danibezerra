import { useEffect, useRef, useState } from 'react';
import { SITE, getWhatsAppUrl } from '../data/home';
import { isOnlineHours } from '../onlineHours';
import { WhatsAppIcon } from './Icons';

export const HOME_NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Método', href: '#metodo' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Preço', href: '#preco' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Blog', href: '/blog/' },
] as const;

interface HeaderProps {
  links?: readonly { label: string; href: string }[];
  homeHref?: string;
  /** Link do menu que é a própria página, fora das seções. */
  activeHref?: string;
  whatsappMessage?: string;
}

export function Header({
  links = HOME_NAV_LINKS,
  homeHref = '#topo',
  activeHref,
  whatsappMessage,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState('');
  // Depende da hora da visita, então o HTML do build sai sempre offline para hidratar igual.
  const [isOnline, setIsOnline] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const online = isOnlineHours();
      setIsOnline(online);
      // O texto do botão sai do CSS por esta marca. O <head> das páginas a repõe antes de
      // desenhar, para o botão não trocar de tamanho a cada página aberta.
      document.documentElement.toggleAttribute('data-online', online);
      try {
        if (online) window.sessionStorage.setItem('online_agora', '1');
        else window.sessionStorage.removeItem('online_agora');
      } catch {
        // Sem armazenamento, o texto só é acertado quando o JS carrega.
      }
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // A seção no meio da tela é a atual; fora de todas (hero, contato), nenhuma fica marcada.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(`#${entry.target.id}`);
          else visible.delete(`#${entry.target.id}`);
        }
        setCurrent(links.find((item) => visible.has(item.href))?.href ?? '');
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const item of links) {
      const section = item.href.startsWith('#') && document.getElementById(item.href.slice(1));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);

    // Com o menu aberto, o Tab não passa para a página que está atrás dele.
    const blocked: HTMLElement[] = [];
    let node: HTMLElement | null = headerRef.current;
    while (node && node !== document.body) {
      for (const sibling of node.parentElement?.children ?? []) {
        if (sibling === node || !(sibling instanceof HTMLElement) || sibling.inert) continue;
        sibling.inert = true;
        blocked.push(sibling);
      }
      node = node.parentElement;
    }

    // No desktop o botão do menu some: fecha, para a página não ficar bloqueada.
    const desktop = window.matchMedia('(min-width: 769px)');
    const onDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', onDesktop);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
      for (const element of blocked) element.inert = false;
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-pill">
        <a
          className="brand-link"
          href={homeHref}
          aria-label={`${SITE.name}, voltar ao início`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-word">
            Dani Bezerra
            <span className="brand-dot" aria-hidden="true" />
          </span>
        </a>

        <a
          className="header-wa"
          data-cta="whatsapp_topo"
          href={getWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isOnline ? 'Falar no WhatsApp, online agora' : 'Falar no WhatsApp'}
          onClick={() => setMenuOpen(false)}
        >
          <WhatsAppIcon />
        </a>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-nav"
          aria-label="Navegação principal"
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
        >
          <div className="nav-links">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={current === item.href || activeHref === item.href ? 'true' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            className="nav-cta"
            data-cta="whatsapp_menu"
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isOnline ? 'Falar no WhatsApp, online agora' : 'Falar no WhatsApp'}
            onClick={() => setMenuOpen(false)}
          >
            <WhatsAppIcon />
            <span className="cta-offline">WhatsApp</span>
            <span className="cta-online">Online agora</span>
          </a>
        </nav>
      </div>

      {menuOpen && (
        <div
          className="nav-scrim"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}

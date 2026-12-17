import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE, getWhatsAppUrl } from '../data/home';
import { BrandSymbol, WhatsAppIcon } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className={`header-pill${scrolled ? ' is-scrolled' : ''}`}>
        <a
          className="brand-link"
          href="#topo"
          aria-label={`${SITE.name}, voltar ao início`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-badge">
            <BrandSymbol width={22} height={22} />
          </span>
          <span className="brand-word">{SITE.name}</span>
        </a>

        <a
          className="header-wa"
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          onClick={() => setMenuOpen(false)}
        >
          <WhatsAppIcon />
        </a>

        <button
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
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            className="nav-cta"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <WhatsAppIcon />
            WhatsApp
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

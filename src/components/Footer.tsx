import { COMPANY_LINKS, SITE, getWhatsAppUrl } from '../data/home';
import { HOME_NAV_LINKS } from './Header';

interface FooterProps {
  links?: readonly { label: string; href: string }[];
  homeHref?: string;
  whatsappMessage?: string;
}

export function Footer({
  links = HOME_NAV_LINKS,
  homeHref = '#topo',
  whatsappMessage,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-in">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand-link" href={homeHref} aria-label={`${SITE.name}, voltar ao topo`}>
              <span className="brand-word">
                Dani Bezerra
                <span className="brand-dot" aria-hidden="true" />
              </span>
            </a>
            <p>
              Especialista em tráfego pago e Google Ads. Campanhas mensuradas, páginas de
              conversão, catálogos de produtos e dados integrados.
            </p>
          </div>

          <div className="footer-col">
            <h3>Navegação</h3>
            {links.map((item) => (
              <a key={item.href} href={item.href}>
                <span className="footer-link">{item.label}</span>
              </a>
            ))}
          </div>

          <div className="footer-col">
            <h3>Contato</h3>
            <a data-cta="whatsapp_rodape" href={getWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer">
              <span className="footer-link">WhatsApp · {SITE.whatsappDisplay}</span>
            </a>
            <a href={`mailto:${SITE.email}`}>
              <span className="footer-link">{SITE.email}</span>
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
              <span className="footer-link">Instagram · {SITE.instagramHandle}</span>
            </a>
            <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <span className="footer-link">LinkedIn</span>
            </a>
          </div>

          <div className="footer-col">
            <h3>Empresa</h3>
            {COMPANY_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                <span className="footer-link">{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-rule" aria-hidden="true" />

        <div className="footer-bottom">
          <span>
            © {SITE.legal.year} {SITE.name} · {SITE.legal.company} · {SITE.legal.cnpj}
          </span>
          <span>{SITE.legal.address}</span>
        </div>
      </div>
    </footer>
  );
}

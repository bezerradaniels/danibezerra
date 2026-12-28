import { CAREER, CERTIFICATIONS } from '../data/home';

/** Só as cinco passagens mais recentes; a trajetória inteira está logo abaixo, na página. */
const RECENT = CAREER.slice(0, 5);

/** Foto com os cartões da experiência em volta. O texto se repete na seção seguinte. */
export function ExperienceCollage() {
  return (
    <div className="wl-collage">
      <img
        className="wl-photo"
        src="/assets/daniel-bezerra-sorrindo.webp"
        alt="Daniel Bezerra sorrindo"
        width={800}
        height={1000}
        fetchPriority="high"
      />
      <div aria-hidden="true">
        <span className="wl-chip wl-chip--google">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="5" strokeLinecap="round">
            <path d="M12 5 5 18" stroke="#fbbc04" />
            <path d="m12 5 7 13" stroke="#1a73e8" />
            <path d="M5 18h.01" stroke="#188038" />
          </svg>
          Google Ads
        </span>
        <span className="wl-chip wl-chip--meta">
          <svg viewBox="0 0 24 24">
            <path
              fill="#0866ff"
              d="M12 21C5.5 16.4 2.5 13 2.5 8.9A5.3 5.3 0 0 1 12 5.7a5.3 5.3 0 0 1 9.5 3.2c0 4.1-3 7.5-9.5 12.1z"
            />
          </svg>
          Meta Ads
        </span>
        <span className="wl-chip wl-chip--ga4">
          <svg viewBox="0 0 24 24" fill="#ff8000">
            <rect x="3" y="13" width="5" height="8" rx="1.5" />
            <rect x="9.5" y="8" width="5" height="13" rx="1.5" />
            <rect x="16" y="3" width="5" height="18" rx="1.5" />
          </svg>
          GA4
        </span>

        <div className="wl-card wl-card--career">
          <p>Por onde passei</p>
          <ul>
            {RECENT.map((item) => (
              <li key={item.company}>{item.company}</li>
            ))}
          </ul>
        </div>

        <div className="wl-card wl-card--certs">
          <p>Certificações Google Ads</p>
          <div>
            {CERTIFICATIONS.slice(0, 3).map((cert) => (
              <img key={cert.url} src={cert.img} alt="" width={200} height={200} decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

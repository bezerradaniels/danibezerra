// Ícones próprios da página de catálogo: traço na cor do texto e um detalhe
// preenchido com cor da marca.
export type CatalogIconName =
  | 'storefront'
  | 'link'
  | 'coupon'
  | 'order'
  | 'mobile'
  | 'boxes'
  | 'trend'
  | 'megaphone';

export function CatalogIcon({ name }: { name: CatalogIconName }) {
  return (
    <svg className="cat-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {name === 'storefront' && (
        <>
          <path className="cat-icon-accent" d="M9 9h30l4 10a5.7 5.7 0 0 1-11.3 0 5.7 5.7 0 0 1-11.4 0 5.7 5.7 0 0 1-11.3 0z" />
          <path d="M9 9h30l4 10a5.7 5.7 0 0 1-11.3 0 5.7 5.7 0 0 1-11.4 0 5.7 5.7 0 0 1-11.3 0z" />
          <path d="M9 24.5V40h30V24.5M20 40V30h8v10" />
        </>
      )}
      {name === 'link' && (
        <>
          <path className="cat-icon-accent" d="M21 27a7 7 0 0 0 10 0l7-7a7 7 0 0 0-10-10l-7 7a7 7 0 0 0 0 10z" />
          <path d="M21 27a7 7 0 0 0 10 0l7-7a7 7 0 0 0-10-10l-2.5 2.5" />
          <path d="M27 21a7 7 0 0 0-10 0l-7 7a7 7 0 0 0 10 10l2.5-2.5" />
        </>
      )}
      {name === 'coupon' && (
        <>
          <path className="cat-icon-accent" d="M7 13h23v22H7v-7a4 4 0 0 0 0-8z" />
          <path d="M7 13h34v7a4 4 0 0 0 0 8v7H7v-7a4 4 0 0 0 0-8zM30 14v3M30 22.5v3M30 31v3" />
          <path d="m15 29 8-10M15.5 20h.1M22.5 28h.1" />
        </>
      )}
      {name === 'order' && (
        <>
          <path className="cat-icon-accent" d="M9 16h30l-3 25H12z" />
          <path d="M9 16h30l-3 25H12zM17 21v-7a7 7 0 0 1 14 0v7M18 31l4 4 8-8" />
        </>
      )}
      {name === 'mobile' && (
        <>
          <rect className="cat-icon-accent" x="13" y="5" width="22" height="38" rx="5" />
          <rect x="13" y="5" width="22" height="38" rx="5" />
          <path d="M21 37h6M19 14h10M19 21h10M19 28h5" />
        </>
      )}
      {name === 'boxes' && (
        <>
          <rect className="cat-icon-accent" x="15" y="7" width="18" height="17" rx="3" />
          <rect x="15" y="7" width="18" height="17" rx="3" />
          <rect x="5" y="24" width="19" height="17" rx="3" />
          <rect x="24" y="24" width="19" height="17" rx="3" />
          <path d="M21 13h6M11.5 30h6M30.5 30h6" />
        </>
      )}
      {name === 'trend' && (
        <>
          <path className="cat-icon-accent" d="m7 34 11-11 8 7 15-17v28H7z" />
          <path d="M7 7v34h34M7 34l11-11 8 7 15-17M31 13h10v10" />
        </>
      )}
      {name === 'megaphone' && (
        <>
          <path className="cat-icon-accent" d="m16 17 20-10v30L16 27z" />
          <path d="M8 17h8l20-10v30L16 27H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM16 17v10" />
          <path d="m12 27 3 13h6l-3-12M41 17a7 7 0 0 1 0 10" />
        </>
      )}
    </svg>
  );
}

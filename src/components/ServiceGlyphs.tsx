import type { ServiceHighlight } from '../data/home';

/** Ícones chapados da seção de serviços: a cor vem de `color`; os recortes usam o fundo da seção. */
const GLYPHS: Record<ServiceHighlight['icon'], React.ReactNode> = {
  search: (
    <>
      <circle cx="27" cy="27" r="18" fill="none" stroke="currentColor" strokeWidth="7" />
      <path d="M41 41 56 56" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  heart: (
    <path
      d="M32 56C15 44 6 35 6 23.5C6 15 12.5 9 20 9C25.5 9 29.8 12 32 16.5C34.2 12 38.5 9 44 9C51.5 9 58 15 58 23.5C58 35 49 44 32 56Z"
      fill="currentColor"
    />
  ),
  page: (
    <>
      <rect x="11" y="4" width="42" height="56" rx="8" fill="currentColor" />
      <path className="glyph-cut" d="M21 17H43M21 27H35" />
      <rect className="glyph-fill" x="19" y="40" width="26" height="10" rx="5" />
    </>
  ),
  site: (
    <>
      <path d="M12 8H52A8 8 0 0 1 60 16V20H4V16A8 8 0 0 1 12 8Z" fill="currentColor" />
      <path d="M4 25H60V48A8 8 0 0 1 52 56H12A8 8 0 0 1 4 48Z" fill="currentColor" />
      <path className="glyph-cut" d="M14 36H28M14 45H23" />
      <rect className="glyph-fill" x="36" y="33" width="15" height="15" rx="3" />
    </>
  ),
  chart: (
    <>
      <rect x="6" y="34" width="14" height="24" rx="4" fill="currentColor" />
      <rect x="25" y="20" width="14" height="38" rx="4" fill="currentColor" />
      <rect x="44" y="6" width="14" height="52" rx="4" fill="currentColor" />
    </>
  ),
  rank: (
    <>
      <circle cx="32" cy="32" r="21" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="32" cy="32" r="11" fill="currentColor" />
      <path
        d="M32 3V11M32 53V61M3 32H11M53 32H61"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
  spark: (
    <>
      <path
        d="M14 6H50A10 10 0 0 1 60 16V38A10 10 0 0 1 50 48H32L18 60V48H14A10 10 0 0 1 4 38V16A10 10 0 0 1 14 6Z"
        fill="currentColor"
      />
      <path className="glyph-fill" d="M32 13Q34 25 46 27Q34 29 32 41Q30 29 18 27Q30 25 32 13Z" />
    </>
  ),
  catalog: (
    <>
      <path d="M22 20V15A10 10 0 0 1 42 15V20" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d="M12 19H52L57 52A7 7 0 0 1 50 60H14A7 7 0 0 1 7 52Z" fill="currentColor" />
      <path className="glyph-cut" d="M23 32C23 45 41 45 41 32" />
    </>
  ),
};

export function ServiceGlyph({ icon }: { icon: ServiceHighlight['icon'] }) {
  return (
    <svg className="service-glyph" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {GLYPHS[icon]}
    </svg>
  );
}

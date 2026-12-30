/**
 * Quadro parado da primeira etapa da animação, já no HTML: aparece enquanto o
 * FunnelMotionHero carrega e continua no lugar se ele não carregar. As medidas são as mesmas
 * dos enquadramentos de lá (1 unidade = 1% da largura).
 */
const WIDE = {
  className: 'lp-poster lp-poster--wide',
  height: 56.25,
  panel: { x: 5, y: 4, w: 90, h: 47 },
  left: 8,
  right: 92,
  headerY: 8.5,
  kpis: [
    { label: 'Cliques', value: '1.284', x: 8 },
    { label: 'CTR', value: '8,4%', x: 29.5 },
    { label: 'Conversões', value: '96', x: 51 },
    { label: 'ROAS', value: '6,2x', x: 72.5 },
  ],
  kpi: { y: 13, w: 19.5, h: 12 },
  chart: { x: 8, y: 30, w: 41, h: 17 },
  keyword: { x: 53, y: 28, w: 39, h: 20 },
};

const COMPACT = {
  className: 'lp-poster lp-poster--compact',
  height: 66.67,
  panel: { x: 3, y: 3, w: 94, h: 56 },
  left: 7,
  right: 93,
  headerY: 8.5,
  kpis: [
    { label: 'Cliques', value: '1.284', x: 7 },
    { label: 'Conversões', value: '96', x: 36.3 },
    { label: 'ROAS', value: '6,2x', x: 65.6 },
  ],
  kpi: { y: 13.5, w: 27.4, h: 15 },
  chart: { x: 7, y: 34, w: 38, h: 20 },
  keyword: { x: 49, y: 32, w: 44, h: 23 },
};

const VALUES = [0.12, 0.26, 0.2, 0.42, 0.5, 0.72, 0.92];

/** A mesma curva Catmull-Rom da animação, em Bézier. */
function curve({ x, y, w, h }: { x: number; y: number; w: number; h: number }): string {
  const last = VALUES.length - 1;
  const at = (i: number) => {
    const index = Math.min(last, Math.max(0, i));
    return { px: x + (i / last) * w, py: y + (1 - VALUES[index]) * h };
  };
  const n = (value: number) => Number(value.toFixed(2));
  let path = `M${n(at(0).px)} ${n(at(0).py)}`;
  for (let i = 0; i < last; i += 1) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    path += `C${n(b.px + (c.px - b.px) / 3)} ${n(b.py + (c.py - a.py) / 6)} ${n(c.px - (c.px - b.px) / 3)} ${n(c.py - (d.py - b.py) / 6)} ${n(c.px)} ${n(c.py)}`;
  }
  return path;
}

function Frame({ layout }: { layout: typeof WIDE }) {
  const { panel, kpi, chart, keyword, left, right, headerY } = layout;
  const line = curve(chart);
  const middle = keyword.y + keyword.h / 2;

  return (
    <svg className={layout.className} viewBox={`0 0 100 ${layout.height}`} aria-hidden="true">
      <rect {...rect(panel)} rx="1.6" className="p-card" />
      <g fill="none" strokeLinecap="round" strokeWidth="0.75">
        <path d={`M${left + 1.5} ${headerY - 0.9}l-.9 1.65`} stroke="#fbbc04" />
        <path d={`M${left + 1.5} ${headerY - 0.9}l.9 1.65`} stroke="#1a73e8" />
        <path d={`M${left + 0.6} ${headerY + 0.75}h.01`} stroke="#188038" />
      </g>
      <text x={left + 4.4} y={headerY} className="p-sm p-strong">
        Google Ads
      </text>
      <text x={right} y={headerY} textAnchor="end" className="p-xs p-muted">
        Campanha ativa
      </text>
      {layout.kpis.map(({ label, value, x }) => (
        <g key={label} className={label === 'ROAS' ? 'p-roas' : undefined}>
          <rect x={x} y={kpi.y} width={kpi.w} height={kpi.h} rx="1.4" className="p-tile" />
          <text x={x + 1.6} y={kpi.y + kpi.h * 0.33} className="p-xs p-muted">
            {label}
          </text>
          <text x={x + 1.6} y={kpi.y + kpi.h * 0.65} className="p-lg p-strong">
            {value}
          </text>
        </g>
      ))}
      <path
        d={`${line}L${chart.x + chart.w} ${chart.y + chart.h}L${chart.x} ${chart.y + chart.h}Z`}
        fill="#f4eaf8"
      />
      <path d={line} fill="none" stroke="var(--brand-vivid)" strokeWidth={layout === WIDE ? 0.55 : 0.8} />
      <rect {...rect(keyword)} rx="2" className="p-card" />
      <text x={keyword.x + 2} y={middle - keyword.h * 0.2} className="p-xs p-muted">
        Palavra-chave
      </text>
      <text
        x={keyword.x + 2}
        y={middle}
        className={`${layout === WIDE ? 'p-md' : 'p-sm'} p-strong`}
      >
        dentista no centro
      </text>
      <text x={keyword.x + 2} y={middle + keyword.h * 0.2} className="p-xs p-good">
        Topo da busca: 82%
      </text>
    </svg>
  );
}

const rect = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => ({
  x,
  y,
  width: w,
  height: h,
});

export function LpPoster() {
  return (
    <>
      <Frame layout={WIDE} />
      <Frame layout={COMPACT} />
    </>
  );
}

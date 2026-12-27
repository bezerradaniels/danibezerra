'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  cubicBezier,
  motion,
  motionValue,
  transform,
  useInView,
  useTransform,
} from 'framer-motion';
import type { MotionValue, Transition } from 'framer-motion';
import {
  Bookmark,
  Check,
  ChevronRight,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Search,
  Send,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* Timeline                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * `beats` são os instantes (em segundos, dentro da etapa) em que a cena muda de
 * estado. O número do beat atual é quantos deles já passaram.
 */
const STEPS = [
  { label: 'Google Ads', duration: 4, beats: [2.8] },
  { label: 'Busca no Google', duration: 4, beats: [1.7, 3.2] },
  { label: 'Anúncio no Instagram', duration: 4.5, beats: [1.6, 3.5] },
  { label: 'Story do Instagram', duration: 4.5, beats: [3.6] },
  { label: 'Analytics', duration: 4.5, beats: [1.7, 3.5] },
  { label: 'CRM', duration: 4.5, beats: [1, 1.7, 2.4, 3.1, 3.8] },
  { label: 'Venda concluída', duration: 4, beats: [3.2] },
] as const;

type StepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;
type Clock = { step: StepIndex; beat: number };
/** Um relógio por etapa: a cena que sai mantém o próprio tempo e não "volta a zero". */
type Times = readonly MotionValue<number>[];

const TOTAL = STEPS.reduce((sum, step) => sum + step.duration, 0); // 30 s

const beatAt = (step: StepIndex, seconds: number): number =>
  STEPS[step].beats.filter((beat) => seconds >= beat).length;

const nextStep = (step: StepIndex): StepIndex => ((step + 1) % STEPS.length) as StepIndex;

/* -------------------------------------------------------------------------- */
/* Movimento                                                                  */
/* -------------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;
const easeOut = cubicBezier(...EASE);
const easeInOut = cubicBezier(0.65, 0, 0.35, 1);

const SPRING = { type: 'spring', stiffness: 260, damping: 28 } satisfies Transition;
const MORPH = { duration: 0.75, ease: EASE } satisfies Transition;

/** Progresso de 0 a 1 entre dois instantes da etapa. */
function useProgress(time: MotionValue<number>, from: number, to: number, ease = easeOut) {
  return useTransform(time, [from, to], [0, 1], { ease });
}

/* -------------------------------------------------------------------------- */
/* Palco: tudo é medido em cqw (1% da largura do container)                   */
/* -------------------------------------------------------------------------- */

type Rect = { x: number; y: number; w: number; h: number };

type Placement = Required<Pick<CSSProperties, 'position' | 'left' | 'top' | 'width' | 'height'>>;

const place = ({ x, y, w, h }: Rect): Placement => ({
  position: 'absolute',
  left: `${x}cqw`,
  top: `${y}cqw`,
  width: `${w}cqw`,
  height: `${h}cqw`,
});

/** `--t` é o corpo de texto: maior, em proporção, quando o container é estreito. `--i` são os ícones. */
const TYPE_WIDE = '[--i:3cqw] [--t:3cqw] [@container_(min-width:640px)]:[--t:1.75cqw]';
const TYPE_COMPACT = '[--i:4.2cqw] [--t:4cqw]';
const T = {
  xs: 'text-[length:calc(var(--t)*0.84)] leading-[1.25]',
  sm: 'text-[length:var(--t)] leading-[1.3]',
  md: 'text-[length:calc(var(--t)*1.2)] leading-[1.2]',
  lg: 'text-[length:calc(var(--t)*1.55)] leading-[1.1] tracking-tight',
  xl: 'text-[length:calc(var(--t)*2.1)] leading-[1.05] tracking-tight',
} as const;
/** Detalhes que só cabem com leitura boa a partir de 640 px de container. */
const WIDE_BLOCK = 'hidden [@container_(min-width:640px)]:block';

const integer = (value: number) => Math.round(value).toLocaleString('pt-BR');
const percent = (value: number) => `${value.toFixed(1).replace('.', ',')}%`;

/* -------------------------------------------------------------------------- */
/* Gráficos                                                                   */
/* -------------------------------------------------------------------------- */

type Chart = { line: string; area: string; fractions: number[]; xs: number[]; ys: number[] };

/** Curva suave (Catmull-Rom) amostrada, para o ponto líder seguir exatamente a linha. */
function buildChart(values: readonly number[], { x, y, w, h }: Rect): Chart {
  const at = (index: number) => values[Math.min(values.length - 1, Math.max(0, index))];
  const samplesPerSegment = 10;
  const xs: number[] = [];
  const ys: number[] = [];

  for (let i = 0; i < values.length - 1; i += 1) {
    for (let s = i === 0 ? 0 : 1; s <= samplesPerSegment; s += 1) {
      const u = s / samplesPerSegment;
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      const value =
        0.5 *
        (2 * b +
          (c - a) * u +
          (2 * a - 5 * b + 4 * c - d) * u * u +
          (3 * b - a - 3 * c + d) * u * u * u);
      xs.push(Number((x + ((i + u) / (values.length - 1)) * w).toFixed(3)));
      ys.push(Number((y + (1 - value) * h).toFixed(3)));
    }
  }

  const lengths = [0];
  for (let i = 1; i < xs.length; i += 1) {
    lengths.push(lengths[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]));
  }
  const total = lengths[lengths.length - 1];
  const line = xs.map((px, i) => `${i === 0 ? 'M' : 'L'}${px} ${ys[i]}`).join('');

  return {
    line,
    area: `${line}L${x + w} ${y + h}L${x} ${y + h}Z`,
    fractions: lengths.map((length) => length / total),
    xs,
    ys,
  };
}

const ADS_VALUES = [0.12, 0.26, 0.2, 0.42, 0.5, 0.72, 0.92];
const TRAFFIC_VALUES = [0.04, 0.16, 0.13, 0.34, 0.44, 0.68, 0.96];

/* -------------------------------------------------------------------------- */
/* Dois enquadramentos: 16:9 e, em telas estreitas, 3:2 com menos dados        */
/* -------------------------------------------------------------------------- */

interface Layout {
  compact: boolean;
  /** Altura do palco em cqw. */
  height: number;
  panel: Rect;
  ads: {
    header: Rect;
    kpis: readonly { key: 'clicks' | 'ctr' | 'conversions'; rect: Rect }[];
    roas: Rect;
    chart: Chart;
    gridX: readonly [number, number];
    gridYs: readonly number[];
    keyword: Rect;
    keywordFocus: Rect;
  };
  search: { bar: Rect; tabs: Rect; ad: Rect; media: Rect; rest: readonly Rect[] };
  feed: {
    phone: Rect;
    avatar: Rect;
    name: Rect;
    media: Rect;
    mediaIn: Rect;
    cta: Rect;
    actions: Rect;
    preview: Rect;
  };
  story: { rect: Rect; button: Rect; titleTop: number; artTop: number; sides: readonly Rect[] };
  analytics: {
    title: Rect;
    chart: Chart;
    gridX: readonly [number, number];
    gridYs: readonly number[];
    lead: Rect;
    leadFocus: Rect;
    rate: Rect;
  };
  crm: {
    title: Rect;
    columns: readonly { name: string; x: number; cards: number }[];
    /** Coluna em que a oportunidade está a cada beat. */
    path: readonly number[];
    width: number;
    column: { y: number; h: number };
    deal: { y: number; h: number };
    badge: { y: number; h: number };
    cards: { y: number; gap: number; h: number };
  };
  sale: { outer: Rect; inner: Rect; card: Rect; shrunk: Rect };
}

const WIDE: Layout = {
  compact: false,
  height: 56.25,
  panel: { x: 5, y: 4, w: 90, h: 47 },
  ads: {
    header: { x: 8, y: 6, w: 84, h: 5 },
    kpis: [
      { key: 'clicks', rect: { x: 8, y: 13, w: 19.5, h: 12 } },
      { key: 'ctr', rect: { x: 29.5, y: 13, w: 19.5, h: 12 } },
      { key: 'conversions', rect: { x: 51, y: 13, w: 19.5, h: 12 } },
    ],
    roas: { x: 72.5, y: 13, w: 19.5, h: 12 },
    chart: buildChart(ADS_VALUES, { x: 8, y: 30, w: 41, h: 17 }),
    gridX: [8, 49],
    gridYs: [30, 38.5, 47],
    keyword: { x: 53, y: 28, w: 39, h: 20 },
    keywordFocus: { x: 8, y: 11.5, w: 84, h: 15 },
  },
  search: {
    bar: { x: 15, y: 5, w: 70, h: 8 },
    tabs: { x: 15, y: 15, w: 70, h: 5 },
    ad: { x: 15, y: 22.5, w: 47, h: 18 },
    media: { x: 66, y: 22.5, w: 19, h: 17.1 },
    rest: [
      { x: 15, y: 43.5, w: 18, h: 1.3 },
      { x: 15, y: 46.2, w: 44, h: 1.8 },
      { x: 15, y: 49.4, w: 34, h: 1.3 },
    ],
  },
  feed: {
    phone: { x: 33, y: 2.8, w: 34, h: 60 },
    avatar: { x: 34.8, y: 5.2, w: 5.2, h: 5.2 },
    name: { x: 41.4, y: 4.3, w: 24, h: 7 },
    media: { x: 33.1, y: 11.9, w: 33.8, h: 30.5 },
    mediaIn: { x: 34, y: 13.7, w: 32, h: 28.8 },
    cta: { x: 33.1, y: 42.4, w: 33.8, h: 5.4 },
    actions: { x: 34.6, y: 48.6, w: 30.8, h: 5 },
    preview: { x: 41, y: 9.5, w: 18, h: 32 },
  },
  story: {
    rect: { x: 36.2, y: 2.8, w: 27.6, h: 49 },
    button: { x: 2.6, y: 40.6, w: 22.4, h: 5.4 },
    titleTop: 9,
    artTop: 1.5,
    sides: [
      { x: 14, y: 12, w: 17, h: 31 },
      { x: 69, y: 12, w: 17, h: 31 },
    ],
  },
  analytics: {
    title: { x: 8, y: 6.5, w: 60, h: 5 },
    chart: buildChart(TRAFFIC_VALUES, { x: 9, y: 17, w: 51, h: 29 }),
    gridX: [9, 60],
    gridYs: [17, 26.7, 36.3, 46],
    lead: { x: 63.5, y: 15, w: 28.5, h: 14 },
    leadFocus: { x: 27, y: 18, w: 34, h: 17 },
    rate: { x: 65.3, y: 32, w: 26, h: 12 },
  },
  crm: {
    title: { x: 7.5, y: 5.8, w: 60, h: 5 },
    columns: [
      { name: 'Novo', x: 7.5, cards: 2 },
      { name: 'Contato', x: 29, cards: 1 },
      { name: 'Proposta', x: 50.5, cards: 2 },
      { name: 'Fechado', x: 72, cards: 1 },
    ],
    path: [0, 1, 2, 3],
    width: 20.5,
    column: { y: 12, h: 36.5 },
    deal: { y: 18, h: 13 },
    badge: { y: 20.8, h: 7.4 },
    cards: { y: 32.5, gap: 7.6, h: 6.4 },
  },
  sale: {
    outer: { x: 14, y: -7.9, w: 72, h: 72 },
    inner: { x: 24, y: 2.1, w: 52, h: 52 },
    card: { x: 25, y: 9, w: 50, h: 37 },
    shrunk: { x: 37, y: 20, w: 26, h: 16 },
  },
};

const COMPACT: Layout = {
  compact: true,
  height: 66.67,
  panel: { x: 3, y: 3, w: 94, h: 56 },
  ads: {
    header: { x: 7, y: 5.5, w: 86, h: 6 },
    kpis: [
      { key: 'clicks', rect: { x: 7, y: 13.5, w: 27.4, h: 15 } },
      { key: 'conversions', rect: { x: 36.3, y: 13.5, w: 27.4, h: 15 } },
    ],
    roas: { x: 65.6, y: 13.5, w: 27.4, h: 15 },
    chart: buildChart(ADS_VALUES, { x: 7, y: 34, w: 38, h: 20 }),
    gridX: [7, 45],
    gridYs: [34, 44, 54],
    keyword: { x: 49, y: 32, w: 44, h: 23 },
    keywordFocus: { x: 7, y: 12, w: 86, h: 18 },
  },
  search: {
    bar: { x: 7, y: 5, w: 86, h: 11 },
    tabs: { x: 7, y: 18.5, w: 86, h: 7 },
    ad: { x: 7, y: 29, w: 55, h: 24 },
    media: { x: 66, y: 29, w: 27, h: 24.3 },
    rest: [
      { x: 7, y: 57, w: 26, h: 1.8 },
      { x: 7, y: 61, w: 52, h: 1.8 },
    ],
  },
  feed: {
    phone: { x: 30, y: 3, w: 40, h: 70 },
    avatar: { x: 32, y: 5.2, w: 6.6, h: 6.6 },
    name: { x: 40.4, y: 4, w: 28, h: 9 },
    media: { x: 30.1, y: 14, w: 39.8, h: 35.8 },
    mediaIn: { x: 31, y: 16, w: 38, h: 34.2 },
    cta: { x: 30.1, y: 49.8, w: 39.8, h: 7 },
    actions: { x: 32, y: 58, w: 36, h: 6 },
    preview: { x: 39.5, y: 11, w: 21, h: 37.3 },
  },
  story: {
    rect: { x: 32, y: 3, w: 36, h: 60.5 },
    button: { x: 2.6, y: 49.6, w: 30.8, h: 8 },
    titleTop: 10.6,
    artTop: 5,
    sides: [
      { x: 11, y: 15, w: 16, h: 36 },
      { x: 73, y: 15, w: 16, h: 36 },
    ],
  },
  analytics: {
    title: { x: 7, y: 6, w: 60, h: 6 },
    chart: buildChart(TRAFFIC_VALUES, { x: 7, y: 18, w: 45, h: 35 }),
    gridX: [7, 52],
    gridYs: [18, 35.5, 53],
    lead: { x: 56.5, y: 14, w: 37, h: 19 },
    leadFocus: { x: 28, y: 20, w: 44, h: 22 },
    rate: { x: 58.3, y: 38, w: 35, h: 14 },
  },
  crm: {
    title: { x: 6, y: 5.5, w: 60, h: 6 },
    columns: [
      { name: 'Novo', x: 5.3, cards: 2 },
      { name: 'Proposta', x: 35.7, cards: 1 },
      { name: 'Fechado', x: 66.1, cards: 1 },
    ],
    path: [0, 1, 1, 2],
    width: 28.6,
    column: { y: 13.5, h: 43 },
    deal: { y: 21, h: 16 },
    badge: { y: 24.5, h: 9 },
    cards: { y: 39.5, gap: 8.4, h: 7 },
  },
  sale: {
    outer: { x: 7, y: -10, w: 86, h: 86 },
    inner: { x: 17, y: 0, w: 66, h: 66 },
    card: { x: 15, y: 10, w: 70, h: 46 },
    shrunk: { x: 34, y: 23, w: 32, h: 19 },
  },
};

const LayoutContext = createContext<Layout>(WIDE);
const useLayout = () => useContext(LayoutContext);

const COMPACT_QUERY = '(max-width: 639px)';

function useCompact(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(COMPACT_QUERY);
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  );
}

function ChartLayer({
  chart,
  progress,
  gridYs,
  gridX,
}: {
  chart: Chart;
  progress: MotionValue<number>;
  gridYs: readonly number[];
  gridX: readonly [number, number];
}) {
  const { compact, height } = useLayout();
  const head = useTransform(progress, chart.fractions, chart.xs);
  const revealed = useTransform(head, (x) => `inset(0% ${(100 - x).toFixed(2)}% 0% 0%)`);
  const viewBox = `0 0 100 ${height}`;

  return (
    <>
      <motion.div className="absolute inset-0" style={{ clipPath: revealed }}>
        <svg className="h-full w-full" viewBox={viewBox}>
          <path d={chart.area} className="fill-blue-50" />
        </svg>
      </motion.div>
      <svg className="absolute inset-0 h-full w-full" viewBox={viewBox} fill="none">
        {gridYs.map((y) => (
          <path
            key={y}
            d={`M${gridX[0]} ${y}H${gridX[1]}`}
            className="stroke-slate-200"
            strokeWidth={compact ? 0.25 : 0.12}
          />
        ))}
        <motion.path
          d={chart.line}
          className="stroke-blue-600"
          strokeWidth={compact ? 0.8 : 0.55}
          strokeLinejoin="round"
          style={{ pathLength: progress }}
        />
      </svg>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Peças                                                                      */
/* -------------------------------------------------------------------------- */

function CountUp({
  progress,
  value,
  format = integer,
}: {
  progress: MotionValue<number>;
  value: number;
  format?: (value: number) => string;
}) {
  const text = useTransform(progress, (p) => format(p * value));
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

function Typewriter({
  time,
  text,
  from,
  to,
}: {
  time: MotionValue<number>;
  text: string;
  from: number;
  to: number;
}) {
  const typed = useTransform(time, [from, to], [0, text.length]);
  const visible = useTransform(typed, (length) => text.slice(0, Math.round(length)));
  return <motion.span>{visible}</motion.span>;
}

/** Criativo ilustrado: o mesmo desenho na busca, no feed e no Story. */
function Creative({ fit = 'slice' }: { fit?: 'slice' | 'meet' }) {
  return (
    <svg
      viewBox="0 0 100 90"
      preserveAspectRatio={`xMidYMid ${fit}`}
      className="block h-full w-full"
    >
      <rect x="-60" y="-120" width="220" height="330" className="fill-sky-100" />
      <circle cx="50" cy="46" r="33" className="fill-sky-200" />
      <path
        d="M50 27c-6-5-20-5-22 8-2 11 4 17 6 26 1 6 3 11 7 11 5 0 4-15 9-15s4 15 9 15c4 0 6-5 7-11 2-9 8-15 6-26-2-13-16-13-22-8Z"
        className="fill-white"
      />
      <path
        d="M37 38c1-4 4-5 7-5"
        className="stroke-sky-200"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M78 14l2.4 6.6L87 23l-6.6 2.4L78 32l-2.4-6.6L69 23l6.6-2.4Z"
        className="fill-amber-400"
      />
    </svg>
  );
}

function BrandDot() {
  return (
    <span className="grid h-full w-full place-items-center rounded-full bg-blue-600 font-semibold text-white">
      <span className={T.xs}>S</span>
    </span>
  );
}

function Panel() {
  const { panel } = useLayout();
  return <div className="rounded-[1.6cqw] border border-slate-200 bg-white" style={place(panel)} />;
}

const Bar = ({ rect, className = 'bg-slate-100' }: { rect: Rect; className?: string }) => (
  <div className={`rounded-full ${className}`} style={place(rect)} />
);

/* -------------------------------------------------------------------------- */
/* Cenas (o fundo de cada etapa; as pontes ficam na camada de cima)           */
/* -------------------------------------------------------------------------- */

type SceneProps = { time: MotionValue<number>; beat: number };

function AdsScene({ time }: SceneProps) {
  const draw = useProgress(time, 0.5, 2.5, easeInOut);
  const count = useProgress(time, 0.4, 2.4);
  const { ads } = useLayout();
  const kpis = {
    clicks: { label: 'Cliques', value: 1284, format: integer },
    ctr: { label: 'CTR', value: 8.4, format: percent },
    conversions: { label: 'Conversões', value: 96, format: integer },
  };

  return (
    <>
      <Panel />
      <div className="flex items-center gap-[1.2cqw]" style={place(ads.header)}>
        <svg
          viewBox="0 0 24 24"
          className="h-[var(--i)] w-[var(--i)] shrink-0"
          fill="none"
          strokeLinecap="round"
          strokeWidth="6"
        >
          <path d="M12 5 5 18" className="stroke-amber-400" />
          <path d="m12 5 7 13" className="stroke-blue-600" />
          <path d="M5 18h.01" className="stroke-emerald-600" />
        </svg>
        <span className={`${T.sm} font-semibold text-slate-900`}>Google Ads</span>
        <span className={`${T.xs} ml-auto flex items-center gap-[0.8cqw] text-slate-500`}>
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-emerald-500" />
          Campanha ativa
        </span>
      </div>
      {ads.kpis.map(({ key, rect }) => (
        <div
          key={key}
          className="flex flex-col justify-center rounded-[1.2cqw] bg-slate-50 px-[1.6cqw]"
          style={place(rect)}
        >
          <span className={`${T.xs} text-slate-500`}>{kpis[key].label}</span>
          <span className={`${T.lg} font-semibold text-slate-900`}>
            <CountUp progress={count} value={kpis[key].value} format={kpis[key].format} />
          </span>
        </div>
      ))}
      <ChartLayer chart={ads.chart} progress={draw} gridYs={ads.gridYs} gridX={ads.gridX} />
    </>
  );
}

function SearchScene({ beat }: SceneProps) {
  const { search } = useLayout();

  return (
    <>
      <div className="absolute inset-0 bg-white" />
      <div
        className={`flex items-end gap-[3.5cqw] border-b border-slate-200 ${T.xs} text-slate-500`}
        style={place(search.tabs)}
      >
        <span className="border-b-2 border-blue-600 pb-[0.8cqw] font-medium text-blue-600">
          Todas
        </span>
        <span className="pb-[0.8cqw]">Imagens</span>
        <span className="pb-[0.8cqw]">Maps</span>
      </div>

      <motion.div
        className="flex flex-col gap-[0.7cqw]"
        style={place(search.ad)}
        initial={false}
        animate={{ opacity: beat >= 1 ? 1 : 0, y: beat >= 1 ? 0 : 14 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className={`${T.xs} font-semibold text-slate-900`}>Patrocinado</span>
        <span className={`${T.xs} text-slate-500`}>suaempresa.com.br</span>
        <span className={`${T.md} font-medium text-blue-700`}>Dentista no centro: agende hoje</span>
        <span className={`${T.xs} ${WIDE_BLOCK} text-slate-600`}>
          Primeira avaliação com horário marcado e resposta rápida pelo WhatsApp.
        </span>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: beat >= 1 ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
      >
        {search.rest.map((rect) => (
          <Bar key={rect.y} rect={rect} />
        ))}
      </motion.div>
    </>
  );
}

function FeedScene({ beat }: SceneProps) {
  const { feed } = useLayout();
  const liked = beat >= 1;

  return (
    <>
      <div
        className="rounded-t-[3cqw] border border-slate-200 bg-white"
        style={place(feed.phone)}
      />
      <div className="flex flex-col justify-center" style={place(feed.name)}>
        <span className={`${T.xs} font-semibold text-slate-900`}>suaempresa</span>
        <span className={`${T.xs} text-slate-500`}>Patrocinado</span>
      </div>
      <div
        className={`flex items-center justify-between bg-blue-600 px-[1.6cqw] font-medium text-white ${T.xs}`}
        style={place(feed.cta)}
      >
        Saiba mais
        <ChevronRight className="h-[2.4cqw] w-[2.4cqw]" />
      </div>
      <div className="flex items-center gap-[1.6cqw] text-slate-800" style={place(feed.actions)}>
        <motion.span
          className="relative h-[var(--i)] w-[var(--i)]"
          initial={false}
          animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Heart className="absolute inset-0 h-full w-full" />
          <motion.span
            className="absolute inset-0"
            initial={false}
            animate={{ scale: liked ? 1 : 0, opacity: liked ? 1 : 0 }}
            transition={SPRING}
          >
            <Heart className="h-full w-full fill-rose-500 text-rose-500" />
          </motion.span>
        </motion.span>
        <MessageCircle className="h-[var(--i)] w-[var(--i)]" />
        <Send className="h-[var(--i)] w-[var(--i)]" />
        <Bookmark className="ml-auto h-[var(--i)] w-[var(--i)]" />
      </div>
    </>
  );
}

function StoryScene() {
  const { story } = useLayout();
  return (
    <>
      {story.sides.map((rect) => (
        <Bar key={rect.x} rect={rect} className="!rounded-[1.6cqw] bg-slate-200/70" />
      ))}
    </>
  );
}

const CHART_START = 0.9;
const CHART_END = 3.3;

function AnalyticsScene({ time }: SceneProps) {
  const draw = useProgress(time, CHART_START, CHART_END, easeInOut);
  const { analytics } = useLayout();

  return (
    <>
      <Panel />
      <span
        className={`${T.sm} flex items-center font-semibold text-slate-900`}
        style={place(analytics.title)}
      >
        Tráfego e conversão
      </span>
      <ChartLayer
        chart={analytics.chart}
        progress={draw}
        gridYs={analytics.gridYs}
        gridX={analytics.gridX}
      />
      <div className="flex flex-col justify-center" style={place(analytics.rate)}>
        <span className={`${T.xs} text-slate-500`}>Taxa de conversão</span>
        <span className={`${T.lg} font-semibold text-slate-900`}>
          <CountUp progress={draw} value={7.5} format={percent} />
        </span>
      </div>
    </>
  );
}

/** Coluna do kanban em que a oportunidade está neste beat. */
const dealColumn = ({ crm }: Layout, beat: number) => crm.path[Math.min(beat, 3)];

function CrmScene({ beat }: SceneProps) {
  const layout = useLayout();
  const { crm } = layout;
  const current = dealColumn(layout, beat);

  return (
    <>
      <Panel />
      <span
        className={`${T.sm} flex items-center font-semibold text-slate-900`}
        style={place(crm.title)}
      >
        Pipeline de vendas
      </span>
      {crm.columns.map(({ name, x, cards }, index) => (
        <div key={name}>
          <div
            className="rounded-[1.2cqw] bg-slate-50"
            style={place({ x, y: crm.column.y, w: crm.width, h: crm.column.h })}
          />
          <span
            className={`${T.xs} flex items-center font-medium transition-colors duration-300 ${
              index === current ? 'text-slate-900' : 'text-slate-500'
            }`}
            style={place({ x: x + 1.4, y: crm.column.y + 1, w: crm.width - 2.5, h: 5 })}
          >
            {name}
          </span>
          {Array.from({ length: cards }, (_, card) => (
            <div
              key={card}
              className="rounded-[1cqw] border border-slate-200 bg-white"
              style={place({
                x: x + 1.2,
                y: crm.cards.y + card * crm.cards.gap,
                w: crm.width - 2.4,
                h: crm.cards.h,
              })}
            >
              <Bar rect={{ x: 1.2, y: 1.5, w: 9, h: 1.1 }} className="bg-slate-200" />
              <Bar rect={{ x: 1.2, y: 3.6, w: 6, h: 1.1 }} />
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

function SaleScene({ time }: SceneProps) {
  const ring = useProgress(time, 0.3, 1.6);
  const outer = useTransform(ring, [0, 1], [0.6, 1]);
  const inner = useTransform(ring, [0, 1], [0.75, 1]);
  const { sale } = useLayout();

  return (
    <>
      <motion.div
        className="rounded-full bg-emerald-50"
        style={{ ...place(sale.outer), scale: outer }}
      />
      <motion.div
        className="rounded-full bg-emerald-100/60"
        style={{ ...place(sale.inner), scale: inner }}
      />
    </>
  );
}

function Scene({ step, ...props }: SceneProps & { step: StepIndex }) {
  switch (step) {
    case 0:
      return <AdsScene {...props} />;
    case 1:
      return <SearchScene {...props} />;
    case 2:
      return <FeedScene {...props} />;
    case 3:
      return <StoryScene />;
    case 4:
      return <AnalyticsScene {...props} />;
    case 5:
      return <CrmScene {...props} />;
    case 6:
      return <SaleScene {...props} />;
  }
}

/* -------------------------------------------------------------------------- */
/* Pontes                                                                     */
/*                                                                            */
/* Com mode="wait" a cena antiga sai antes de a nova montar, então um          */
/* layoutId dentro das cenas não teria par para se transformar. Por isso cada  */
/* ponte vive nesta camada, fora do AnimatePresence das cenas: o mesmo         */
/* elemento muda de retângulo e o Framer interpola só com transform.           */
/* -------------------------------------------------------------------------- */

function Bridge({
  id,
  rect,
  face,
  radius,
  className = '',
  enterDelay = 0,
  exitDelay = 0,
  reveal = false,
  zIndex,
  children,
}: {
  id: string;
  rect: Rect;
  /** Muda quando o conteúdo do elemento muda; as faces se cruzam durante a transformação. */
  face: string;
  radius: number;
  className?: string;
  enterDelay?: number;
  exitDelay?: number;
  /** Entra se abrindo em círculo (clipPath), cobrindo o elemento que substitui. */
  reveal?: boolean;
  zIndex: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      layout
      layoutId={id}
      data-bridge={id}
      className={`overflow-hidden ${className}`}
      style={{ ...place(rect), borderRadius: radius, zIndex }}
      initial={reveal ? { opacity: 1, clipPath: 'circle(0% at 20% 50%)' } : { opacity: 0 }}
      animate={{
        opacity: 1,
        clipPath: 'circle(150% at 20% 50%)',
        transition: { duration: reveal ? 0.6 : 0.35, delay: enterDelay, ease: EASE },
      }}
      exit={{ opacity: 0, transition: { duration: 0.25, delay: exitDelay, ease: EASE } }}
      transition={{ layout: MORPH }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={face}
          layout="position"
          className="absolute left-0 top-0"
          style={{ width: `${rect.w}cqw`, height: `${rect.h}cqw` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35, delay: 0.2, ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE } }}
          transition={{ layout: MORPH }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

type BridgeProps = Clock & { times: Times };

const KEYWORD = 'dentista no centro';

/** Etapas 1 → 2: a palavra-chave vira a barra de pesquisa. */
function CardBridge({ step, beat, times }: BridgeProps) {
  const isSearch = step === 1;
  const highlighted = step === 0 && beat >= 1;
  const { compact, ads, search } = useLayout();
  const rect = isSearch ? search.bar : highlighted ? ads.keywordFocus : ads.keyword;

  return (
    <Bridge
      id="bridge-card"
      rect={rect}
      face={isSearch ? 'search' : 'keyword'}
      radius={14}
      zIndex={26}
      enterDelay={0.3}
      className={`border bg-white ${highlighted ? 'border-blue-600 shadow-sm' : 'border-slate-200'}`}
    >
      {isSearch ? (
        <div className={`flex h-full items-center gap-[1.6cqw] px-[2.4cqw] ${T.md} text-slate-900`}>
          <span className="flex min-w-0 items-center whitespace-nowrap">
            <Typewriter time={times[1]} text={KEYWORD} from={0.6} to={1.6} />
            <motion.span
              className="ml-[0.3cqw] inline-block h-[1.2em] w-px bg-slate-900"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 1,
                times: [0, 0.5, 0.5, 1],
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </span>
          <Search className="ml-auto h-[var(--i)] w-[var(--i)] shrink-0 text-blue-600" />
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center gap-[0.9cqw] px-[2cqw]">
          <span className={`${T.xs} text-slate-500`}>Palavra-chave</span>
          <span
            className={`${compact ? T.sm : T.md} whitespace-nowrap font-semibold text-slate-900`}
          >
            {KEYWORD}
          </span>
          <span className={`${T.xs} flex items-center gap-[0.8cqw] font-medium text-emerald-700`}>
            <TrendingUp className="h-[1.2em] w-[1.2em]" />
            Topo da busca: 82%
          </span>
        </div>
      )}
    </Bridge>
  );
}

/** Etapas 2 → 3: a miniatura do resultado vira o criativo do feed. Mesma proporção 10:9 sempre. */
function MediaBridge({ step, beat }: BridgeProps) {
  const { search, feed } = useLayout();
  const rect = step === 2 ? feed.media : beat >= 2 ? feed.mediaIn : search.media;

  return (
    <Bridge id="bridge-media" rect={rect} face="creative" radius={step === 2 ? 0 : 12} zIndex={21}>
      <Creative />
    </Bridge>
  );
}

function StoryInterface({ time, pressed }: { time: MotionValue<number>; pressed: boolean }) {
  const progress = useTransform(time, [0.2, 4.4], [0, 1]);
  const { story } = useLayout();

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-0 bottom-0" style={{ top: `${story.artTop}cqw` }}>
        <Creative fit="meet" />
      </div>
      <div className="absolute inset-x-[1.6cqw] top-[1.4cqw] flex gap-[0.6cqw]">
        <span className="h-[0.5cqw] flex-1 overflow-hidden rounded-full bg-slate-900/20">
          <motion.span
            className="block h-full origin-left bg-slate-900"
            style={{ scaleX: progress }}
          />
        </span>
        <span className="h-[0.5cqw] flex-1 rounded-full bg-slate-900/20" />
      </div>
      <div className="absolute left-[1.6cqw] top-[3.2cqw] flex items-center gap-[1cqw]">
        <span className="h-[4cqw] w-[4cqw]">
          <BrandDot />
        </span>
        <span className={`${T.xs} font-semibold text-slate-900`}>suaempresa</span>
      </div>
      <p
        className={`${T.md} absolute inset-x-[1.6cqw] text-center font-semibold text-slate-900`}
        style={{ top: `${story.titleTop}cqw` }}
      >
        Agende sua avaliação
      </p>
      <motion.div
        className={`flex items-center justify-center rounded-full bg-blue-600 font-medium text-white ${T.xs}`}
        style={place(story.button)}
        initial={false}
        animate={{ scale: pressed ? 0.94 : 1 }}
        transition={SPRING}
      >
        Agendar agora
      </motion.div>
    </div>
  );
}

/** Etapas 3 → 4: o avatar cresce na vertical e vira a interface do Story. */
function StoryBridge({ step, beat, times }: BridgeProps) {
  const isStory = step === 3;
  const growing = step === 2 && beat >= 2;
  const { story, feed } = useLayout();
  const rect = isStory ? story.rect : growing ? feed.preview : feed.avatar;

  return (
    <Bridge
      id="bridge-story"
      rect={rect}
      face={isStory ? 'story' : growing ? 'preview' : 'avatar'}
      radius={isStory || growing ? 16 : 40}
      zIndex={22}
      enterDelay={0.3}
      className="bg-sky-100"
    >
      {isStory ? (
        <StoryInterface time={times[3]} pressed={beat >= 1} />
      ) : growing ? (
        <Creative fit="meet" />
      ) : (
        <BrandDot />
      )}
    </Bridge>
  );
}

const NODE_SIZE = 3;
/** O centro do botão do Story, de onde o ponto sai. */
const nodeOrigin = ({ story: { rect, button } }: Layout) => ({
  x: rect.x + button.x + button.w / 2,
  y: rect.y + button.y + button.h / 2,
});
/** Instante da etapa 5 em que o ponto termina o voo do botão até o início da linha. */
const NODE_LANDING = 0.75;

/** Posição do ponto (em cqw, relativa ao botão): primeiro o voo, depois a própria linha. */
function nodeOffset(layout: Layout, seconds: number, axis: 'x' | 'y'): number {
  const { chart } = layout.analytics;
  const points = axis === 'x' ? chart.xs : chart.ys;
  const origin = nodeOrigin(layout)[axis];
  if (seconds < CHART_START) {
    const flight = easeInOut(Math.min(1, Math.max(0, seconds / NODE_LANDING)));
    return (points[0] - origin) * flight;
  }
  const progress = easeInOut(Math.min(1, (seconds - CHART_START) / (CHART_END - CHART_START)));
  return transform(progress, chart.fractions, points) - origin;
}

/**
 * Etapas 4 → 5 (bridge-node): o clique vira o ponto líder da linha.
 * É o único elo sem layoutId: o ponto segue uma curva quadro a quadro, e a medição de layout
 * brigaria com esse movimento. É o mesmo elemento nas duas etapas, movido só por transform.
 */
function NodeBridge({ step, times }: { step: StepIndex; times: Times }) {
  const layout = useLayout();
  const origin = nodeOrigin(layout);
  const x = useTransform(
    times[4],
    (seconds) => `${nodeOffset(layout, seconds, 'x').toFixed(3)}cqw`,
  );
  const y = useTransform(
    times[4],
    (seconds) => `${nodeOffset(layout, seconds, 'y').toFixed(3)}cqw`,
  );
  const flying = step === 4;

  return (
    <motion.div
      data-bridge="bridge-node"
      style={{
        ...place({
          x: origin.x - NODE_SIZE / 2,
          y: origin.y - NODE_SIZE / 2,
          w: NODE_SIZE,
          h: NODE_SIZE,
        }),
        x: flying ? x : 0,
        y: flying ? y : 0,
        zIndex: 23,
      }}
      exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE } }}
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-blue-500/25"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: [0, 4, 1.4], opacity: [1, 0.4, 1] }}
        transition={{ duration: 0.8, ease: EASE }}
      />
      <motion.span
        className="absolute inset-[22%] rounded-full border-[0.35cqw] border-white bg-blue-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={SPRING}
      />
    </motion.div>
  );
}

const inColumn = ({ crm }: Layout, column: number, { y, h }: { y: number; h: number }): Rect => ({
  x: crm.columns[column].x + 1.2,
  y,
  w: crm.width - 2.4,
  h,
});

/** Etapas 5 → 6: os leads qualificados viram uma oportunidade no kanban. */
function LeadBridge({ step, beat, times }: BridgeProps) {
  const isDeal = step === 5;
  const count = useProgress(times[4], 1.8, 3.2);
  const layout = useLayout();
  const { analytics, crm } = layout;
  const rect = isDeal
    ? inColumn(layout, dealColumn(layout, beat), crm.deal)
    : beat >= 2
      ? analytics.leadFocus
      : analytics.lead;

  return (
    <Bridge
      id="bridge-lead"
      rect={rect}
      face={isDeal ? 'deal' : 'metric'}
      radius={12}
      zIndex={24}
      exitDelay={isDeal ? 0.35 : 0}
      className={`border bg-white ${!isDeal && beat >= 2 ? 'border-blue-600 shadow-sm' : 'border-slate-200'}`}
    >
      {isDeal ? (
        <div className="flex h-full flex-col justify-center gap-[0.5cqw] px-[1.4cqw]">
          <span className={`${T.sm} whitespace-nowrap font-semibold text-slate-900`}>
            Marina C.
          </span>
          <span className={`${T.xs} ${WIDE_BLOCK} text-slate-500`}>Implante dentário</span>
          <span className={`${T.sm} whitespace-nowrap font-medium text-blue-700`}>R$ 4.800</span>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center px-[1.8cqw]">
          <span className={`${T.xs} whitespace-nowrap text-slate-500`}>Leads qualificados</span>
          <span className={`${T.xl} flex items-center gap-[1cqw] font-semibold text-slate-900`}>
            <CountUp progress={count} value={148} />
            <UserCheck className="h-[0.8em] w-[0.8em] text-blue-600" />
          </span>
        </div>
      )}
    </Bridge>
  );
}

function SaleFace({ time }: { time: MotionValue<number> }) {
  const circle = useProgress(time, 0.35, 0.95);
  const check = useProgress(time, 0.75, 1.25);
  const count = useProgress(time, 0.7, 1.9);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-[1.6cqw] text-white">
      <svg
        viewBox="0 0 48 48"
        className="h-[9cqw] w-[9cqw]"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.circle
          cx="24"
          cy="24"
          r="21"
          className="stroke-white"
          strokeWidth="3"
          style={{ pathLength: circle, opacity: circle, rotate: -90 }}
        />
        <motion.path
          d="m15 25 6.5 6.5L34 18"
          className="stroke-white"
          strokeWidth="4"
          style={{ pathLength: check, opacity: check }}
        />
      </svg>
      <span className={`${T.lg} font-semibold`}>Venda concluída</span>
      <span className={`${T.sm} flex gap-[3cqw] font-medium`}>
        <span>
          <CountUp progress={count} value={4800} format={(value) => `R$ ${integer(value)}`} />
        </span>
        <span>
          ROAS{' '}
          <CountUp
            progress={count}
            value={6.2}
            format={(value) => `${value.toFixed(1).replace('.', ',')}x`}
          />
        </span>
      </span>
    </div>
  );
}

/** Etapas 6 → 7 → 1: o badge vira a venda e volta a ser a métrica de ROAS do painel. */
function ConfirmBridge({ step, beat, times }: BridgeProps) {
  const isMetric = step === 0;
  const isSale = step === 6 && beat === 0;
  const isBadge = step === 5;
  const layout = useLayout();
  const { ads, crm, sale } = layout;
  const rect = isMetric
    ? ads.roas
    : isBadge
      ? inColumn(layout, crm.columns.length - 1, beat >= 5 ? crm.badge : crm.deal)
      : isSale
        ? sale.card
        : sale.shrunk;

  return (
    <Bridge
      id="bridge-confirm"
      rect={rect}
      face={isBadge ? 'badge' : isSale ? 'sale' : 'metric'}
      radius={12}
      zIndex={25}
      reveal={isBadge}
      enterDelay={isMetric ? 0.3 : 0}
      className={`transition-colors duration-500 ${isBadge || isSale ? 'bg-emerald-600' : 'bg-emerald-50'}`}
    >
      {isBadge ? (
        <div
          className={`flex h-full items-center justify-center gap-[0.8cqw] font-semibold text-white ${T.sm}`}
        >
          <Check className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
          Fechado
        </div>
      ) : isSale ? (
        <SaleFace time={times[6]} />
      ) : (
        <div className="flex h-full flex-col justify-center px-[1.6cqw]">
          <span className={`${T.xs} text-emerald-800`}>ROAS</span>
          <span className={`${T.lg} font-semibold text-emerald-900`}>6,2x</span>
        </div>
      )}
    </Bridge>
  );
}

function BridgeLayer({ step, beat, times }: BridgeProps) {
  const props = { step, beat, times };
  const dealClosed = step === 5 && beat >= 4;

  // initial={false}: na primeira montagem as pontes já estão no lugar, sem piscar.
  return (
    <AnimatePresence initial={false}>
      {(step === 0 || step === 1) && <CardBridge key="card" {...props} />}
      {((step === 1 && beat >= 1) || step === 2) && <MediaBridge key="media" {...props} />}
      {(step === 2 || step === 3) && <StoryBridge key="story" {...props} />}
      {((step === 3 && beat >= 1) || step === 4) && (
        <NodeBridge key="node" step={step} times={times} />
      )}
      {((step === 4 && beat >= 1) || (step === 5 && !dealClosed)) && (
        <LeadBridge key="lead" {...props} />
      )}
      {(dealClosed || step === 6 || step === 0) && <ConfirmBridge key="confirm" {...props} />}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Barra de progresso                                                         */
/* -------------------------------------------------------------------------- */

function ProgressSegment({
  index,
  current,
  time,
  onSelect,
  onKeyDown,
}: {
  index: StepIndex;
  current: StepIndex;
  time: MotionValue<number>;
  onSelect: (step: StepIndex) => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}) {
  const { duration, label } = STEPS[index];
  const progress = useTransform(time, [0, duration], [0, 1]);
  const state = index === current ? 'current' : index < current ? 'done' : 'next';

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      onKeyDown={onKeyDown}
      tabIndex={state === 'current' ? 0 : -1}
      aria-label={`Ir para a etapa ${index + 1}: ${label}`}
      aria-current={state === 'current' ? 'step' : undefined}
      className="group flex h-6 items-end focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
      style={{ flexGrow: duration, flexBasis: 0 }}
    >
      <span className="block h-[2px] w-full overflow-hidden bg-slate-200 group-hover:bg-slate-300">
        {state === 'done' && <span className="block h-full bg-blue-600" />}
        {state === 'current' && (
          <motion.span
            className="block h-full origin-left bg-blue-600"
            style={{ scaleX: progress }}
          />
        )}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Componente                                                                 */
/* -------------------------------------------------------------------------- */

export interface FunnelMotionHeroProps {
  /** Quando informado, é renderizado como `<h1>` logo abaixo da animação. */
  title?: ReactNode;
  /** Controla a pausa de fora. Sem isso, o componente cuida do próprio estado. */
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  /** Segundo da primeira etapa em que a animação começa. */
  startAt?: number;
  className?: string;
}

export default function FunnelMotionHero({
  title,
  paused: controlledPaused,
  onPausedChange,
  startAt = 0,
  className = '',
}: FunnelMotionHeroProps) {
  const groupId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.2 });

  const [times] = useState<Times>(() => STEPS.map((_, i) => motionValue(i === 0 ? startAt : 0)));
  const [clock, setClock] = useState<Clock>(() => ({ step: 0, beat: beatAt(0, startAt) }));
  const clockRef = useRef(clock);
  const [ownPaused, setOwnPaused] = useState(false);
  const paused = controlledPaused ?? ownPaused;
  const [tabVisible, setTabVisible] = useState(true);
  const compact = useCompact();

  const goTo = useCallback(
    (step: StepIndex) => {
      times[step].set(0);
      clockRef.current = { step, beat: 0 };
      setClock(clockRef.current);
    },
    [times],
  );

  /** A barra é uma parada só no Tab; as setas, Home e End trocam de etapa. */
  const handleStepKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { step: current } = clockRef.current;
    const last = STEPS.length - 1;
    const target = {
      ArrowRight: (current + 1) % STEPS.length,
      ArrowLeft: (current + last) % STEPS.length,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    goTo(target as StepIndex);
    (event.currentTarget.parentElement?.children[target] as HTMLElement | undefined)?.focus();
  };

  useEffect(() => {
    const update = () => setTabVisible(document.visibilityState === 'visible');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  const running = tabVisible && inView && !paused;

  /**
   * Um único relógio move a timeline inteira. Pausar congela o tempo exatamente onde está,
   * e não sobra nenhum setTimeout/setInterval para limpar.
   */
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last: number | null = null;

    const tick = (now: number) => {
      const delta = last === null ? 0 : Math.min(now - last, 100) / 1000;
      last = now;
      const { step, beat } = clockRef.current;
      const elapsed = times[step].get() + delta;

      if (elapsed >= STEPS[step].duration) {
        goTo(nextStep(step));
      } else {
        times[step].set(elapsed);
        const nextBeat = beatAt(step, elapsed);
        if (nextBeat !== beat) {
          clockRef.current = { step, beat: nextBeat };
          setClock(clockRef.current);
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, goTo, times]);

  const { step, beat } = clock;

  return (
    <MotionConfig reducedMotion="user">
      <section className={`w-full ${className}`}>
        <div
          ref={containerRef}
          role="group"
          aria-label={`Animação de ${TOTAL} segundos: do anúncio à venda`}
          className={`relative isolate w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50 shadow-sm [container-type:inline-size] ${
            compact ? 'aspect-[3/2]' : 'aspect-[16/9]'
          }`}
        >
          <p className="sr-only">
            Uma pessoa pesquisa no Google, vê o anúncio, reencontra a marca no feed e no Story do
            Instagram, vira um lead qualificado, passa pelo CRM e fecha a compra.
          </p>

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 select-none ${
              compact ? TYPE_COMPACT : TYPE_WIDE
            }`}
          >
            <LayoutContext.Provider value={compact ? COMPACT : WIDE}>
              <LayoutGroup id={groupId}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } }}
                    exit={{ opacity: 0, scale: 1.02, transition: { duration: 0.22, ease: EASE } }}
                  >
                    <Scene step={step} time={times[step]} beat={beat} />
                  </motion.div>
                </AnimatePresence>
                <BridgeLayer step={step} beat={beat} times={times} />
              </LayoutGroup>
            </LayoutContext.Provider>
          </div>

          <button
            type="button"
            onClick={() => {
              setOwnPaused(!paused);
              onPausedChange?.(!paused);
            }}
            aria-label={paused ? 'Reproduzir animação' : 'Pausar animação'}
            className="absolute bottom-2 right-2 z-40 grid h-6 w-6 place-items-center rounded-full bg-white/80 text-slate-500 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>

          <div
            role="toolbar"
            aria-label="Etapas da animação"
            className="absolute inset-x-0 bottom-0 z-30 flex"
          >
            {STEPS.map((item, index) => (
              <ProgressSegment
                key={item.label}
                index={index as StepIndex}
                current={step}
                time={times[index]}
                onSelect={goTo}
                onKeyDown={handleStepKey}
              />
            ))}
          </div>
        </div>

        {title && (
          <h1 className="mt-8 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>
        )}
      </section>
    </MotionConfig>
  );
}

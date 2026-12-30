import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { Motion } from '../useMotion';
import { LineIcon, type LineIconName } from './Icons';

/**
 * Mesmo roteiro da animação da landing page (FunnelMotionHero), no visual da home e só com
 * CSS: a biblioteca de animação de lá não entra no carregamento desta página.
 * Os elementos "ponte" (Bridge) não saem de cena: mudam de lugar e de tamanho e viram o
 * elemento principal da etapa seguinte.
 */
const STEPS: readonly { label: string; icon: LineIconName; tone: string }[] = [
  { label: 'Google Ads', icon: 'megaphone', tone: 'blue' },
  { label: 'Busca no Google', icon: 'search', tone: 'blue' },
  { label: 'Anúncio no feed', icon: 'phone', tone: 'purple' },
  { label: 'Story', icon: 'phone', tone: 'purple' },
  { label: 'Analytics', icon: 'chart', tone: 'orange' },
  { label: 'CRM', icon: 'window', tone: 'navy' },
  { label: 'Venda', icon: 'check', tone: 'green' },
];

/** Cada quadro é um momento da etapa: [etapa, momento, duração em ms]. */
const FRAMES = [
  [0, 0, 2600],
  [0, 1, 900],
  [1, 0, 1500],
  [1, 1, 1900],
  [2, 0, 1500],
  [2, 1, 1300],
  [3, 0, 1900],
  [3, 1, 700],
  [4, 0, 2000],
  [4, 1, 1900],
  [5, 0, 1000],
  [5, 1, 1000],
  [5, 2, 1000],
  [5, 3, 900],
  [6, 0, 2800],
] as const;

const stepDuration = (step: number) =>
  FRAMES.reduce((sum, [s, , ms]) => (s === step ? sum + ms : sum), 0);

/** Posições em cqw (1% da largura do palco). */
type Rect = readonly [x: number, y: number, w: number, h: number];

const place = ([x, y, w, h]: Rect): CSSProperties => ({
  left: `${x}cqw`,
  top: `${y}cqw`,
  width: `${w}cqw`,
  height: `${h}cqw`,
});

const CRM_X = [10, 37.3, 64.6] as const;
const dealAt = (column: number): Rect => [CRM_X[column] + 1.2, 29, 23, 20];

function Bridge({
  rect,
  on,
  className,
  children,
}: {
  rect: Rect;
  on: boolean;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`ha-bridge ${className}${on ? ' is-on' : ''}`} style={place(rect)}>
      {children}
    </div>
  );
}

function Face({ on, className = '', children }: { on: boolean; className?: string; children: ReactNode }) {
  return <div className={`ha-face ${className}${on ? ' is-on' : ''}`}>{children}</div>;
}

/** Conta de zero ao valor quando a cena começa; parado, mostra o valor final. */
function CountUp({ value, run }: { value: number; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = value.toLocaleString('pt-BR');

  useEffect(() => {
    const node = ref.current;
    if (!run || !node) return;
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / 1300);
      node.textContent = Math.round(value * (1 - (1 - t) ** 3)).toLocaleString('pt-BR');
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.textContent = final;
    };
  }, [run, value, final]);

  return <span ref={ref}>{final}</span>;
}

function Chart({ line, rect }: { line: string; rect: Rect }) {
  return (
    <svg className="ha-chart ha-abs" viewBox="0 0 100 40" preserveAspectRatio="none" style={place(rect)}>
      <path className="ha-grid" d="M0 1H100M0 20H100M0 39H100" />
      <path className="ha-area" d={`${line}V40H0Z`} />
      <path className="ha-line" d={line} pathLength={1} />
    </svg>
  );
}

const ADS_LINE = 'M0 35C8 31 12 28 18 29S28 33 34 30 45 20 52 19 62 21 70 14 88 5 100 3';
const TRAFFIC_LINE = 'M0 37C8 35 12 31 19 32S30 34 38 26 50 22 58 20 72 14 80 10 92 3 100 2';

/** O mesmo criativo na busca, no feed e no Story. */
function Creative() {
  return (
    <svg viewBox="0 0 100 90" preserveAspectRatio="xMidYMid slice">
      <rect x="-60" y="-120" width="220" height="330" fill="#e0c6eb" />
      <circle cx="50" cy="46" r="33" fill="var(--brand-line)" />
      <path
        d="M50 27c-6-5-20-5-22 8-2 11 4 17 6 26 1 6 3 11 7 11 5 0 4-15 9-15s4 15 9 15c4 0 6-5 7-11 2-9 8-15 6-26-2-13-16-13-22-8Z"
        fill="#fff"
      />
      <path d="M37 38c1-4 4-5 7-5" stroke="#e0c6eb" style={{ strokeWidth: 3 }} strokeLinecap="round" fill="none" />
      <path d="M78 14l2.4 6.6L87 23l-6.6 2.4L78 32l-2.4-6.6L69 23l6.6-2.4Z" fill="#ff8000" />
    </svg>
  );
}

export function HeroAnimation({ motion }: { motion: Motion }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);
  const [visible, setVisible] = useState(true);
  const [step, beat, ms] = FRAMES[frame];
  const running = motion === 'on' && visible;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || document.documentElement.dataset.motion === 'off') return;
    const timer = window.setTimeout(() => setFrame((frame + 1) % FRAMES.length), ms);
    return () => window.clearTimeout(timer);
  }, [running, frame, ms]);

  const scene = (index: number, extra = '') =>
    `ha-scene${extra}${step === index ? ' is-active' : ''}`;

  const closed = step === 5 && beat === 3;
  const { label, icon, tone } = STEPS[step];

  // Fora de cena, cada ponte já espera na posição em que vai reaparecer.
  const cardRect: Rect = step === 1 ? [6, 6, 88, 14] : [11, 68, 78, 17];
  const mediaRect: Rect =
    step === 2 ? [18.6, 20, 62.8, 44] : step === 3 ? [24, 5, 52, 85] : [62, 31, 26, 25];
  const leadRect: Rect = step === 5 ? dealAt(Math.min(beat, 2)) : [11, 62, 46, 23];
  const confirmRect: Rect =
    step === 6 ? [14, 20, 72, 54] : step === 0 ? [64.6, 21, 24.4, 18] : dealAt(2);
  const tapRect: Rect = step === 4 ? [9, 49.5, 4, 4] : [48, 79, 4, 4];

  return (
    <div
      ref={stageRef}
      className="hero-anim"
      role="img"
      aria-label="Exemplo ilustrativo do caminho até a venda: a pessoa pesquisa no Google, vê o anúncio, reencontra a marca no feed e no Story do Instagram, vira um lead medido no Analytics, passa pelo CRM e fecha a compra."
    >
      <div className="ha" aria-hidden="true">
        {/* 1. Google Ads */}
        <div className={scene(0)}>
          <div className="ha-panel" />
          <div className="ha-abs ha-head" style={place([11, 10, 78, 7])}>
            <svg className="ha-gads" viewBox="0 0 24 24">
              <path d="M12 5 5 18" stroke="#fbbc04" />
              <path d="m12 5 7 13" stroke="#1a73e8" />
              <path d="M5 18h.01" stroke="#188038" />
            </svg>
            <strong>Google Ads</strong>
            <small className="ha-live">Campanha ativa</small>
          </div>
          <div className="ha-abs ha-tile" style={place([11, 21, 24.4, 18])}>
            <small>Cliques</small>
            <b>
              <CountUp value={1284} run={running && step === 0} />
            </b>
          </div>
          <div className="ha-abs ha-tile" style={place([37.8, 21, 24.4, 18])}>
            <small>Conversões</small>
            <b>
              <CountUp value={96} run={running && step === 0} />
            </b>
          </div>
          <Chart line={ADS_LINE} rect={[11, 43, 78, 21]} />
        </div>

        {/* 2. Busca no Google */}
        <div className={`${scene(1)}${step === 1 && beat === 0 ? ' is-waiting' : ''}`}>
          <div className="ha-panel ha-panel--results" />
          <div className="ha-abs ha-result" style={place([11, 30, 48, 32])}>
            <small>
              <b>Patrocinado</b>
            </small>
            <small>suaempresa.com.br</small>
            <strong>Dentista no centro: agende hoje</strong>
          </div>
          {(
            [
              [11, 61, 77, 2.4],
              [11, 65.5, 56, 2.4],
              [11, 74, 28, 2.4],
              [11, 78.5, 68, 2.4],
            ] as const
          ).map((rect) => (
            <i key={rect[1]} className="ha-abs ha-bar" style={place(rect)} />
          ))}
        </div>

        {/* 3. Feed do Instagram */}
        <div className={scene(2)}>
          <div className="ha-panel ha-panel--phone" />
          <div className="ha-abs ha-profile" style={place([22, 8.5, 56, 9])}>
            <span className="ha-avatar">S</span>
            <span>
              <b>suaempresa</b>
              <small>Patrocinado</small>
            </span>
          </div>
          <div className="ha-abs ha-more" style={place([18.6, 64, 62.8, 9])}>
            Saiba mais
            <span>→</span>
          </div>
          <div className="ha-abs ha-social" style={place([22, 77, 56, 8])}>
            <svg className={step === 2 && beat === 1 ? 'is-liked' : undefined} viewBox="0 0 24 24">
              <path d="M12 20.5S3.5 15.6 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.3-8.5 11.2-8.5 11.2z" />
            </svg>
            <LineIcon name="chat" />
            <svg viewBox="0 0 24 24">
              <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z" />
            </svg>
          </div>
        </div>

        {/* 5. Analytics */}
        <div className={scene(4)}>
          <div className="ha-panel" />
          <div className="ha-abs ha-head" style={place([11, 10, 78, 7])}>
            <strong>Tráfego e conversão</strong>
            <small>GA4</small>
          </div>
          <Chart line={TRAFFIC_LINE} rect={[11, 21, 78, 33]} />
          <div className="ha-abs ha-tile" style={place([60, 62, 29, 23])}>
            <small>Conversão</small>
            <b>7,5%</b>
          </div>
        </div>

        {/* 6. CRM */}
        <div className={scene(5)}>
          <div className="ha-panel" />
          <div className="ha-abs ha-head" style={place([11, 10, 78, 7])}>
            <strong>Pipeline de vendas</strong>
          </div>
          {['Novo', 'Proposta', 'Fechado'].map((name, column) => (
            <div
              key={name}
              className={`ha-abs ha-column${column === Math.min(beat, 2) ? ' is-current' : ''}`}
              style={place([CRM_X[column], 20, 25.4, 66])}
            >
              <small>{name}</small>
              {Array.from({ length: 2 - (column % 2) }, (_, card) => (
                <span key={card} style={{ top: `${32 + card * 14}cqw` }}>
                  <i />
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* 7. Venda */}
        <div className={scene(6)}>
          <span className="ha-abs ha-ring" style={place([3, 0, 94, 94])} />
          <span className="ha-abs ha-ring" style={place([14, 11, 72, 72])} />
        </div>

        {/* Pontes */}
        <Bridge
          on={step <= 1}
          rect={cardRect}
          className={`ha-card${step === 0 && beat === 1 ? ' is-lit' : ''}`}
        >
          <Face on={step !== 1} className="ha-keyword">
            <small>Palavra-chave</small>
            <strong>dentista no centro</strong>
          </Face>
          <Face on={step === 1} className="ha-query">
            <LineIcon name="search" />
            <span className={step === 1 ? 'ha-typed' : undefined}>dentista no centro</span>
          </Face>
        </Bridge>

        <Bridge
          on={(step === 1 && beat === 1) || step === 2 || step === 3}
          rect={mediaRect}
          className={`ha-media${step === 2 ? ' ha-media--feed' : step === 3 ? ' ha-media--story' : ''}`}
        >
          <Creative />
        </Bridge>

        <Bridge on={step === 4 ? beat === 1 : step === 5 && !closed} rect={leadRect} className="ha-lead">
          <Face on={step !== 5}>
            <small>Leads qualificados</small>
            <b className="ha-big">
              <CountUp value={148} run={running && step === 4 && beat === 1} />
            </b>
          </Face>
          <Face on={step === 5}>
            <strong>Marina C.</strong>
            <small>R$ 4.800</small>
          </Face>
        </Bridge>

        <Bridge on={closed || step === 6 || step === 0} rect={confirmRect} className="ha-confirm">
          <Face on={step === 0}>
            <small>ROAS</small>
            <b className="ha-value">6,2x</b>
          </Face>
          <Face on={step === 5} className="ha-face--center">
            <LineIcon name="check" />
            <strong>Fechado</strong>
          </Face>
          <Face on={step === 6} className={`ha-face--center ha-sale${step === 6 ? ' is-playing' : ''}`}>
            <svg viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="21" pathLength={1} />
              <path d="m15 25 6.5 6.5L34 18" pathLength={1} />
            </svg>
            <strong>Venda concluída</strong>
            <span>R$ 4.800 · ROAS 6,2x</span>
          </Face>
        </Bridge>

        {/* 4. Story: a interface fica por cima do criativo, que é uma ponte */}
        <div className={scene(3, ' ha-story')}>
          <span className="ha-abs ha-story-bar" style={place([27.5, 8.5, 45, 1])}>
            <i />
          </span>
          <div className="ha-abs ha-profile" style={place([27.5, 11.5, 45, 8])}>
            <span className="ha-avatar">S</span>
            <b>suaempresa</b>
          </div>
          <strong className="ha-abs ha-story-title" style={place([28, 22, 44, 12])}>
            Agende sua avaliação
          </strong>
          <span
            className={`ha-abs ha-story-btn${step === 3 && beat === 1 ? ' is-pressed' : ''}`}
            style={place([30, 75.5, 40, 11])}
          >
            Agendar agora
          </span>
        </div>

        {/* O toque no Story vira o primeiro ponto do gráfico */}
        <span
          className={`ha-tap${(step === 3 && beat === 1) || (step === 4 && beat === 0) ? ' is-on' : ''}`}
          style={place(tapRect)}
        />

        <div className="ha-foot">
          <span className={`ha-chip ha-chip--${tone}`} key={step}>
            <span>
              <LineIcon name={icon} />
            </span>
            {label}
          </span>
          <span className="ha-progress">
            {STEPS.map((item, index) => (
              <i
                key={item.label}
                className={index < step ? 'is-done' : index === step ? 'is-current' : undefined}
                style={{ '--dur': `${stepDuration(index)}ms` } as CSSProperties}
              />
            ))}
          </span>
        </div>
      </div>
      <p className="ha-note" aria-hidden="true">
        Exemplo ilustrativo
      </p>
    </div>
  );
}

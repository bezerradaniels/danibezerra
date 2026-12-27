import './styles/funnel.css';
import FunnelMotionHero from './components/FunnelMotionHero';
import type { FunnelMotionHeroProps } from './components/FunnelMotionHero';

export type LpFunnelProps = Pick<FunnelMotionHeroProps, 'paused' | 'onPausedChange'>;

export default function LpFunnel(props: LpFunnelProps) {
  return (
    <div className="funnel">
      {/* Começa onde o quadro parado do HTML está: números contados e gráfico pronto. */}
      <FunnelMotionHero startAt={2.5} {...props} />
    </div>
  );
}

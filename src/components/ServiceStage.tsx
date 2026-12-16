import { LineIcon } from './Icons';

export function ServiceStage({ variant }: { variant: 'ads' | 'web' | 'data' }) {
  if (variant === 'ads') {
    return (
      <div className="service-stage" aria-hidden="true">
        <div className="fx">
          <div className="fx-box fx-ad">
            <small>Patrocinado</small>
            <i className="fx-photo" />
            <i className="fx-line" />
            <span className="fx-btn">Falar no WhatsApp</span>
          </div>
          <svg className="fx-cursor" viewBox="0 0 24 24">
            <path d="M4 3l7.5 18 2.3-7.2L21 11.5z" />
          </svg>
          <div className="fx-box fx-toast fx-toast-1">
            <span>
              <LineIcon name="chat" />
            </span>
            <span>
              Novo lead no WhatsApp
              <small>Google Ads · agora</small>
            </span>
          </div>
          <div className="fx-box fx-toast fx-toast-2">
            <span>
              <LineIcon name="target" />
            </span>
            <span>
              Conversão validada
              <small>GA4 + API de Conversões</small>
            </span>
          </div>
          <div className="fx-box fx-toast fx-toast-3">
            <span>
              <LineIcon name="chart" />
            </span>
            <span>
              Custo por lead menor
              <small>Otimização semanal</small>
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'web') {
    return (
      <div className="service-stage" aria-hidden="true">
        <div className="fx">
          <div className="fx-box fx-window">
            <div className="fx-bar">
              <i />
              <i />
              <i />
            </div>
            <div className="fx-page">
              <i />
              <i />
              <b />
              <div className="fx-tiles">
                <i />
                <i />
                <i />
              </div>
            </div>
            <span className="fx-zap">
              <LineIcon name="chat" />
            </span>
          </div>
          <div className="fx-devices">
            <span>
              <LineIcon name="monitor" />
            </span>
            <span>
              <LineIcon name="tablet" />
            </span>
            <span>
              <LineIcon name="phone" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="service-stage" aria-hidden="true">
      <div className="fx">
        <div className="fx-box fx-search">
          <LineIcon name="search" />
          <span className="fx-typed">clínica perto de mim</span>
        </div>
        <div className="fx-box fx-result fx-winner">
          <LineIcon name="pin" />
          <span>Sua empresa</span>
          <span className="fx-ai">
            <LineIcon name="spark" />
            Citada em IA
          </span>
        </div>
        <div className="fx-box fx-result fx-other-1">
          <i />
          <i />
        </div>
        <div className="fx-box fx-result fx-other-2">
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

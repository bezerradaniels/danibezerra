import type { ReactNode } from 'react';

/**
 * Ícones da seção "O que está incluído". Todos no mesmo gesto: uma linha grossa e curva, de uma
 * cor só, com as pontas cortadas retas e tracinhos soltos de ênfase.
 *
 * `name` e as classes `i-*` ligam cada parte ao movimento dela, em lp.css.
 */
const Icon = ({ name, children }: { name: string; children: ReactNode }) => (
  <svg
    className={`lp-include-icon lp-include-icon--${name}`}
    viewBox="0 0 96 96"
    fill="none"
    stroke="currentColor"
    strokeWidth="6.5"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

/** Um olho atento, com a pupila aberta como um brilho. */
export const DailyIcon = () => (
  <Icon name="eye">
    <path
      className="i-body"
      d="M6 60C18 41 32 33 48 33s31 9 42 27C79 77 65 86 48 86S17 77 6 60zM51.4 46.9A13 13 0 1 0 60.6 56.1"
    />
    <path className="i-sparks" d="M22 27l-7-12M48 21V7M74 27l7-12" />
  </Icon>
);

/** Moeda aberta, com o valor saindo para o lado certo. */
export const BudgetIcon = () => (
  <Icon name="coin">
    <path d="M51.5 16.8A36 36 0 1 0 79.2 44.5" />
    <path
      className="i-body"
      d="M58 42c-2-6-7-9-14-9-8 0-14 4-14 10 0 13 29 4 29 17 0 6-6 10-15 10-8 0-13-3-15-9M44 33v-7M44 77v-7"
    />
    <path className="i-sparks" d="M62.8 16.7l5.6-10.6M72.3 23.7l8.5-8.5M79.3 33.2l10.6-5.6" />
  </Icon>
);

/** Megafone: o anúncio que chamou mais atenção. */
export const AdTestIcon = () => (
  <Icon name="horn">
    <path
      className="i-body"
      d="M28 39c15-1 27-8 35-21 9 14 13 34 11 55-11-9-23-12-38-11-15 2-26-2-26-11 0-8 7-11 18-12zM28 63c0 9 2 16 6 21 5 6 14 3 13-4-1-6-2-11-2-18"
    />
    <path className="i-sparks" d="M82 33l9-5M85 47h10M85 61l9 4" />
  </Icon>
);

/** Cursor no instante do clique. */
export const MetricsIcon = () => (
  <Icon name="click">
    <path
      className="i-body"
      d="M33 33c17 2 38 8 50 14 8 4 7 12-1 14l-16 5-5 16c-2 8-10 9-14 1-6-12-12-33-14-50z"
    />
    <path className="i-sparks" d="M23 23L12 12M39 20l2-14M20 39L6 41" />
  </Icon>
);

/** Balão de conversa com as barras do relatório dentro. */
export const ReportIcon = () => (
  <Icon name="report">
    <path d="M31 76C16 71 8 59 8 45 8 24 25 9 48 9s40 15 40 36-15 34-33 34c-9 0-13 9-23 11-6 1-12 0-16-3 8-2 15-6 15-11z" />
    <path className="i-bar" d="M33 59V47" />
    <path className="i-bar" d="M48 59V37" />
    <path className="i-bar" d="M63 59V27" />
  </Icon>
);

/** Medidor com o ponteiro saindo de um laço. */
export const DashboardIcon = () => (
  <Icon name="gauge">
    <path d="M20 82C12 74 7 64 7 52 7 29 25 11 48 11s41 18 41 41c0 12-5 22-13 30" />
    <path
      className="i-body"
      d="M69 33L53 57c5 5 5 14-1 18-7 4-16 0-17-8-1-7 6-13 13-12 2 0 4 1 5 2"
    />
  </Icon>
);

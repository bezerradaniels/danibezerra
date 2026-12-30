import { DADOS, PRECO, TELEFONE } from './dados';
import trabalhos from '../../content/trabalhos.json';

export interface ClientLogo {
  name: string;
  src: string;
  scale?: number;
  /** Aparece também na página do catálogo. */
  catalog: boolean;
}

export interface ServiceCardData {
  key: 'ads' | 'web' | 'data';
  name: string;
  description: string;
  bullets: { icon: 'target' | 'chart' | 'megaphone' | 'window' | 'phone' | 'chat' | 'search' | 'spark' | 'check'; text: string }[];
  ctaLabel: string;
  serviceValue: string;
}

export interface ServiceHighlight {
  icon: 'search' | 'heart' | 'page' | 'site' | 'chart' | 'rank' | 'spark' | 'catalog';
  name: string;
  description: string;
  /** Opção de SERVICE_OPTIONS que já vai marcada no formulário. */
  serviceValue?: (typeof SERVICE_OPTIONS)[number];
  /** Serviço com página própria. */
  href?: string;
}

export interface ProblemItem {
  title: string;
  description: string;
  visual: 'dark-funnel' | 'wasted-clicks' | 'weak-page';
}

export interface MethodStep {
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  name: string;
  category: string;
  description?: string;
  url?: string;
  image: string;
  alt: string;
}

export interface CertificationItem {
  name: string;
  subtitle: string;
  img: string;
  url: string;
}

export interface CareerItem {
  period: string;
  company: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  name: 'Daniel Bezerra',
  url: 'https://danibezerra.com',
  whatsappNumber: `55${DADOS.whatsapp}`,
  whatsappDisplay: TELEFONE,
  whatsappDefaultMessage:
    'Olá, Daniel! Vim pelo site e quero saber mais sobre gestão de tráfego pago.',
  email: DADOS.email,
  instagramHandle: `@${DADOS.instagram}`,
  instagramUrl: `https://www.instagram.com/${DADOS.instagram}`,
  linkedinUrl: `https://www.linkedin.com/in/${DADOS.linkedin}/`,
  legal: {
    company: 'DSB Soluções em Publicidade Online Ltda',
    cnpj: 'CNPJ 59.747.553/0001-55',
    taxId: '59.747.553/0001-55',
    address: 'SHCS CR Qd. 516, Bloco B, 69, Asa Sul, Brasília/DF',
    street: 'SHCS CR Qd. 516, Bloco B, 69, Asa Sul',
    year: 2026,
  },
} as const;

export const getWhatsAppUrl = (message: string = SITE.whatsappDefaultMessage): string =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Catálogo', href: '/catalogo/' },
  { label: 'Método', href: '#metodo' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'FAQ', href: '#faq' },
] as const;

// Páginas institucionais. Os endereços em inglês são os que os agentes de IA reconhecem.
export const COMPANY_LINKS = [
  { label: 'Sobre', href: '/about/' },
  { label: 'Parceria para agências', href: '/trafego-pago-white-label/' },
  { label: 'Contato', href: '/contact/' },
  { label: 'Termos de uso', href: '/terms/' },
  { label: 'Política de privacidade', href: '/privacidade/' },
] as const;

// Portfólio e clientes ficam em content/trabalhos.json, que o painel edita.
export const CLIENTS: ClientLogo[] = trabalhos.clientes.map((item) => ({
  name: item.nome,
  src: item.imagem,
  scale: item.tamanho === 100 ? undefined : item.tamanho / 100,
  catalog: item.catalogo,
}));

export const SERVICES: ServiceCardData[] = [
  {
    key: 'ads',
    name: 'Google Ads e Meta Ads',
    description:
      'Campanhas estruturadas por intenção de compra no Google, Instagram e Facebook, com bloqueio semanal de buscas irrelevantes.',
    bullets: [
      { icon: 'target', text: 'Pesquisa, Performance Max e YouTube focados em demanda quente' },
      { icon: 'megaphone', text: 'Criativos, públicos e API de Conversões no Instagram e Facebook' },
      { icon: 'chart', text: 'Otimização semanal orientada a custo por lead e ROI real' },
    ],
    ctaLabel: 'Quero gestão de anúncios',
    serviceValue: 'Google Ads',
  },
  {
    key: 'web',
    name: 'Landing pages e sites',
    description:
      'Páginas rápidas e próprias, pensadas para transformar o clique do anúncio em conversa no WhatsApp ou pedido de orçamento.',
    bullets: [
      { icon: 'window', text: 'Landing pages de alta conversão para campanhas de mídia paga' },
      { icon: 'phone', text: 'Sites institucionais rápidos, responsivos e 100% no seu domínio' },
      { icon: 'chat', text: 'Oferta clara e caminho direto para o WhatsApp e formulário' },
    ],
    ctaLabel: 'Quero uma página que converte',
    serviceValue: 'Criação de sites',
  },
  {
    key: 'data',
    name: 'GA4, dados e SEO',
    description:
      'Mensuração ponta a ponta para o algoritmo aprender quem realmente compra, combinada à presença orgânica no Google e em IAs.',
    bullets: [
      { icon: 'chart', text: 'GA4, Tag Manager, eventos de WhatsApp e API de Conversões' },
      { icon: 'search', text: 'SEO técnico para aparecer nas buscas orgânicas do seu segmento' },
      { icon: 'spark', text: 'AEO e GEO para sua marca ser citada em respostas de IA' },
    ],
    ctaLabel: 'Quero estruturar dados e SEO',
    serviceValue: 'GA4 e mensuração',
  },
];

/** O que a home mostra. SERVICES, acima, continua sendo a fonte dos dados para buscadores e IAs. */
export const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    icon: 'search',
    name: 'Google Ads',
    description: 'Pesquisa, Performance Max e YouTube para quem já procura o que você vende.',
    serviceValue: 'Google Ads',
  },
  {
    icon: 'heart',
    name: 'Meta Ads',
    description: 'Criativos e públicos no Instagram e no Facebook para despertar o interesse.',
    serviceValue: 'Meta Ads',
  },
  {
    icon: 'page',
    name: 'Landing pages',
    description: 'Páginas de campanha com oferta clara e caminho direto para o WhatsApp.',
    serviceValue: 'Criação de sites',
  },
  {
    icon: 'site',
    name: 'Sites',
    description: 'Sites rápidos, que funcionam bem no celular e ficam no seu domínio.',
    serviceValue: 'Criação de sites',
  },
  {
    icon: 'chart',
    name: 'GA4 e mensuração',
    description: 'GA4, Tag Manager e API de Conversões mostram qual anúncio trouxe o cliente.',
    serviceValue: 'GA4 e mensuração',
  },
  {
    icon: 'rank',
    name: 'SEO',
    description: 'Ajustes técnicos para aparecer nas buscas do seu segmento sem pagar por clique.',
    serviceValue: 'SEO',
  },
  {
    icon: 'spark',
    name: 'Respostas de IA',
    description: 'AEO e GEO para sua marca ser citada no ChatGPT e na IA do Google.',
    serviceValue: 'SEO',
  },
  {
    icon: 'catalog',
    name: 'Catálogo digital',
    description: 'Seus produtos em uma página, com o pedido chegando pelo WhatsApp.',
    href: '/catalogo/',
  },
];

export const PROBLEMS: ProblemItem[] = [
  {
    title: 'Campanhas no escuro, sem mensuração',
    description:
      'Sem conversão configurada no GA4, Tag Manager e API de Conversões, o algoritmo otimiza para clique curioso em vez de cliente.',
    visual: 'dark-funnel',
  },
  {
    title: 'Verba drenada por buscas erradas',
    description:
      'Sem palavras-chave negativas, segmentação por intenção e revisão semanal, boa parte do orçamento vai para quem não compra.',
    visual: 'wasted-clicks',
  },
  {
    title: 'Anúncio forte levando para página fraca',
    description:
      'Tráfego pago sem página rápida, oferta clara e chamada direta para o WhatsApp desperdiça o clique antes da conversa começar.',
    visual: 'weak-page',
  },
];

/** As quatro primeiras são feitas uma vez; as outras se repetem toda semana. */
export const METHOD_BASE_COUNT = 4;

export const METHOD_STEPS: MethodStep[] = [
  {
    title: 'Diagnóstico',
    description: 'Entendo o negócio, a verba de mídia, a oferta e qual meta precisa melhorar.',
  },
  {
    title: 'Mensuração',
    description: 'Configuro GA4, Tag Manager, eventos de WhatsApp e API de Conversões.',
  },
  {
    title: 'Estrutura e página',
    description: 'Organizo campanhas por intenção e ajusto a página de destino para converter.',
  },
  {
    title: 'Campanhas no ar',
    description: 'Subo Google Ads e Meta Ads com segmentação, criativos e palavras-chave negativas.',
  },
  {
    title: 'Otimização semanal',
    description: 'Corto desperdícios, testo anúncios e realoco verba para o que gera lead qualificado.',
  },
  {
    title: 'Relatório e escala',
    description: 'Você acompanha custo por lead e retorno real, com acesso total às suas contas.',
  },
];

export const PORTFOLIO: PortfolioItem[] = trabalhos.portfolio.map((item) => ({
  id: item.id,
  name: item.nome,
  category: item.categoria,
  description: item.descricao || undefined,
  url: item.url || undefined,
  image: item.imagem,
  alt: item.alt,
}));

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Google Ads Search',
    subtitle: 'Rede de Pesquisa',
    img: '/assets/certificacoes/google-ads-search.png',
    url: 'https://skillshop.credential.net/dac9bde9-d83c-40e5-bae5-a534e06f9832',
  },
  {
    name: 'Rede de Pesquisa',
    subtitle: 'Certificação em português',
    img: '/assets/certificacoes/google-ads-pesquisa-ptbr.png',
    url: 'https://skillshop.credential.net/eebbe24b-c6e9-4b38-b9a2-0b1d799c055a',
  },
  {
    name: 'IA e Performance',
    subtitle: 'AI-Powered Performance',
    img: '/assets/certificacoes/ai-powered-performance-ads.png',
    url: 'https://skillshop.credential.net/0c0c2225-514b-49e4-a440-7cbe1f3a8eff',
  },
  {
    name: 'Google Ads Display',
    subtitle: 'Rede de Display',
    img: '/assets/certificacoes/google-ads-display.png',
    url: 'https://skillshop.credential.net/d9572d01-1f96-49ab-b251-c47576086ba1',
  },
  {
    name: 'Mensuração',
    subtitle: 'Google Ads Measurement',
    img: '/assets/certificacoes/google-ads-measurement.png',
    url: 'https://skillshop.credential.net/aad2aa2c-19ba-4de0-9ab8-aa4f01064631',
  },
];

export const CAREER: CareerItem[] = [
  { period: 'Jun/2025 até hoje', company: 'RediRedi' },
  { period: 'Ago/2024 a Mai/2025', company: 'Agência Storica' },
  { period: 'Fev/2024 a Jul/2024', company: 'Full Cycle' },
  { period: 'Set/2021 a Dez/2023', company: 'Conta Azul' },
  { period: 'Fev/2018 a Set/2021', company: 'Fusão Online' },
  { period: 'Out/2014 a Dez/2016', company: 'Intuit / ZeroPaper' },
  { period: '2010 a 2014', company: 'LinkBiz, 7 Pontos e Brasília Mídia' },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Como funciona a gestão de Google Ads e Meta Ads?',
    answer:
      'Primeiro, garanto que a conversão está medida no GA4 e no Tag Manager. Depois, o trabalho é contínuo: estruturação por intenção, bloqueio semanal de buscas que não trazem cliente, testes de criativos e verba realocada para o que traz cliente.',
  },
  {
    question: 'Quanto custa a gestão de Google Ads e Meta Ads?',
    answer:
      `${PRECO.resposta} A verba dos anúncios é separada e paga direto ao Google e à Meta.`,
  },
  {
    question: 'Qual é a verba mínima recomendada para anunciar?',
    answer:
      `Para a maioria das empresas de serviços, clínicas e negócios locais, recomendo a partir de ${PRECO.verba}/mês em mídia para gerar volume suficiente de cliques, dados e aprendizado do algoritmo.`,
  },
  {
    question: 'As contas de anúncio ficam no meu nome?',
    answer:
      'Sim, sempre. Google Ads, Meta Ads, GA4, Tag Manager, domínio e site ficam 100% no seu nome e CNPJ. Você acompanha tudo em tempo real, sem dependência.',
  },
  {
    question: 'Já anuncio ou tenho um site que não converte. Você ajuda?',
    answer:
      'Sim. Audito suas campanhas atuais, a medição de conversões e a página de destino para identificar onde a verba está vazando e o que precisa ser ajustado antes de escalar.',
  },
  {
    question: 'Preciso contratar um site ou landing page antes de anunciar?',
    answer:
      'Se você já tem uma página rápida e clara, começamos por ela. Se a página atual derruba a conversão, também posso criar uma landing page otimizada para os anúncios.',
  },
  {
    question: 'Você garante quantidade de vendas ou ROAS fixo?',
    answer:
      'Não, e desconfie de quem promete. Resultado depende de oferta, concorrência e atendimento comercial. Eu garanto método técnico, otimização semanal e medição honesta dos números.',
  },
];

export const SERVICE_OPTIONS = [
  'Google Ads',
  'Meta Ads',
  'GA4 e mensuração',
  'Criação de sites',
  'Catálogo digital',
  'SEO',
] as const;

// Escopo da gestão, o mesmo descrito na primeira resposta do FAQ.
export const PRICE_INCLUDES = [
  'Conversões medidas no GA4 e no Tag Manager',
  'Campanhas estruturadas por intenção de busca',
  'Bloqueio semanal de buscas que não trazem cliente',
  'Testes de criativos',
  'Verba realocada para o que traz cliente',
];

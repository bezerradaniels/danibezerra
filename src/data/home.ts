export interface ClientLogo {
  name: string;
  src: string;
  scale?: number;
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
  name: string;
  category: string;
  description?: string;
  url?: string;
  webp: string;
  png: string;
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
  whatsappNumber: '5577992116008',
  whatsappDisplay: '(77) 99211-6008',
  whatsappDefaultMessage:
    'Olá, Daniel! Vim pelo site e quero saber mais sobre gestão de tráfego pago.',
  email: 'contato@danibezerra.com',
  instagramHandle: '@bezerradaniels',
  instagramUrl: 'https://www.instagram.com/bezerradaniels',
  linkedinUrl: 'https://www.linkedin.com/in/bezerradaniels/',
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

export const CLIENTS: ClientLogo[] = [
  { name: 'Academia Hazak Fit', src: '/assets/clientes/academia-hazak-fit.webp' },
  { name: 'Benu ERP', src: '/assets/clientes/benu-erp.webp' },
  { name: 'Faculdade JK', src: '/assets/clientes/faculdade-jk.webp' },
  { name: 'Moura Advocacia', src: '/assets/clientes/moura-advocacia.webp' },
  { name: 'Neurob', src: '/assets/clientes/neurob.webp' },
  { name: 'Solar Haus', src: '/assets/clientes/solar-haus.webp' },
  { name: 'Gráfica Inova Print', src: '/assets/clientes/grafica-inova-print.webp' },
  { name: 'Casa e Bebê', src: '/assets/clientes/casa-e-bebe.webp' },
  { name: 'Amenities Web', src: '/assets/clientes/amenities-web.webp' },
  { name: 'Bike Registrada', src: '/assets/clientes/bike-registrada.webp', scale: 1.35 },
  { name: 'DIVS Segurança', src: '/assets/clientes/divs-seguranca.webp' },
  { name: 'HVB', src: '/assets/clientes/hvb.webp' },
  { name: 'Igreja Comunidade das Nações', src: '/assets/clientes/igreja-comunidade-das-nacoes.webp' },
  { name: 'Juninho Personal', src: '/assets/clientes/juninho-personal.webp', scale: 1.4 },
];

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

export const PORTFOLIO: PortfolioItem[] = [
  {
    name: 'Hazak Fit',
    category: 'Academia',
    description: 'O site vende a matrícula: planos, estrutura e o botão de assinar ficam sempre à vista.',
    url: 'hazakfit.com.br',
    webp: '/assets/portfolio/academia-hazak-fit.webp',
    png: '/assets/portfolio/academia-hazak-fit.png',
    alt: 'Site da Hazak Fit exibido no computador e no celular',
  },
  {
    name: 'Clínica Sim',
    category: 'Centro clínico',
    description: 'Apresenta as especialidades e leva o paciente direto para o agendamento pelo WhatsApp.',
    url: 'simbjl.com.br',
    webp: '/assets/portfolio/clinica-SIM.webp',
    png: '/assets/portfolio/clinica-SIM.png',
    alt: 'Site da Clínica Sim exibido no computador e no celular',
  },
  {
    name: 'Dra. Ane Elise',
    category: 'Odontologia',
    description: 'Une estética e acolhimento: tratamentos explicados, resultados e avaliação em um clique.',
    url: 'draaneelise.com.br',
    webp: '/assets/portfolio/dra-ane-elise.webp',
    png: '/assets/portfolio/dra-ane-elise.png',
    alt: 'Site da Dra. Ane Elise exibido no computador e no celular',
  },
  {
    name: 'Casa e Bebê',
    category: 'Hub de babás',
    description: 'Página clara para famílias encontrarem atendimento confiável com contato imediato.',
    webp: '/assets/portfolio/casa-e-bebe.webp',
    png: '/assets/portfolio/casa-e-bebe.png',
    alt: 'Site da Casa e Bebê exibido no computador e no celular',
  },
  {
    name: 'Personal Juninho',
    category: 'Personal trainer',
    description: 'Estrutura focada em planos de treino, autoridade e conversão rápida via WhatsApp.',
    webp: '/assets/portfolio/juninho-personal.webp',
    png: '/assets/portfolio/juninho-personal.png',
    alt: 'Site do Personal Juninho exibido no computador e no celular',
  },
  {
    name: 'Inova Print',
    category: 'Gráfica',
    description: 'Catálogo direto de serviços gráficos pensado para captar pedidos de orçamento.',
    webp: '/assets/portfolio/grafica-inovaprint.webp',
    png: '/assets/portfolio/grafica-inovaprint.png',
    alt: 'Site da Inova Print exibido no computador e no celular',
  },
];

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
      'A partir de R$ 800 por mês, com as duas plataformas juntas. Nos 6 primeiros meses há 50% de desconto, então começa em R$ 400 por mês. A verba dos anúncios é separada e paga direto ao Google e à Meta.',
  },
  {
    question: 'Qual é a verba mínima recomendada para anunciar?',
    answer:
      'Para a maioria das empresas de serviços, clínicas e negócios locais, recomendo a partir de R$ 1.500 a R$ 3.000/mês em mídia para gerar volume suficiente de cliques, dados e aprendizado do algoritmo.',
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

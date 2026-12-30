import type { CatalogIconName } from '../components/CatalogIcons';
import { DADOS } from './dados';

const fim = DADOS.catalogo_promo && DADOS.catalogo_promo_ate ? DADOS.catalogo_promo_ate : null;

// Valores do serviço de catálogo. O preço promocional sai do ar sozinho depois do prazo.
export const CATALOG_PRICE = {
  full: DADOS.catalogo,
  cash: (DADOS.catalogo * (100 - DADOS.catalogo_avista)) / 100,
  cashDiscount: DADOS.catalogo_avista,
  promo: DADOS.catalogo_promo ?? 0,
  // Vale até o fim do último dia, no horário de Brasília. Sem promoção, já terminou.
  promoEndsAt: fim ? Date.parse(`${fim}T00:00:00-03:00`) + 86_400_000 : 0,
};

export const isPromoOn = (now: number) => now < CATALOG_PRICE.promoEndsAt;

const data = (tempo: number, ano?: boolean) =>
  new Date(tempo)
    .toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: 'numeric', month: 'long', ...(ano && { year: 'numeric' }) })
    .replace(/^1 /, '1º ');
/** Datas da promoção por extenso: "31 de dezembro". */
export const PROMO_DATES = {
  last: data(CATALOG_PRICE.promoEndsAt - 1),
  lastFull: data(CATALOG_PRICE.promoEndsAt - 1, true),
  next: data(CATALOG_PRICE.promoEndsAt),
};

export const money = (value: number) =>
  `R$\u00a0${value.toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(value) ? 0 : 2 })}`;

export const CATALOG_DEMO_URL = '/catalogo/demonstracao/';
export const CATALOG_SERVICE = 'Catálogo digital';
export const CATALOG_MESSAGE = 'Olá, Daniel! Vim pelo site e quero um catálogo de produtos.';
export const CATALOG_PROMO_MESSAGE = `Olá, Daniel! Vim pelo site e quero o catálogo de produtos pelo valor promocional de ${money(CATALOG_PRICE.promo).replace('\u00a0', ' ')}.`;

export const CATALOG_NAV = [
  { label: 'Comparativo', href: '#comparativo' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Preço', href: '#preco' },
  { label: 'Dúvidas', href: '#duvidas' },
] as const;

export const CATALOG_SHARED: { icon: CatalogIconName; title: string; description: string }[] = [
  {
    icon: 'storefront',
    title: 'Vitrine 24 horas',
    description: 'Fotos e preços abertos para consulta a qualquer hora.',
  },
  {
    icon: 'link',
    title: 'Link para divulgar',
    description: 'Um endereço só para a bio, o status e os anúncios.',
  },
  {
    icon: 'order',
    title: 'Pedido com total',
    description: 'O cliente junta os produtos e vê quanto vai gastar.',
  },
  {
    icon: 'mobile',
    title: 'Compra pelo celular',
    description: 'Abre no navegador, sem instalar aplicativo.',
  },
];

// Cada linha põe lado a lado a tarefa da loja virtual e o que acontece no catálogo.
export const CATALOG_COMPARISON = [
  {
    store: 'Contratar pagamento online e pagar taxa por venda',
    catalog: 'Você recebe do jeito que já recebe hoje',
  },
  {
    store: 'Manter página de pagamento, cadastro e senha do cliente',
    catalog: 'O cliente escolhe e chama no WhatsApp, sem cadastro',
  },
  {
    store: 'Configurar tabela de frete por região',
    catalog: 'Entrega ou retirada combinada na conversa',
  },
  {
    store: 'Conferir repasses, estornos e suspeitas de fraude',
    catalog: 'O pagamento é direto entre você e o cliente',
  },
];

export const CATALOG_STEPS = [
  {
    title: 'O cliente encontra',
    description: 'Ele chega por um anúncio no Google ou no Instagram, pelo link da bio ou por indicação.',
  },
  {
    title: 'Escolhe os produtos',
    description: 'Vê fotos e preços no celular e monta o pedido sem criar conta.',
  },
  {
    title: 'Envia no WhatsApp',
    description: 'O pedido chega para você em uma conversa, pronto para confirmar.',
  },
  {
    title: 'Você fecha a venda',
    description: 'Combina pagamento e entrega como já faz no balcão.',
  },
];

export const CATALOG_FEATURES: { icon: CatalogIconName; title: string; description: string }[] = [
  {
    icon: 'boxes',
    title: 'Produtos sem limite',
    description: 'Cadastre 20 ou 2.000 itens. O catálogo cresce junto com o seu estoque.',
  },
  {
    icon: 'trend',
    title: 'Painel de análise',
    description: 'Já configurado para você ver visitas, produtos procurados e cliques no WhatsApp.',
  },
  {
    icon: 'coupon',
    title: 'Cupons promocionais',
    description: 'Para datas comemorativas, primeira compra ou para medir cada divulgação.',
  },
  {
    icon: 'megaphone',
    title: 'Feito para anunciar',
    description: 'Desenvolvido para campanhas no Google e no Instagram, do clique até a conversa.',
  },
];

export const CATALOG_ONBOARDING = [
  {
    title: 'A gente conversa',
    description: 'Você conta o que vende e como atende. Eu confirmo o prazo e os custos antes de começar.',
  },
  {
    title: 'Você separa os produtos',
    description: 'Fotos, nomes e preços do que vai entrar primeiro.',
  },
  {
    title: 'Eu monto e configuro',
    description: 'Catálogo, pedido no WhatsApp, cupons e painel de análise.',
  },
  {
    title: 'Você confere e divulga',
    description: 'Depois da sua aprovação, o link vai ao ar, pronto para a bio e os anúncios.',
  },
];

export const CATALOG_FAQS = [
  {
    question: 'Tem mensalidade?',
    answer:
      'A criação do catálogo é um pagamento único. Domínio e hospedagem são cobrados à parte, e eu informo esses custos antes de você fechar.',
  },
  {
    question: 'Até quando vale o preço promocional?',
    answer:
      `O valor de ${money(CATALOG_PRICE.promo)} vale para quem chamar no WhatsApp ou enviar o formulário até ${PROMO_DATES.lastFull}. Se a minha resposta sair depois dessa data, o valor continua garantido.`,
    promoOnly: true,
  },
  {
    question: 'O cliente consegue pagar pelo catálogo?',
    answer:
      'Não. O catálogo não tem checkout, que é a página de pagamento online. O cliente escolhe os produtos, envia o pedido no WhatsApp e vocês combinam pagamento e entrega na conversa.',
  },
  {
    question: 'Quando vale mais a pena ter uma loja virtual?',
    answer:
      'Quando você precisa vender sem atendimento, com pagamento automático e envio para todo o Brasil. Se as suas vendas já passam por uma conversa, o catálogo resolve com bem menos trabalho.',
  },
  {
    question: 'Para quem o catálogo é indicado?',
    answer:
      'Para o comércio local que já vende conversando: lojas de bairro, moda, cosméticos, autopeças, material de construção, alimentação, presentes e negócios parecidos.',
  },
  {
    question: 'Os anúncios no Google e no Instagram estão incluídos?',
    answer:
      'O catálogo é desenvolvido para receber campanhas. A gestão dos anúncios é um serviço à parte, e a verba de mídia é paga direto ao Google e à Meta.',
  },
];

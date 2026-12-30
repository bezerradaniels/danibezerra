import type { LineIconName } from '../components/Icons';
import paginas from '../../content/servicos.json';
import { PRECO } from './dados';
import type { FaqItem } from './home';

/**
 * Páginas de serviço por nicho e por cidade. Cada item vira uma página em /<slug>/ e entra no
 * sitemap; nenhuma aparece no menu nem no rodapé do site.
 *
 * Os textos ficam em content/servicos.json, que o painel edita. Os trechos entre chaves viram o
 * preço atual (PRECOS, abaixo).
 *
 * Para criar outra, copie um item e escreva o texto dela. `contrast`, `context` e `faqs` precisam
 * ser próprios: página que só troca o nome do nicho ou da cidade é tratada como spam pelo Google.
 * O slug precisa começar com `google-ads-para-`, `google-ads-em-`, `trafego-pago-em-`, `seo-em-`
 * ou `criacao-de-sites-em-` (regra no .htaccess).
 */
export interface ServicePageData {
  slug: string;
  kind: 'ads' | 'trafego' | 'seo' | 'site';
  updated: string;
  /** Até 60 caracteres, com o nome do site. */
  title: string;
  /** Até 155 caracteres. */
  description: string;
  h1: [text: string, accent: string];
  sub: string;
  /** Primeira mensagem no WhatsApp. */
  message: string;
  serviceType: string;
  /** Cidade atendida; sem ela, a página vale para o Brasil todo. */
  city?: string;
  /** Busca de exemplo do topo; `organic` mostra um resultado comum no lugar do anúncio. */
  search?: { organic?: boolean; query: string; name: string; headline: string; text: string };
  /** Canais do topo, só nas páginas de tráfego pago. */
  channels?: { icon: LineIconName; where: string; title: string; text: string }[];
  contrast: {
    title: string;
    good: { title: string; items: string[] };
    bad: { title: string; items: string[] };
  };
  context: { title: string; intro: string; points: { title: string; text: string }[] };
  /** Ids de content/trabalhos.json que provam o trabalho para este público. */
  work?: { title: string; ids: string[] };
  /** Por que Daniel serve para este público. */
  about: string;
  faqTitle: string;
  faqs: FaqItem[];
}

const PRECOS: Record<string, string> = { verba: PRECO.verba, preco: PRECO.porMes, preco_completo: PRECO.respostaCidade };

export const SERVICE_PAGES: ServicePageData[] = JSON.parse(JSON.stringify(paginas), (_, valor) =>
  typeof valor !== 'string'
    ? valor
    : valor.replace(/\{(\w+)\}/g, (_trecho, nome: string) => {
        if (!PRECOS[nome]) throw new Error(`Trecho {${nome}} desconhecido em content/servicos.json`);
        return PRECOS[nome];
      }),
);

// Contato e preços do site inteiro. Os valores ficam em content/site.json, que o painel edita;
// aqui estão as frases que dependem deles, para nenhuma página repetir um número à mão.
import dados from '../../content/site.json';

export const DADOS: {
  /** Só números, com DDD e sem o 55. */
  whatsapp: string;
  email: string;
  instagram: string;
  linkedin: string;
  /** Horas cheias, de segunda a sexta. */
  abre: number;
  fecha: number;
  mensal: number;
  /** Porcentagem nos primeiros meses. Zero: sem desconto. */
  desconto: number;
  desconto_meses: number;
  verba_min: number;
  verba_max: number;
  catalogo: number;
  catalogo_avista: number;
  /** Null: sem promoção. */
  catalogo_promo: number | null;
  /** Último dia da promoção, AAAA-MM-DD. */
  catalogo_promo_ate: string | null;
} = dados;

const reais = (valor: number) =>
  `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(valor) ? 0 : 2 })}`;
/** Para a página: o valor não se separa do R$ na quebra de linha. */
export const colado = (texto: string) => texto.replace(/R\$ /g, 'R$\u00a0');

export const temDesconto = DADOS.desconto > 0;
export const valorInicial = (DADOS.mensal * (100 - DADOS.desconto)) / 100;
const inicial = reais(valorInicial);
const mensal = reais(DADOS.mensal);
const meses = DADOS.desconto_meses;
const primeiros = meses === 1 ? 'no primeiro mês' : `nos ${meses} primeiros meses`;
const dosPrimeiros = meses === 1 ? 'do primeiro mês' : `dos ${meses} primeiros meses`;
const seguinte = `${meses + 1}º mês`;
const verba = `${reais(DADOS.verba_min)} a ${reais(DADOS.verba_max)}`;

export const PRECO = {
  inicial,
  mensal,
  porMes: `${inicial} por mês`,
  /** Ex.: "R$ 400 por mês nos 6 primeiros meses". */
  porMesInicial: temDesconto ? `${inicial} por mês ${primeiros}` : `A partir de ${mensal} por mês`,
  faixa: temDesconto ? `${inicial} a ${mensal} por mês` : `A partir de ${mensal} por mês`,
  primeiros,
  seguinte,
  resumo: temDesconto
    ? `Gestão de Google Ads e Meta Ads a partir de ${inicial} por mês ${primeiros} (${DADOS.desconto}% de desconto) e a partir de ${mensal} por mês do ${seguinte} em diante, com as duas plataformas juntas.`
    : `Gestão de Google Ads e Meta Ads a partir de ${mensal} por mês, com as duas plataformas juntas.`,
  secao: temDesconto
    ? `É o valor ${primeiros}, com ${DADOS.desconto}% de desconto. Do ${seguinte} em diante, a partir de ${mensal} por mês, com as duas plataformas juntas.`
    : 'O valor inclui as duas plataformas juntas.',
  curto: temDesconto
    ? `Valor ${dosPrimeiros}, com ${DADOS.desconto}% de desconto. Depois, a partir de ${mensal} por mês. A verba dos anúncios é à parte.`
    : 'Google Ads e Meta Ads juntos. A verba dos anúncios é à parte.',
  formulario: temDesconto
    ? `Gestão a partir de ${mensal}/mês com ${DADOS.desconto}% de desconto ${primeiros}.`
    : `Gestão a partir de ${mensal}/mês.`,
  resposta: temDesconto
    ? `A partir de ${mensal} por mês, com as duas plataformas juntas. ${primeiros[0].toUpperCase() + primeiros.slice(1)} há ${DADOS.desconto}% de desconto, então começa em ${inicial} por mês.`
    : `A partir de ${mensal} por mês, com as duas plataformas juntas.`,
  respostaCidade: temDesconto
    ? `A partir de ${inicial} por mês ${primeiros} e de ${mensal} por mês depois, com Google Ads e Meta Ads juntos.`
    : `A partir de ${mensal} por mês, com Google Ads e Meta Ads juntos.`,
  verba,
};

export const HORARIO = `Segunda a sexta, das ${DADOS.abre}h às ${DADOS.fecha}h (horário de Brasília), exceto feriados nacionais.`;

const w = DADOS.whatsapp;
export const TELEFONE = `(${w.slice(0, 2)}) ${w.slice(2, -4)}-${w.slice(-4)}`;

/** Trechos das páginas estáticas e do llms.txt, trocados no build (scripts/prerender.mjs). */
export const LLMS = {
  contato: `Contato: WhatsApp +55 ${w.slice(0, 2)} ${w.slice(2, -4)}-${w.slice(-4)} · ${DADOS.email} · Instagram @${DADOS.instagram} · LinkedIn https://www.linkedin.com/in/${DADOS.linkedin}/`,
  preco: `Preço: ${PRECO.resumo[0].toLowerCase()}${PRECO.resumo.slice(1).replace(', com as duas plataformas juntas', '')} A verba de mídia é separada; recomendação de ${verba} por mês.`,
};

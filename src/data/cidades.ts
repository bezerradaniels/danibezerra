/**
 * Cidades previstas para as páginas "Criação de sites em ...", da maior para a menor em cada
 * região. População: estimativa do IBGE para 2026.
 *
 * Estar nesta lista não cria página. Ela só nasce quando ganha texto próprio em servicos.ts:
 * o Google trata páginas de cidade iguais entre si, só com o nome trocado, como spam.
 */
export interface City {
  name: string;
  uf: 'BA' | 'DF' | 'MG' | 'SP';
  population: number;
}

export const CITIES: Record<string, City[]> = {
  'Sudoeste da Bahia': [{ name: 'Vitória da Conquista', uf: 'BA', population: 398970 }],
  'Oeste da Bahia': [
    { name: 'Barreiras', uf: 'BA', population: 172521 },
    { name: 'Luís Eduardo Magalhães', uf: 'BA', population: 119947 },
    { name: 'Bom Jesus da Lapa', uf: 'BA', population: 68869 },
    { name: 'Barra', uf: 'BA', population: 53745 },
    { name: 'Santa Maria da Vitória', uf: 'BA', population: 40486 },
    { name: 'Serra do Ramalho', uf: 'BA', population: 36517 },
    { name: 'São Desidério', uf: 'BA', population: 35161 },
    { name: 'Correntina', uf: 'BA', population: 34347 },
    { name: 'Paratinga', uf: 'BA', population: 30689 },
    { name: 'Carinhanha', uf: 'BA', population: 30498 },
  ],
  'Distrito Federal': [{ name: 'Brasília', uf: 'DF', population: 3009996 }],
  'Minas Gerais': [
    { name: 'Belo Horizonte', uf: 'MG', population: 2415451 },
    { name: 'Uberlândia', uf: 'MG', population: 768339 },
    { name: 'Contagem', uf: 'MG', population: 652973 },
    { name: 'Juiz de Fora', uf: 'MG', population: 569588 },
    { name: 'Montes Claros', uf: 'MG', population: 440700 },
    { name: 'Betim', uf: 'MG', population: 433902 },
    { name: 'Uberaba', uf: 'MG', population: 359275 },
    { name: 'Ribeirão das Neves', uf: 'MG', population: 348996 },
    { name: 'Governador Valadares', uf: 'MG', population: 266478 },
    { name: 'Divinópolis', uf: 'MG', population: 244769 },
  ],
  'São Paulo': [
    { name: 'São Paulo', uf: 'SP', population: 11911337 },
    { name: 'Guarulhos', uf: 'SP', population: 1351284 },
    { name: 'Campinas', uf: 'SP', population: 1189761 },
    { name: 'São Bernardo do Campo', uf: 'SP', population: 842558 },
    { name: 'Santo André', uf: 'SP', population: 784290 },
    { name: 'Sorocaba', uf: 'SP', population: 766390 },
    { name: 'Osasco', uf: 'SP', population: 761441 },
    { name: 'Ribeirão Preto', uf: 'SP', population: 734538 },
    { name: 'São José dos Campos', uf: 'SP', population: 729153 },
    { name: 'São José do Rio Preto', uf: 'SP', population: 506466 },
  ],
};

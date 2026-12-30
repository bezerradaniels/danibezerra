import type { LineIconName } from '../components/Icons';
import type { FaqItem } from './home';

/**
 * Páginas de serviço por nicho e por cidade. Cada item vira uma página em /<slug>/ e entra no
 * sitemap; nenhuma aparece no menu nem no rodapé do site.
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
  /** Nomes de PORTFOLIO que provam o trabalho para este público. */
  work?: { title: string; names: string[] };
  /** Por que Daniel serve para este público. */
  about: string;
  faqTitle: string;
  faqs: FaqItem[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'google-ads-para-advogados',
    kind: 'ads',
    updated: '2026-12-28',
    title: 'Google Ads para advogados | Daniel Bezerra',
    description:
      'Gestão de Google Ads para advogados e escritórios, dentro das regras da OAB. Apareça para quem já procura a sua área de atuação. Fale com Daniel Bezerra.',
    h1: ['Google Ads para', 'advogados'],
    sub: 'Seu escritório aparece para quem já procura a sua área de atuação, com anúncios sóbrios e dentro das regras da OAB.',
    message: 'Olá, Daniel! Sou advogado(a) e quero saber mais sobre Google Ads para o meu escritório.',
    serviceType: 'Gestão de Google Ads para advogados',
    search: {
      query: 'advogado para inventário',
      name: 'Seu escritório',
      headline: 'Advocacia em inventário e sucessões',
      text: 'Conheça as etapas do inventário e os documentos necessários. Atendimento com hora marcada.',
    },
    contrast: {
      title: 'Nem toda busca jurídica é de cliente',
      good: {
        title: 'Buscas em que você aparece',
        items: [
          '“advogado trabalhista perto de mim”',
          '“advogado para inventário”',
          '“escritório de advocacia empresarial”',
          '“advogado de família” na sua cidade',
        ],
      },
      bad: {
        title: 'Buscas que eu bloqueio',
        items: [
          'Vagas, estágio e salário de advogado',
          'Modelos de petição e de contrato',
          'Consulta de processo e telefone de fórum',
          'Prova da OAB, cursos e apostilas',
        ],
      },
    },
    context: {
      title: 'Anúncio dentro das regras da OAB',
      intro:
        'O Provimento 205/2021 permite comprar palavras-chave no Google quando o anúncio responde a uma busca feita pelo próprio cliente. O cuidado está no texto e na página.',
      points: [
        {
          title: 'Texto informativo',
          text: 'O anúncio diz a área de atuação e como funciona o atendimento, sem prometer resultado.',
        },
        {
          title: 'Sem preço nem apelo',
          text: 'Nada de honorários, desconto, consulta grátis ou frase que estimule o litígio.',
        },
        {
          title: 'Sem nome de concorrente',
          text: 'Não uso o nome de outro escritório como palavra-chave.',
        },
      ],
    },
    about:
      'Trabalho com tráfego pago e dados desde 2010. Quem planeja a campanha, escreve os anúncios e explica os números sou eu. Você aprova cada texto antes de ele ir ao ar.',
    faqTitle: 'Dúvidas de advogados',
    faqs: [
      {
        question: 'Advogado pode anunciar no Google?',
        answer:
          'Pode. O Provimento 205/2021 da OAB cita o Google Ads e permite a compra de palavras-chave quando o anúncio responde a uma busca do potencial cliente. O conteúdo precisa ser informativo e sóbrio. A OAB estuda atualizar esse provimento, então confiro a regra em vigor antes de começar.',
      },
      {
        question: 'Vale mais anunciar o escritório ou uma área específica?',
        answer:
          'Uma área específica, na maioria dos casos. Quem busca “advogado para inventário” quer uma página sobre inventário. Por isso separo campanha e página por área, começando pelas que você mais quer atender.',
      },
      {
        question: 'Preciso ter site para anunciar?',
        answer:
          'Precisa de uma página que explique a área de atuação, mostre quem são os advogados com o número da OAB e facilite o contato. Se o escritório ainda não tem, posso criar.',
      },
      {
        question: 'Quanto um escritório precisa investir em anúncios?',
        answer:
          'Recomendo a partir de R$ 1.500 a R$ 3.000 por mês em anúncios, pagos direto ao Google. O preço do clique muda bastante conforme a área e a cidade, e eu mostro a estimativa antes de você decidir.',
      },
      {
        question: 'Você garante novos clientes?',
        answer:
          'Não. Garanto campanha bem feita, revisão toda semana e contatos medidos. Fechar o contrato depende do caso, da concorrência e do seu atendimento.',
      },
    ],
  },
  {
    slug: 'google-ads-para-contabilidade',
    kind: 'ads',
    updated: '2026-12-28',
    title: 'Google Ads para contabilidade | Daniel Bezerra',
    description:
      'Gestão de Google Ads para escritórios de contabilidade. Apareça para quem vai abrir empresa ou trocar de contador. Fale com Daniel Bezerra.',
    h1: ['Google Ads para', 'contabilidade'],
    sub: 'Seu escritório aparece para quem vai abrir empresa, sair do MEI ou trocar de contador.',
    message: 'Olá, Daniel! Tenho um escritório de contabilidade e quero saber mais sobre Google Ads.',
    serviceType: 'Gestão de Google Ads para escritórios de contabilidade',
    search: {
      query: 'contador para abrir empresa',
      name: 'Sua contabilidade',
      headline: 'Abertura de empresa com contador',
      text: 'Do CNPJ ao primeiro imposto. Veja os documentos necessários e fale com um contador.',
    },
    contrast: {
      title: 'Cliente mensal é diferente de dúvida rápida',
      good: {
        title: 'Buscas em que você aparece',
        items: [
          '“contador para abrir empresa”',
          '“trocar de contador”',
          '“contabilidade para médicos”',
          '“migrar de MEI para ME”',
        ],
      },
      bad: {
        title: 'Buscas que eu bloqueio',
        items: [
          'Emitir guia do MEI e segunda via',
          'Vagas, salário e curso de contabilidade',
          'Calculadora de rescisão e de férias',
          'Tabela do Simples para consulta',
        ],
      },
    },
    context: {
      title: 'Três campanhas que fazem sentido para um escritório',
      intro:
        'Quem abre empresa e quem troca de contador têm pressa e perguntas diferentes. Separar os dois mostra de onde vem o contrato mensal.',
      points: [
        {
          title: 'Abertura de empresa',
          text: 'Traz quem está começando. O anúncio fala de prazo, documentos e tipo de empresa.',
        },
        {
          title: 'Troca de contador',
          text: 'Traz empresa que já fatura. A página explica como a mudança é feita e o que muda no mês.',
        },
        {
          title: 'Nicho que você domina',
          text: 'Médicos, lojas virtuais, restaurantes. A busca é menor, mas chega mais decidida.',
        },
      ],
    },
    about:
      'Trabalhei com marketing na Conta Azul, de 2021 a 2023, e na Intuit / ZeroPaper, de 2014 a 2016. As duas fazem sistemas de gestão para pequenas empresas, o mesmo público do seu escritório.',
    faqTitle: 'Dúvidas de contadores',
    faqs: [
      {
        question: 'Escritório de contabilidade pode anunciar no Google?',
        answer:
          'Pode, com anúncio informativo e sóbrio, de acordo com o código de ética do contador. Antes de começar, confiro a norma em vigor no Conselho Federal de Contabilidade, e você aprova cada texto antes de ele ir ao ar.',
      },
      {
        question: 'Como evitar contatos que só querem tirar uma dúvida?',
        answer:
          'Bloqueio buscas de consulta, como guia do MEI e calculadoras, e uso a página para deixar claro o que o escritório atende. Toda semana reviso as buscas que apareceram e corto as que não trazem cliente.',
      },
      {
        question: 'Dá para anunciar só para a minha cidade?',
        answer:
          'Dá. Se o escritório atende online, também dá para anunciar em outras cidades. Costumo começar pela região em que você já tem clientes e ampliar depois de medir o custo por contato.',
      },
      {
        question: 'Existe época melhor para anunciar?',
        answer:
          'As buscas por imposto de renda crescem no período de entrega da declaração. Já abertura de empresa e troca de contador são procuradas o ano todo, e são elas que trazem contrato mensal.',
      },
      {
        question: 'Quanto um escritório precisa investir em anúncios?',
        answer:
          'Recomendo a partir de R$ 1.500 a R$ 3.000 por mês em anúncios, pagos direto ao Google. Para saber quanto cabe pagar por contato, faço a conta com o valor da sua mensalidade e o tempo médio que um cliente fica.',
      },
    ],
  },
  {
    slug: 'google-ads-para-clinicas',
    kind: 'ads',
    updated: '2026-12-28',
    title: 'Google Ads para clínicas | Daniel Bezerra',
    description:
      'Gestão de Google Ads para clínicas médicas e centros de saúde. Pacientes que já procuram a especialidade, com agendamento medido. Fale com Daniel Bezerra.',
    h1: ['Google Ads para', 'clínicas'],
    sub: 'Sua clínica aparece quando o paciente procura a especialidade, e você sabe qual anúncio trouxe o agendamento.',
    message: 'Olá, Daniel! Tenho uma clínica e quero saber mais sobre Google Ads.',
    serviceType: 'Gestão de Google Ads para clínicas',
    search: {
      query: 'dermatologista perto de mim',
      name: 'Sua clínica',
      headline: 'Dermatologista com hora marcada',
      text: 'Consultas com especialista. Veja os horários, a localização e agende pelo WhatsApp.',
    },
    contrast: {
      title: 'O paciente certo procura pela especialidade',
      good: {
        title: 'Buscas em que você aparece',
        items: [
          '“dermatologista perto de mim”',
          '“clínica de ortopedia” na sua cidade',
          '“ultrassom particular”',
          '“agendar consulta com cardiologista”',
        ],
      },
      bad: {
        title: 'Buscas que eu bloqueio',
        items: [
          'Posto de saúde e atendimento pelo SUS',
          'Sintomas, remédios e bulas',
          'Vagas, plantão e residência médica',
          'Convênios que a clínica não atende',
        ],
      },
    },
    context: {
      title: 'Saúde tem regra própria para anunciar',
      intro:
        'Clínica responde ao Conselho Federal de Medicina e também às políticas do Google. Cuido dos dois lados antes de a campanha ir ao ar.',
      points: [
        {
          title: 'Regras do CFM',
          text: 'A Resolução 2.336/2023 permite divulgar preço de consulta e equipamentos. Promessa de resultado continua proibida.',
        },
        {
          title: 'Regras do Google',
          text: 'Anúncio de saúde não pode perseguir quem visitou o site. A campanha se apoia na busca e na região.',
        },
        {
          title: 'Agenda por especialidade',
          text: 'Cada especialidade tem a sua campanha. Agenda cheia, eu reduzo; agenda vazia, eu reforço.',
        },
      ],
    },
    work: { title: 'Site que fiz para uma clínica', names: ['Clínica Sim'] },
    about:
      'Trabalho com tráfego pago, sites e dados desde 2010. Quem planeja a campanha, configura a medição e explica os números sou eu. Você fala direto comigo, sem intermediários.',
    faqTitle: 'Dúvidas de clínicas',
    faqs: [
      {
        question: 'Clínica médica pode anunciar no Google?',
        answer:
          'Pode, seguindo a Resolução CFM 2.336/2023 e as políticas de saúde do Google. Os anúncios informam a especialidade, a estrutura e o contato, sem prometer resultado de tratamento.',
      },
      {
        question: 'Como sei quais anúncios trouxeram pacientes?',
        answer:
          'Configuro a medição dos cliques no WhatsApp, das ligações e dos formulários. Assim você vê o custo por contato de cada especialidade. Se a recepção anotar quem agendou, dá para chegar ao custo por paciente.',
      },
      {
        question: 'Dá para anunciar só para pacientes particulares?',
        answer:
          'Dá para direcionar. Uso buscas com intenção de atendimento particular, bloqueio os convênios que a clínica não aceita e deixo isso claro no anúncio e na página.',
      },
      {
        question: 'Google Ads ou Instagram para clínica?',
        answer:
          'O Google alcança quem já está procurando a especialidade. O Instagram ajuda a clínica a ficar conhecida na região. Para encher a agenda, costumo começar pelo Google.',
      },
      {
        question: 'Quanto uma clínica precisa investir em anúncios?',
        answer:
          'Recomendo a partir de R$ 1.500 a R$ 3.000 por mês em anúncios, pagos direto ao Google. Com várias especialidades, é melhor começar por uma ou duas do que dividir a verba entre todas.',
      },
    ],
  },
  {
    slug: 'google-ads-para-dentistas',
    kind: 'ads',
    updated: '2026-12-28',
    title: 'Google Ads para dentistas | Daniel Bezerra',
    description:
      'Gestão de Google Ads para dentistas e clínicas odontológicas. Mais avaliações de implante, ortodontia e urgência. Fale com Daniel Bezerra.',
    h1: ['Google Ads para', 'dentistas'],
    sub: 'Seu consultório aparece para quem já procura implante, aparelho ou um dentista de urgência na sua região.',
    message: 'Olá, Daniel! Sou dentista e quero saber mais sobre Google Ads para o meu consultório.',
    serviceType: 'Gestão de Google Ads para dentistas',
    search: {
      query: 'implante dentário perto de mim',
      name: 'Seu consultório',
      headline: 'Implante dentário com avaliação',
      text: 'Entenda as etapas do tratamento e agende a sua avaliação pelo WhatsApp.',
    },
    contrast: {
      title: 'Verba no tratamento que você quer atender',
      good: {
        title: 'Buscas em que você aparece',
        items: [
          '“implante dentário” na sua cidade',
          '“dentista 24 horas”',
          '“aparelho invisível”',
          '“lente de contato dental”',
        ],
      },
      bad: {
        title: 'Buscas que eu bloqueio',
        items: [
          'Dentista gratuito, faculdade e SUS',
          'Curso, vaga e salário de dentista',
          'Remédio caseiro para dor de dente',
          'Planos odontológicos que você não atende',
        ],
      },
    },
    context: {
      title: 'Cada tratamento pede uma campanha',
      intro:
        'Quem está com dor decide na hora. Quem pesquisa implante compara por semanas. Misturar os dois na mesma campanha esconde o que dá retorno.',
      points: [
        {
          title: 'Urgência',
          text: 'Anúncio só no horário em que alguém atende, com ligação e WhatsApp em primeiro lugar.',
        },
        {
          title: 'Implante e estética',
          text: 'Página com as etapas do tratamento e quem é o dentista. A decisão demora, então a confiança pesa mais.',
        },
        {
          title: 'Regras do CFO',
          text: 'Nome, CRO e nada de promessa de resultado. As normas sobre preço mudaram há pouco: confiro a que está em vigor.',
        },
      ],
    },
    work: { title: 'Site que fiz para uma dentista', names: ['Dra. Ane Elise'] },
    about:
      'Trabalho com tráfego pago, sites e dados desde 2010. Quem planeja a campanha, configura a medição e explica os números sou eu. Você fala direto comigo, sem intermediários.',
    faqTitle: 'Dúvidas de dentistas',
    faqs: [
      {
        question: 'Dentista pode anunciar no Google?',
        answer:
          'Pode. O anúncio precisa identificar o profissional ou a clínica com o CRO e não pode prometer resultado. Você aprova cada texto antes de ele ir ao ar.',
      },
      {
        question: 'Posso mostrar preço e fotos de antes e depois?',
        answer:
          'As normas do Conselho Federal de Odontologia sobre esses dois pontos passaram por mudanças recentes. Antes de usar, confiro a regra em vigor e recomendo que você confirme com o CRO do seu estado.',
      },
      {
        question: 'Por qual tratamento é melhor começar?',
        answer:
          'Pelo que tem agenda livre, boa margem e procura na sua cidade. Na primeira conversa vejo o volume de buscas de cada tratamento e montamos a ordem.',
      },
      {
        question: 'Os contatos chegam, mas poucos marcam avaliação. O que fazer?',
        answer:
          'Olho três pontos: as buscas que trouxeram esses contatos, o que a página promete e quanto tempo o consultório demora para responder. Muitas vezes o ajuste está no atendimento, e eu mostro isso nos números.',
      },
      {
        question: 'Quanto um consultório precisa investir em anúncios?',
        answer:
          'Recomendo a partir de R$ 1.500 a R$ 3.000 por mês em anúncios, pagos direto ao Google. Começar por um tratamento só faz essa verba render mais.',
      },
    ],
  },
  {
    slug: 'criacao-de-sites-em-vitoria-da-conquista',
    kind: 'site',
    updated: '2026-12-28',
    title: 'Criação de sites em Vitória da Conquista | Daniel Bezerra',
    description:
      'Criação de sites para empresas de Vitória da Conquista e região: rápidos, prontos para o Google e com contato pelo WhatsApp. Peça seu orçamento.',
    h1: ['Criação de sites em', 'Vitória da Conquista'],
    sub: 'Um site rápido, no seu domínio, para ser encontrado por quem procura o seu serviço em Conquista e na região.',
    message: 'Olá, Daniel! Tenho uma empresa em Vitória da Conquista e quero um orçamento de site.',
    serviceType: 'Criação de sites',
    city: 'Vitória da Conquista',
    contrast: {
      title: 'Site que traz contato, não só presença',
      good: {
        title: 'O que o seu site vai ter',
        items: [
          'Uma página para cada serviço importante',
          'Botão do WhatsApp sempre à vista',
          'Endereço, bairro e cidades que você atende',
          'Carregamento rápido no celular',
        ],
      },
      bad: {
        title: 'O que faz o cliente desistir',
        items: [
          'Só ter Instagram, sem página no Google',
          'Site que demora ou quebra no celular',
          'Texto genérico, que serve para qualquer cidade',
          'Domínio no nome de outra pessoa',
        ],
      },
    },
    context: {
      title: 'Conquista atende muito além de Conquista',
      intro:
        'A cidade tem cerca de 399 mil habitantes, segundo o IBGE, e recebe gente do sudoeste baiano e do norte de Minas. O seu site precisa falar com quem vem de fora também.',
      points: [
        {
          title: 'Saúde',
          text: 'Pacientes de cidades vizinhas pesquisam antes de viajar. Especialidade, endereço e agendamento precisam estar claros.',
        },
        {
          title: 'Educação',
          text: 'Com universidades na cidade, chegam estudantes todo ano procurando moradia, cursos e serviços.',
        },
        {
          title: 'Comércio e serviços',
          text: 'É o setor mais forte e o mais disputado. Aparecer na busca pelo serviço pesa mais do que ter o nome conhecido.',
        },
      ],
    },
    work: {
      title: 'Alguns sites que já fiz',
      names: ['Hazak Fit', 'Clínica Sim', 'Dra. Ane Elise'],
    },
    about:
      'Trabalho com páginas de conversão, tráfego pago e dados desde 2010. O atendimento é online, direto comigo, do primeiro rascunho ao site no ar.',
    faqTitle: 'Dúvidas sobre o seu site',
    faqs: [
      {
        question: 'Você atende empresas de Vitória da Conquista?',
        answer:
          'Sim. O atendimento é online, por WhatsApp e chamada de vídeo. Conversamos sobre o seu negócio, os serviços que mais vendem e as cidades que você atende.',
      },
      {
        question: 'Quanto custa um site?',
        answer:
          'Depende do número de páginas e do que ele precisa fazer. Me conte pelo WhatsApp o que você vende e eu envio um orçamento com o que está incluído, sem compromisso.',
      },
      {
        question: 'O site fica no meu nome?',
        answer:
          'Fica. Domínio, hospedagem e site ficam no seu nome ou no da sua empresa. Se um dia você quiser mudar de fornecedor, leva tudo.',
      },
      {
        question: 'O site já aparece no Google quando fica pronto?',
        answer:
          'Ele já sai preparado para a busca: títulos, endereço, velocidade e cadastro no Google Search Console. A posição vem com o tempo e depende da concorrência. Para aparecer logo, dá para anunciar no Google Ads.',
      },
      {
        question: 'Já tenho um site antigo. Dá para aproveitar?',
        answer:
          'Dá. Vejo o que já aparece no Google, mantenho os endereços que recebem visitas e refaço o que está atrapalhando o contato.',
      },
    ],
  },
  {
    slug: 'criacao-de-sites-em-brasilia',
    kind: 'site',
    updated: '2026-12-28',
    title: 'Criação de sites em Brasília | Daniel Bezerra',
    description:
      'Criação de sites para empresas de Brasília e do Distrito Federal, com páginas pensadas para a busca de cada região. Peça seu orçamento pelo WhatsApp.',
    h1: ['Criação de sites em', 'Brasília'],
    sub: 'Um site que mostra o que você faz e em quais regiões do DF atende, para o cliente escolher você entre tantas opções.',
    message: 'Olá, Daniel! Tenho uma empresa em Brasília e quero um orçamento de site.',
    serviceType: 'Criação de sites',
    city: 'Brasília',
    contrast: {
      title: 'Em Brasília, o cliente compara antes de chamar',
      good: {
        title: 'O que ajuda na escolha',
        items: [
          'Regiões atendidas logo no começo da página',
          'Quem atende, com nome, foto e formação',
          'Trabalhos feitos e como o serviço funciona',
          'Endereço com referência e onde estacionar',
        ],
      },
      bad: {
        title: 'O que faz ele voltar para a busca',
        items: [
          '“Atendemos todo o DF”, sem dizer onde',
          'Endereço só com sigla de setor e bloco',
          'Fotos de banco de imagem no lugar da equipe',
          'Formulário longo para pedir um preço',
        ],
      },
    },
    context: {
      title: 'Uma capital com 35 regiões',
      intro:
        'O Distrito Federal tem cerca de 3 milhões de habitantes, segundo o IBGE, divididos em 35 regiões administrativas. Quem mora em Águas Claras nem sempre procura um serviço na Asa Norte.',
      points: [
        {
          title: 'Busca por região',
          text: 'Ceilândia, Samambaia e Taguatinga estão entre as mais populosas. Se você atende bem uma região, ela merece espaço próprio no site.',
        },
        {
          title: 'Muita empresa de serviço',
          text: 'Serviços são cerca de 95% da economia do DF. Com tanta oferta parecida, explicar como você trabalha faz diferença.',
        },
        {
          title: 'Clientes do Entorno',
          text: 'Valparaíso, Águas Lindas e Luziânia ficam em Goiás, mas têm ligação forte com a capital. O site deixa claro se você atende lá.',
        },
      ],
    },
    work: {
      title: 'Outros sites que já fiz',
      names: ['Inova Print', 'Casa e Bebê', 'Personal Juninho'],
    },
    about:
      'Minha empresa tem sede na Asa Sul e trabalho com sites, tráfego pago e dados desde 2010. O atendimento é online, direto comigo, do primeiro rascunho ao site no ar.',
    faqTitle: 'Dúvidas de empresas de Brasília',
    faqs: [
      {
        question: 'O atendimento é presencial em Brasília?',
        answer:
          'O atendimento é online, por WhatsApp e chamada de vídeo. A empresa tem sede na Asa Sul e o WhatsApp tem DDD 61.',
      },
      {
        question: 'Preciso de uma página para cada região do DF?',
        answer:
          'Só para as regiões em que você tem algo próprio a dizer: um endereço, uma equipe ou trabalhos feitos ali. Páginas iguais, só com o nome da região trocado, podem prejudicar o site no Google.',
      },
      {
        question: 'Quanto custa um site em Brasília?',
        answer:
          'O valor depende do número de páginas, dos textos e das funções, como agendamento ou catálogo. Conte pelo WhatsApp o que a sua empresa faz e eu envio o orçamento por escrito.',
      },
      {
        question: 'Meu concorrente aparece primeiro no Google. Um site novo resolve?',
        answer:
          'Sozinho, nem sempre. O site é a base, mas também contam o Perfil da Empresa no Google, as avaliações e o tempo no ar. Antes do orçamento, olho quem aparece na sua busca e digo o que falta.',
      },
      {
        question: 'Dá para começar com uma página só?',
        answer:
          'Dá. Uma página bem feita já serve para anunciar e receber contatos. Depois acrescento páginas de serviços e de regiões, sem refazer o que está pronto.',
      },
    ],
  },
  {
    slug: 'trafego-pago-em-brasilia',
    kind: 'trafego',
    updated: '2026-12-28',
    title: 'Tráfego pago em Brasília | Daniel Bezerra',
    description:
      'Gestão de tráfego pago em Brasília: Google Ads, Instagram e Facebook com a verba no canal certo para o seu negócio. A partir de R$ 400 por mês.',
    h1: ['Tráfego pago em', 'Brasília'],
    sub: 'Anúncios no Google, no Instagram e no Facebook para empresas do DF, com a verba no canal em que o seu cliente está.',
    message: 'Olá, Daniel! Tenho uma empresa em Brasília e quero saber mais sobre tráfego pago.',
    serviceType: 'Gestão de tráfego pago',
    city: 'Brasília',
    channels: [
      {
        icon: 'search',
        where: 'No Google',
        title: 'Quem já está procurando',
        text: '“conserto de ar-condicionado em Taguatinga”',
      },
      {
        icon: 'megaphone',
        where: 'No Instagram e no Facebook',
        title: 'Quem mora perto e ainda não conhece você',
        text: 'Anúncio para quem está a poucos quilômetros da sua loja',
      },
    ],
    contrast: {
      title: 'Para onde vai a verba dos seus anúncios',
      good: {
        title: 'Verba que traz contato',
        items: [
          'Um canal bem feito antes de abrir o segundo',
          'Anúncio só nas regiões que você atende',
          'Contatos medidos no WhatsApp e no telefone',
          'Página que continua o assunto do anúncio',
        ],
      },
      bad: {
        title: 'Verba que some',
        items: [
          'Botão “Impulsionar” sem objetivo definido',
          'O DF inteiro, quando você atende só uma região',
          'Campanha avaliada por curtidas',
          'Pouco dinheiro dividido entre muitos canais',
        ],
      },
    },
    context: {
      title: 'Por onde começar depende do que você vende',
      intro:
        'Não existe canal melhor para todo mundo. Na primeira conversa, eu vejo como o seu cliente decide e indico onde colocar a verba primeiro.',
      points: [
        {
          title: 'Serviço que a pessoa procura',
          text: 'Conserto, clínica, advogado, contador. A necessidade já existe, então o Google costuma vir primeiro.',
        },
        {
          title: 'Negócio de bairro',
          text: 'Academia, restaurante, loja. Instagram e Facebook mostram o lugar para quem mora ou trabalha por perto.',
        },
        {
          title: 'Venda para outras empresas',
          text: 'A decisão demora e passa por mais gente. Buscas específicas trazem o contato e os anúncios seguintes mantêm a lembrança.',
        },
      ],
    },
    about:
      'Trabalho com tráfego pago desde 2010 e minha empresa tem sede na Asa Sul. O atendimento é online e direto comigo: quem monta a campanha é quem explica os números.',
    faqTitle: 'Dúvidas sobre tráfego pago',
    faqs: [
      {
        question: 'Quanto custa a gestão de tráfego pago em Brasília?',
        answer:
          'A partir de R$ 400 por mês nos 6 primeiros meses e de R$ 800 por mês depois, com Google Ads e Meta Ads juntos. A verba dos anúncios é separada e paga direto às plataformas.',
      },
      {
        question: 'Preciso anunciar no Google e no Instagram ao mesmo tempo?',
        answer:
          'Não. Com verba menor, prefiro começar por um canal e fazer bem feito. O segundo entra quando o primeiro já mostra quanto custa cada contato.',
      },
      {
        question: 'Eu já impulsiono publicações. Qual é a diferença?',
        answer:
          'Impulsionar costuma entregar alcance e curtidas. Na gestão, a campanha é montada para gerar contato, com público, região e medição definidos, e muda conforme o resultado.',
      },
      {
        question: 'Em quanto tempo chegam os primeiros contatos?',
        answer:
          'Os anúncios podem aparecer logo depois de aprovados. Já as primeiras semanas servem para descobrir quais buscas, públicos e anúncios trazem contato a um custo que vale a pena.',
      },
      {
        question: 'As contas de anúncio ficam no meu nome?',
        answer:
          'Ficam. Google Ads, Meta Ads e GA4 são criados no nome da sua empresa. Se a parceria acabar, o histórico continua com você.',
      },
    ],
  },
  {
    slug: 'google-ads-em-brasilia',
    kind: 'ads',
    updated: '2026-12-28',
    title: 'Google Ads em Brasília | Daniel Bezerra',
    description:
      'Gestão de Google Ads em Brasília com especialista certificado: anúncios na região que você atende e bloqueio de buscas que não trazem cliente.',
    h1: ['Google Ads em', 'Brasília'],
    sub: 'Sua empresa aparece quando alguém do DF procura o que você faz, só nas regiões em que você atende.',
    message: 'Olá, Daniel! Tenho uma empresa em Brasília e quero saber mais sobre Google Ads.',
    serviceType: 'Gestão de Google Ads',
    city: 'Brasília',
    search: {
      query: 'dedetizadora em águas claras',
      name: 'Sua empresa',
      headline: 'Dedetizadora em Águas Claras',
      text: 'Atendimento em casas, prédios e empresas. Veja como funciona e peça seu orçamento.',
    },
    contrast: {
      title: 'A palavra “Brasília” traz muita busca errada',
      good: {
        title: 'Buscas em que você aparece',
        items: [
          'O seu serviço + “Brasília” ou “DF”',
          'O seu serviço + “Asa Sul”, “Guará” ou “Sudoeste”',
          'O seu serviço + “perto de mim”, dentro da sua área',
          '“orçamento” e “preço” do que você vende',
        ],
      },
      bad: {
        title: 'Buscas que eu bloqueio',
        items: [
          'Brasília, o carro da Volkswagen',
          'Brasília de Minas, a cidade mineira',
          'Concursos, vagas e estágio no DF',
          'Passeios e pontos turísticos',
        ],
      },
    },
    context: {
      title: 'Como eu ajusto a campanha para o DF',
      intro:
        'Uma campanha aberta para “Brasília” gasta com gente longe demais para virar cliente. Três ajustes resolvem boa parte disso.',
      points: [
        {
          title: 'Distância real',
          text: 'O anúncio aparece num raio em volta do seu endereço ou só nas áreas em que a sua equipe chega.',
        },
        {
          title: 'Quem está aqui',
          text: 'Por padrão, o Google também mostra o anúncio a quem só tem interesse na cidade. Eu restrinjo a quem está ou costuma estar nela.',
        },
        {
          title: 'Horário de atendimento',
          text: 'Se ninguém responde à noite, a verba fica para o horário em que alguém atende.',
        },
      ],
    },
    about:
      'Tenho certificações oficiais do Google Ads e trabalho com anúncios desde 2010. Minha empresa tem sede na Asa Sul, e o atendimento é online, direto comigo.',
    faqTitle: 'Dúvidas sobre Google Ads',
    faqs: [
      {
        question: 'Dá para anunciar só em algumas regiões do DF?',
        answer:
          'Dá. Posso definir um raio em volta do seu endereço e excluir áreas que você não atende. A localização do Google não é perfeita, então acompanho de onde vêm os contatos e corrijo.',
      },
      {
        question: 'Quanto preciso investir em Google Ads em Brasília?',
        answer:
          'Recomendo a partir de R$ 1.500 a R$ 3.000 por mês em anúncios, pagos direto ao Google. O preço do clique varia conforme o serviço, e eu mostro a estimativa para o seu antes de começar.',
      },
      {
        question: 'Já tenho uma conta no Google Ads. Você aproveita?',
        answer:
          'Aproveito. Reviso as buscas que consumiram verba, as regiões e a medição dos contatos. Depois digo o que mantenho, o que pauso e o que refaço.',
      },
      {
        question: 'Para onde vai quem clica no anúncio?',
        answer:
          'Para uma página sobre o serviço que a pessoa procurou, com o contato à vista. Se o seu site ainda não tem essa página, posso criar.',
      },
      {
        question: 'Você garante o primeiro lugar no Google?',
        answer:
          'Não. A posição do anúncio muda a cada busca, conforme o lance, a qualidade e a concorrência. E o primeiro lugar nem sempre traz o contato mais barato, que é o que eu acompanho.',
      },
    ],
  },
  {
    slug: 'seo-em-brasilia',
    kind: 'seo',
    updated: '2026-12-28',
    title: 'SEO em Brasília | Daniel Bezerra',
    description:
      'SEO em Brasília para sua empresa aparecer no Google sem pagar por clique: ajustes técnicos, páginas de serviço, mapa e IA. Peça o diagnóstico.',
    h1: ['SEO em', 'Brasília'],
    sub: 'Seu site organizado para aparecer no Google, no mapa e nas respostas de IA, sem pagar por cada clique.',
    message: 'Olá, Daniel! Tenho uma empresa em Brasília e quero saber mais sobre SEO.',
    serviceType: 'SEO',
    city: 'Brasília',
    search: {
      organic: true,
      query: 'reforma de apartamento asa norte',
      name: 'Sua empresa',
      headline: 'Reforma de apartamento na Asa Norte',
      text: 'Etapas da obra, regras do condomínio e fotos de reformas entregues.',
    },
    contrast: {
      title: 'SEO é trabalho no site, não truque',
      good: {
        title: 'O que eu faço',
        items: [
          'Corrijo o que impede o Google de ler o site',
          'Crio uma página boa para cada serviço',
          'Respondo às dúvidas que o cliente pesquisa',
          'Acompanho as buscas no Search Console',
        ],
      },
      bad: {
        title: 'O que eu não faço',
        items: [
          'Prometer a primeira posição',
          'Comprar links de outros sites',
          'Repetir “em Brasília” em toda frase',
          'Copiar a mesma página para cada região',
        ],
      },
    },
    context: {
      title: 'Três lugares para ser encontrado',
      intro:
        'Quem procura uma empresa no DF pode ver um site, um mapa ou uma resposta pronta de IA. Cada um pede um cuidado diferente.',
      points: [
        {
          title: 'Resultados do Google',
          text: 'Dependem de um site rápido, fácil de ler e com páginas que respondem ao que foi procurado.',
        },
        {
          title: 'Mapa',
          text: 'Depende do Perfil da Empresa, das avaliações e da distância. Endereço com setor, quadra e bloco precisa estar igual em todo lugar.',
        },
        {
          title: 'Respostas de IA',
          text: 'ChatGPT e Google citam páginas claras, com autor, dados e fontes. O mesmo trabalho ajuda nos dois.',
        },
      ],
    },
    work: { title: 'Site que fiz para uma gráfica de Brasília', names: ['Inova Print'] },
    about:
      'Trabalho com sites, anúncios e dados desde 2010, e minha empresa tem sede na Asa Sul. Eu mesmo analiso, ajusto e explico o que mudou, com atendimento online.',
    faqTitle: 'Dúvidas sobre SEO',
    faqs: [
      {
        question: 'Em quanto tempo o SEO dá resultado?',
        answer:
          'Costuma levar meses, e o prazo depende da concorrência e do estado atual do site. Correções técnicas aparecem antes; páginas novas demoram mais para ganhar posição.',
      },
      {
        question: 'SEO ou Google Ads: por onde começar?',
        answer:
          'Se você precisa de contatos agora, comece pelos anúncios. O SEO constrói uma presença que não depende de pagar por clique. Dá para fazer os dois, e as buscas dos anúncios mostram quais páginas valem a pena criar.',
      },
      {
        question: 'Quanto custa o SEO?',
        answer:
          'Depende do tamanho do site e do que precisa ser corrigido. Eu olho o site primeiro e envio um orçamento com as prioridades em ordem.',
      },
      {
        question: 'Você garante a primeira página do Google?',
        answer:
          'Não, e ninguém pode garantir. O próprio Google alerta contra quem promete isso. Garanto o trabalho combinado e os números abertos no Search Console.',
      },
      {
        question: 'Atendo em casa ou online, sem loja. Posso aparecer no mapa?',
        answer:
          'Se você vai até o cliente, pode cadastrar a área atendida e esconder o endereço. Negócio só online não entra no mapa, mas pode aparecer nos resultados comuns.',
      },
    ],
  },
];

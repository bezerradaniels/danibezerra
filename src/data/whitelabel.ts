import type { FaqItem } from './home';

export const WL_PATH = '/trafego-pago-white-label/';

export const WL_SPLIT = {
  agency: [
    'Vende o serviço e define o preço para o cliente',
    'Cuida do relacionamento e da estratégia da marca',
    'Envia os materiais e aprova os anúncios',
  ],
  me: [
    'Configuro a medição dos contatos e das vendas',
    'Planejo e coloco no ar as campanhas no Google e na Meta',
    'Confiro as contas todos os dias e ajusto toda semana',
    'Preparo os relatórios com a marca da sua agência',
  ],
};

export const WL_STEPS = [
  {
    title: 'Conversa',
    description: 'Você me conta como a agência trabalha e quais clientes precisam de tráfego pago.',
  },
  {
    title: 'Proposta',
    description: 'Envio o valor por conta, de acordo com o volume e o que cada cliente precisa.',
  },
  {
    title: 'Sigilo',
    description: 'Assino o termo antes de receber qualquer dado ou acesso dos seus clientes.',
  },
  {
    title: 'Primeira conta',
    description: 'Recebo os acessos, reviso a medição e coloco as campanhas no ar.',
  },
];

export const WL_FAQS: FaqItem[] = [
  {
    question: 'O que é tráfego pago white label?',
    answer:
      'É quando a sua agência vende a gestão de anúncios com a própria marca e um especialista parceiro executa o trabalho. O cliente contrata, paga e recebe tudo da sua agência.',
  },
  {
    question: 'Meu cliente vai saber que existe um parceiro?',
    answer:
      'Você decide. Posso falar só com a sua equipe ou participar das conversas com o cliente como parte dela. Nos dois casos, assino um termo de sigilo.',
  },
  {
    question: 'E se você abordar meus clientes?',
    answer:
      'Não abordo, e isso fica por escrito: o termo de sigilo inclui o compromisso de não oferecer meus serviços aos clientes da sua agência.',
  },
  {
    question: 'Quanto custa a parceria?',
    answer:
      'O valor é por conta atendida e depende do volume e do que cada cliente precisa. Quanto cobrar do cliente é decisão da sua agência. A verba dos anúncios é separada e paga direto ao Google e à Meta.',
  },
  {
    question: 'Os relatórios saem com o logo da minha agência?',
    answer:
      'Sim. Relatórios e dashboard levam o nome, o logo e as cores da sua agência, sem nenhuma menção a mim.',
  },
  {
    question: 'De quem são as contas de anúncio?',
    answer:
      'Do cliente, como em todo o meu trabalho. As contas e o histórico continuam com ele, e eu trabalho com acesso pela conta de administrador da sua agência.',
  },
  {
    question: 'Você garante resultado para o meu cliente?',
    answer:
      'Não, e recomendo que sua agência também não prometa. Resultado depende de oferta, concorrência e atendimento. Eu garanto método, ajustes toda semana e números honestos.',
  },
];

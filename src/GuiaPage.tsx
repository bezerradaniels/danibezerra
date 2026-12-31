import { GuiaForm } from './components/GuiaForm';
import { CERTIFICATIONS, SITE } from './data/home';

const IMG = '/assets/guia-2027';

const DESTAQUES = [
  {
    img: 'impostos',
    alt: 'Página do guia sobre os impostos nos anúncios',
    title: 'O que os impostos levam da sua verba',
    text: 'Quanto de R$ 1.000 vira anúncio no Google e na Meta, e o que muda para quem está no Simples ou é MEI.',
  },
  {
    img: 'benchmarks',
    alt: 'Página do guia com a tabela de custos por nicho',
    title: 'Quanto custa um lead no seu nicho',
    text: 'CPC, custo por lead e taxa de fechamento para clínicas, advocacia, serviços B2B e SaaS.',
  },
  {
    img: 'checklist',
    alt: 'Página do guia com o checklist para contratar gestão de tráfego',
    title: 'O que conferir antes de contratar',
    text: 'Um checklist de cinco itens para imprimir e levar à conversa com o gestor ou a agência.',
  },
];

const CAPITULOS = [
  'O jogo mudou: mercado, leilão e impostos',
  'Quanto custa anunciar em 2027',
  'Onde anunciar: Google, Meta e TikTok',
  'Como medir sem se enganar',
  'Site lento e o preço do seu lead',
  'Trackeamento e conversões offline',
  'Guia prático de criativos',
  'O que evitar e o lugar certo da IA',
  'Como contratar gestão de tráfego',
];

const Pagina = ({ img, alt = '', lazy = true }: { img: string; alt?: string; lazy?: boolean }) => (
  <img src={`${IMG}/${img}.webp`} alt={alt} width={760} height={1075} loading={lazy ? 'lazy' : undefined} decoding="async" />
);

export function GuiaPage() {
  return (
    <div className="guia">
      <header className="guia-header">
        <a href="/" className="brand" aria-label="Daniel Bezerra - início">
          <span className="brand-word">Dani Bezerra</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>
      </header>

      <main>
        <section className="contact guia-hero" aria-labelledby="guia-titulo">
          <div className="guia-in guia-hero-grid">
            <div className="guia-pitch">
              <h1 id="guia-titulo">
                Quanto vai custar <span>gerar leads em 2027</span>
              </h1>
              <p>
                O guia Tráfego Pago 2027 reúne em 18 páginas a verba mínima, o custo por lead e os
                novos impostos do Google e da Meta. Para empresas de serviços e SaaS.
              </p>
            </div>
            <div className="guia-form" id="receber">
              <GuiaForm />
            </div>
            <div className="guia-palco">
              <Pagina img="impostos" lazy={false} />
              <Pagina img="benchmarks" lazy={false} />
              <Pagina img="capa" alt="Capa do guia Tráfego Pago 2027" lazy={false} />
            </div>
          </div>
        </section>

        <section className="guia-dentro" aria-labelledby="guia-dentro">
          <div className="guia-in">
            <h2 id="guia-dentro">
              Números para decidir, <span>não para decorar</span>
            </h2>
            <ul className="guia-destaques">
              {DESTAQUES.map(({ img, alt, title, text }) => (
                <li key={img}>
                  <div className="guia-folha">
                    <Pagina img={img} alt={alt} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="guia-capitulos" aria-labelledby="guia-capitulos">
          <div className="guia-in">
            <h2 id="guia-capitulos">
              Nove capítulos curtos, <span>do leilão ao contrato</span>
            </h2>
            <ol>
              {CAPITULOS.map((titulo) => (
                <li key={titulo}>{titulo}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="guia-autor" aria-labelledby="guia-autor">
          <div className="guia-in guia-autor-grid">
            <img
              src="/assets/daniel-bezerra-sorrindo.webp"
              alt="Daniel Bezerra"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h2 id="guia-autor">
                Quem escreveu: <span>Daniel Bezerra</span>
              </h2>
              <p>
                Há 16 anos trabalho com tráfego pago, páginas de conversão e dados. O guia junta
                referências de mercado com o que uso no dia a dia para gerar leads para empresas de
                serviços e SaaS.
              </p>
              <ul className="guia-certs" aria-label="Certificações oficiais do Google Ads">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.url}>
                    <img src={cert.img} alt={cert.name} width={200} height={200} loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>
              <a className="btn guia-btn" data-cta="guia_2027_voltar_form" href="#receber">
                <span className="btn-in">Quero o guia grátis</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="guia-footer">
        <div className="guia-in">
          <p>
            {SITE.legal.company} · {SITE.legal.cnpj}
          </p>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href="/privacidade/">Política de privacidade</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

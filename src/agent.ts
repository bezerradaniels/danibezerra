// O que o site diz sobre si mesmo para máquinas: JSON-LD da página inicial, a versão em
// Markdown (dist/index.md) e os dados que o servidor MCP lê (dist/dados.json).
// Tudo sai de src/data/home.ts, então muda junto com o texto da página.
import {
  CAREER,
  CERTIFICATIONS,
  FAQS,
  METHOD_STEPS,
  PORTFOLIO,
  PRICE_INCLUDES,
  SERVICES,
  SITE,
  getWhatsAppUrl,
} from './data/home';

const PAGE_TITLE = 'Daniel Bezerra | Especialista em Tráfego Pago e Google Ads';
const SUMMARY =
  'Especialista em tráfego pago e Google Ads para empresas de serviços, clínicas e PMEs. Gestão de campanhas no Google Ads e Meta Ads com mensuração real no GA4 para gerar leads todos os dias.';

export const PRICING = {
  currency: 'BRL',
  introPrice: 400,
  introMonths: 6,
  regularPrice: 800,
  text: 'Gestão de Google Ads e Meta Ads a partir de R$ 400 por mês nos 6 primeiros meses (50% de desconto) e a partir de R$ 800 por mês do 7º mês em diante, com as duas plataformas juntas.',
  mediaBudget:
    'A verba dos anúncios é separada e paga direto ao Google e à Meta. Recomendo a partir de R$ 1.500 a R$ 3.000 por mês em mídia.',
  includes: PRICE_INCLUDES,
};

export const CONTACT = {
  whatsapp: `+${SITE.whatsappNumber}`,
  whatsappUrl: getWhatsAppUrl(),
  email: SITE.email,
  instagram: SITE.instagramUrl,
  linkedin: SITE.linkedinUrl,
  form: `${SITE.url}/#contato`,
  hours: 'Segunda a sexta, das 9h às 20h (horário de Brasília), exceto feriados nacionais.',
  responseTime: 'Respondo pessoalmente em até 1 dia útil.',
};

const id = (fragment: string) => `${SITE.url}/#${fragment}`;

export function buildStructuredData() {
  const adsService = SERVICES.find((service) => service.key === 'ads');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': id('business'),
        name: SITE.name,
        legalName: SITE.legal.company,
        taxID: SITE.legal.taxId,
        url: `${SITE.url}/`,
        logo: `${SITE.url}/assets/favicon/icon-512.png`,
        image: `${SITE.url}/assets/og/og-padrao-v2.png`,
        description: SUMMARY,
        email: SITE.email,
        telephone: CONTACT.whatsapp,
        priceRange: 'R$ 400 a R$ 800 por mês',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.legal.street,
          addressLocality: 'Brasília',
          addressRegion: 'DF',
          addressCountry: 'BR',
        },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '20:00',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: CONTACT.whatsapp,
          email: SITE.email,
          url: `${SITE.url}/contact/`,
          availableLanguage: 'pt-BR',
        },
        founder: { '@id': id('daniel') },
        sameAs: [SITE.instagramUrl, SITE.linkedinUrl, `https://wa.me/${SITE.whatsappNumber}`],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços',
          itemListElement: SERVICES.map((service) => ({ '@id': id(`servico-${service.key}`) })),
        },
      },
      {
        '@type': 'Person',
        '@id': id('daniel'),
        name: SITE.name,
        url: `${SITE.url}/about/`,
        image: `${SITE.url}/assets/daniel-bezerra.jpg`,
        jobTitle: 'Especialista em tráfego pago e Google Ads',
        worksFor: { '@id': id('business') },
        sameAs: [SITE.instagramUrl, SITE.linkedinUrl],
        knowsAbout: ['Google Ads', 'Meta Ads', 'Google Analytics 4', 'Google Tag Manager', 'SEO', 'GEO'],
        hasCredential: CERTIFICATIONS.map((cert) => ({
          '@type': 'EducationalOccupationalCredential',
          name: `Certificação Google Ads: ${cert.name}`,
          url: cert.url,
          credentialCategory: 'certification',
          recognizedBy: { '@type': 'Organization', name: 'Google' },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': id('business') },
      },
      {
        '@type': 'WebPage',
        '@id': id('webpage'),
        url: `${SITE.url}/`,
        name: PAGE_TITLE,
        description: SUMMARY,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': id('website') },
        about: { '@id': id('business') },
        primaryImageOfPage: `${SITE.url}/assets/og/og-padrao-v2.png`,
      },
      ...SERVICES.map((service) => ({
        '@type': 'Service',
        '@id': id(`servico-${service.key}`),
        name: service.name,
        description: service.description,
        serviceType: service.serviceValue,
        provider: { '@id': id('business') },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        ...(service === adsService && {
          offers: [
            {
              '@type': 'Offer',
              name: `Gestão de Google Ads e Meta Ads nos ${PRICING.introMonths} primeiros meses`,
              description: 'A partir de R$ 400 por mês, com 50% de desconto. A verba de mídia é separada.',
              price: PRICING.introPrice,
              priceCurrency: PRICING.currency,
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: PRICING.introPrice,
                priceCurrency: PRICING.currency,
                unitCode: 'MON',
                unitText: 'por mês',
              },
            },
            {
              '@type': 'Offer',
              name: 'Gestão de Google Ads e Meta Ads do 7º mês em diante',
              description: 'A partir de R$ 800 por mês. A verba de mídia é separada.',
              price: PRICING.regularPrice,
              priceCurrency: PRICING.currency,
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: PRICING.regularPrice,
                priceCurrency: PRICING.currency,
                unitCode: 'MON',
                unitText: 'por mês',
              },
            },
          ],
        }),
      })),
      {
        '@type': 'FAQPage',
        '@id': id('faq'),
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildAgentData() {
  return {
    name: SITE.name,
    url: `${SITE.url}/`,
    summary: SUMMARY,
    company: {
      legalName: SITE.legal.company,
      taxId: SITE.legal.taxId,
      address: SITE.legal.address,
    },
    services: SERVICES.map((service) => ({
      name: service.name,
      description: service.description,
      includes: service.bullets.map((bullet) => bullet.text),
    })),
    pricing: PRICING,
    method: METHOD_STEPS.map((step) => ({ title: step.title, description: step.description })),
    portfolio: PORTFOLIO.map((item) => ({
      name: item.name,
      category: item.category,
      description: item.description ?? '',
      url: item.url ? `https://${item.url}` : '',
    })),
    certifications: CERTIFICATIONS.map((cert) => ({ name: cert.name, url: cert.url })),
    career: CAREER,
    faq: FAQS,
    contact: CONTACT,
    pages: {
      catalog: `${SITE.url}/catalogo/`,
      blog: `${SITE.url}/blog/`,
      about: `${SITE.url}/about/`,
      contact: `${SITE.url}/contact/`,
      terms: `${SITE.url}/terms/`,
      privacy: `${SITE.url}/privacidade/`,
      llms: `${SITE.url}/llms.txt`,
    },
  };
}

export function buildMarkdown(): string {
  const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n');

  return `# ${SITE.name}: tráfego pago e Google Ads

> ${SUMMARY}

Página: ${SITE.url}/

## Serviços

${SERVICES.map(
  (service) => `### ${service.name}

${service.description}

${list(service.bullets.map((bullet) => bullet.text))}`,
).join('\n\n')}

## Preço

${PRICING.text}

O que a gestão inclui:

${list(PRICING.includes)}

${PRICING.mediaBudget}

## Método

${METHOD_STEPS.map((step, index) => `${index + 1}. **${step.title}:** ${step.description}`).join('\n')}

## Portfólio

${list(
  PORTFOLIO.map(
    (item) =>
      `**${item.name}** (${item.category})${item.url ? `, https://${item.url}` : ''}: ${item.description ?? ''}`,
  ),
)}

## Sobre

Há 16 anos trabalho com tráfego pago, páginas de conversão e dados. Sem gerente de conta nem intermediários: quem planeja as campanhas, configura as conversões e explica os números é quem opera na prática. Contas de anúncio, dados e acessos ficam 100% no nome do cliente.

Mais em [Sobre](${SITE.url}/about/).

### Trajetória

${list(CAREER.map((item) => `${item.period}: ${item.company}`))}

### Certificações oficiais Google Ads

${list(CERTIFICATIONS.map((cert) => `[${cert.name}](${cert.url})`))}

## Perguntas frequentes

${FAQS.map((item) => `### ${item.question}\n\n${item.answer}`).join('\n\n')}

## Contato

- WhatsApp: ${CONTACT.whatsapp} (${CONTACT.whatsappUrl})
- E-mail: ${CONTACT.email}
- Instagram: ${CONTACT.instagram}
- LinkedIn: ${CONTACT.linkedin}
- Formulário de orçamento: ${CONTACT.form}
- Horário: ${CONTACT.hours}
- ${CONTACT.responseTime}

## Empresa

${SITE.legal.company}, ${SITE.legal.cnpj}. Sede: ${SITE.legal.address}.

- [Catálogo de produtos](${SITE.url}/catalogo/)
- [Blog](${SITE.url}/blog/)
- [Sobre](${SITE.url}/about/)
- [Contato](${SITE.url}/contact/)
- [Termos de uso](${SITE.url}/terms/)
- [Política de privacidade](${SITE.url}/privacidade/)
- [llms.txt](${SITE.url}/llms.txt)
`;
}

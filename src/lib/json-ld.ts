import {
  SITE_METADATA,
  SITE_URL,
  FAQS,
  PROCEDURES,
  TEAM_MEMBERS,
  Article,
} from './site-data'

export function generateHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}#organization`,
        name: SITE_METADATA.clinicName,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        sameAs: [SITE_METADATA.instagram, SITE_METADATA.googleMapsUrl],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_METADATA.phone,
          contactType: 'customer service',
          areaServed: 'BR',
          availableLanguage: 'Portuguese',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_METADATA.address.street,
          addressLocality: SITE_METADATA.address.city,
          addressRegion: SITE_METADATA.address.state,
          postalCode: SITE_METADATA.address.postalCode,
          addressCountry: SITE_METADATA.address.country,
        },
        creator: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
      },
      {
        '@type': 'Dentist',
        '@id': `${SITE_URL}#dentist`,
        name: SITE_METADATA.clinicName,
        alternateName: [
          'Clínica Tiago Vazzata',
          'Consultório Odontológico Dr. Tiago Vazzata',
          'Dr. Tiago B. Vazzata',
        ],
        identifier: SITE_METADATA.epao,
        description: SITE_METADATA.description,
        url: SITE_URL,
        telephone: SITE_METADATA.phone,
        image: `${SITE_URL}/images/og-cover.jpg`,
        logo: `${SITE_URL}/icon.png`,
        priceRange: '$$',
        currenciesAccepted: 'BRL',
        paymentAccepted: 'Dinheiro, Cartão de Crédito, Cartão de Débito, PIX',
        hasMap: SITE_METADATA.googleMapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_METADATA.address.street,
          addressLocality: SITE_METADATA.address.city,
          addressRegion: SITE_METADATA.address.state,
          postalCode: SITE_METADATA.address.postalCode,
          addressCountry: SITE_METADATA.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_METADATA.geo.latitude,
          longitude: SITE_METADATA.geo.longitude,
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Passo de Torres',
            addressRegion: 'SC',
          },
          {
            '@type': 'City',
            name: 'Torres',
            addressRegion: 'RS',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Extremo Sul Catarinense',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Litoral Norte Gaúcho',
          },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:30',
            closes: '18:30',
          },
        ],
        sameAs: [SITE_METADATA.instagram, SITE_METADATA.googleMapsUrl],
        founder: {
          '@id': `${SITE_URL}#dr-tiago`,
        },
        employee: TEAM_MEMBERS.map((member) => ({
          '@id': `${SITE_URL}#${member.id}`,
        })),
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5.0',
          reviewCount: '22',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Especialidades em Implantes, Próteses, Facetas e Reabilitação Oral',
          itemListElement: PROCEDURES.map((p, idx) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalProcedure',
              name: p.name,
              description: p.description,
            },
            position: idx + 1,
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#dr-tiago`,
        name: SITE_METADATA.fullName,
        alternateName: SITE_METADATA.name,
        jobTitle: 'Cirurgião-Dentista e Responsável Técnico',
        worksFor: {
          '@id': `${SITE_URL}#dentist`,
        },
        identifier: SITE_METADATA.cro,
        description:
          'Cirurgião-Dentista (CRO/SC 9675) e Responsável Técnico da Clínica Tiago Vazzata (EPAO 5335) em Passo de Torres/SC, com atuação em Implantes, Próteses, Facetas e Reabilitação Oral.',
        image: `${SITE_URL}/images/dr-tiago-avatar.jpg`,
        sameAs: SITE_METADATA.instagram,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#dra-franciele`,
        name: 'Dra. Franciele Ribas',
        jobTitle: 'Cirurgiã-Dentista — Prótese Dentária e Implantodontia',
        worksFor: {
          '@id': `${SITE_URL}#dentist`,
        },
        identifier: 'CRO/SC 25395 | CRO/RS 33375',
        description:
          'Cirurgiã-Dentista com 20 anos de experiência em Prótese Dentária e graduanda em Implantodontia, dedicada ao atendimento humanizado e sem pressa.',
        image: `${SITE_URL}/images/dra-franciele-avatar.jpg`,
        sameAs: SITE_METADATA.instagram,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: SITE_METADATA.title,
        description: SITE_METADATA.description,
        inLanguage: 'pt-BR',
        publisher: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
        creator: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }
}

export function generateArticleJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/artigos/${article.slug}`,
    },
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}/images/og-cover.jpg`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Person',
      name: SITE_METADATA.name,
      jobTitle: 'Cirurgião-Dentista e Responsável Técnico',
      identifier: SITE_METADATA.cro,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_METADATA.clinicName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.png`,
      },
      creator: {
        '@type': 'Organization',
        name: SITE_METADATA.developer.name,
        url: SITE_METADATA.developer.url,
      },
    },
  }
}

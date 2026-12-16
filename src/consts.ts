export const SITE = {
  name: 'L&S Multiservices',
  tagline: 'Soluciones que generan confianza',
  url: 'https://www.landsmultiservices.com',
  description:
    'Distribuidor autorizado de Emsisoft Antimalware en Nicaragua. Correo corporativo, hosting, páginas web y soporte técnico en Managua.',
  locale: 'es_NI',
  language: 'es',
  phoneDisplay: '+505 8401-3030',
  phoneHref: 'tel:+50584013030',
  whatsappHref: 'https://wa.me/50584013030',
  whatsappMsgHref:
    'https://wa.me/50584013030?text=Hola%2C%20me%20interesa%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20L%26S%20Multiservices.',
  email: 'contacto@landsmultiservices.com',
  emailHref: 'mailto:contacto@landsmultiservices.com',
  address: {
    locality: 'Distrito 6, Managua',
    city: 'Managua',
    country: 'Nicaragua',
    countryCode: 'NI',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Distrito+6+Managua+Nicaragua',
  },
  social: {
    instagram: 'https://www.instagram.com/landsmultiservices',
    facebook: 'https://www.facebook.com/landsmultiservices',
  },
  defaultOgImage: '/logo.jpg',
  logoUrl: 'https://www.landsmultiservices.com/logo.jpg',
  colors: {
    navy: '#053b8d',
    blue: '#1c7cd6',
    whatsapp: '#25D366',
  },
  analytics: {
    ga4Id: 'G-SL2SSBML0R',
    clarityId: 'g9qjtefnsj',
    prodHosts: ['www.landsmultiservices.com', 'landsmultiservices.com'],
  },
} as const;

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: SITE.logoUrl,
    image: SITE.logoUrl,
    description: SITE.description,
    telephone: '+505-8401-3030',
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.city,
      addressCountry: SITE.address.countryCode,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nicaragua',
    },
    sameAs: [SITE.social.instagram, SITE.social.facebook],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+505-8401-3030',
      contactType: 'customer service',
      areaServed: 'NI',
      availableLanguage: ['Spanish'],
    },
  };
}

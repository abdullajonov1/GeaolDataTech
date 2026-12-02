import { company } from '@/data/site'
import { SITE_URL } from '@/lib/site-url'
import type { Locale } from '@/lib/i18n'

const ORG_ID = `${SITE_URL}/#organization`
const LOGO_URL = `${SITE_URL}/images/logo.png`
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const PRICE_RANGE = '$$'

function postalAddress(locale: Locale) {
  return {
    '@type': 'PostalAddress',
    streetAddress: company.address[locale],
    addressLocality: 'Zangiota',
    addressRegion: 'Tashkent Region',
    addressCountry: 'UZ',
  }
}

export function siteJsonLd(locale: Locale) {
  const org = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: company.name,
    url: SITE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    email: company.email,
    telephone: company.phone,
    address: postalAddress(locale),
    sameAs: [] as string[],
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: company.name,
    inLanguage: ['uz', 'ru', 'en'],
    publisher: { '@id': ORG_ID },
  }
  const business = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: company.name,
    url: `${SITE_URL}/${locale}`,
    image: LOGO_URL,
    telephone: company.phone,
    email: company.email,
    description: company.description[locale],
    priceRange: PRICE_RANGE,
    address: postalAddress(locale),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: company.coords.lat,
      longitude: company.coords.lng,
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: WEEKDAYS, opens: '09:00', closes: '18:00' },
    ],
    areaServed: 'UZ',
    parentOrganization: { '@id': ORG_ID },
  }
  return { '@context': 'https://schema.org', '@graph': [org, website, business] }
}

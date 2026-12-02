import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceDetail } from '@/components/ServiceDetail'
import { company, services, tx, ui } from '@/data/site'
import { getServicePage, serviceSlugs } from '@/data/service-pages'
import { isLocale, locales, type Locale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site-url'

type Params = { locale: string; slug: string }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params
  const page = getServicePage(slug)
  if (!isLocale(locale) || !page) return {}
  return buildMetadata({
    locale,
    path: `services/${slug}`,
    title: tx(page.seo.title, locale),
    description: tx(page.seo.description, locale),
  })
}

const toJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

export default async function Page({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale, slug } = await params
  const page = getServicePage(slug)
  if (!isLocale(rawLocale) || !page) notFound()
  const locale = rawLocale as Locale
  const index = services.findIndex((s) => s.slug === slug)
  if (index < 0) notFound()
  const service = services[index]
  const title = tx(service.title, locale)
  const url = `${SITE_URL}/${locale}/services/${slug}`

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    serviceType: service.title.en,
    description: tx(page.seo.description, locale),
    url,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'UZ',
    inLanguage: locale,
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: company.name, item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: ui[locale].nav[2], item: `${SITE_URL}/${locale}/services` },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  }
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((f) => ({
      '@type': 'Question',
      name: tx(f.q, locale),
      acceptedAnswer: { '@type': 'Answer', text: tx(f.a, locale) },
    })),
  }

  return (
    <>
      <ServiceDetail locale={locale} service={service} page={page} index={index} />
      {[serviceLd, breadcrumbLd, faqLd].map((ld) => (
        <script key={ld['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJson(ld) }} />
      ))}
    </>
  )
}

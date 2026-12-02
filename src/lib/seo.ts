import type { Metadata } from 'next'
import { tx } from '@/data/site'
import { pageSeo, type PageKey } from '@/data/seo'
import { isLocale, locales, type Locale } from '@/lib/i18n'

const OG_LOCALE: Record<Locale, string> = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' }

interface BuildMetadataInput {
  locale: Locale
  path: string
  title: string
  description: string
  absoluteTitle?: boolean
}

export function buildMetadata({ locale, path, title, description, absoluteTitle }: BuildMetadataInput): Metadata {
  const suffix = path ? `/${path}` : ''
  const canonical = `/${locale}${suffix}`
  const languages: Record<string, string> = {
    ...Object.fromEntries(locales.map((l) => [l, `/${l}${suffix}`])),
    'x-default': `/${path}`,
  }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: 'website',
      url: canonical,
      title,
      description,
      siteName: 'GeoAIData Tech',
      locale: OG_LOCALE[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export function pageMetadata(locale: string, key: PageKey): Metadata {
  if (!isLocale(locale)) return {}
  const { title, description } = pageSeo[key]
  return buildMetadata({
    locale,
    path: key,
    title: tx(title, locale),
    description: tx(description, locale),
    absoluteTitle: key === '',
  })
}

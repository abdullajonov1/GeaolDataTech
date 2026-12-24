import type { Localized } from '@/data/site'

export type ServiceSlug = 'digital-twin' | 'utility-network' | 'gis-apps' | 'geoai' | 'spatial-ux' | 'esri-consulting' | 'gis-deployment'

export type ServiceDeliverable = { title: Localized; text: Localized }

export type ServiceFaq = { q: Localized; a: Localized }

export type ServicePage = {
  slug: ServiceSlug
  seo: { title: Localized; description: Localized }
  intro: readonly [Localized, Localized]
  deliverables: readonly ServiceDeliverable[]
  faq: readonly ServiceFaq[]
  related: readonly [ServiceSlug, ServiceSlug, ServiceSlug]
}

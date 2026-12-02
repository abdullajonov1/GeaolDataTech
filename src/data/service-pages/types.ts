import type { Localized } from '@/data/site'

export type ServiceSlug = 'gis-systems' | 'arcgis' | 'geoportals' | 'web-maps' | 'remote-sensing' | 'web-platforms' | 'mobile-gis' | 'consulting'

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

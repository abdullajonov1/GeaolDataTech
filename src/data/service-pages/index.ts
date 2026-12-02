import { services } from '@/data/site'
import { arcgisPage } from './arcgis'
import { consultingPage } from './consulting'
import { geoportalsPage } from './geoportals'
import { gisSystemsPage } from './gis-systems'
import { mobileGisPage } from './mobile-gis'
import { remoteSensingPage } from './remote-sensing'
import type { ServicePage, ServiceSlug } from './types'
import { webMapsPage } from './web-maps'
import { webPlatformsPage } from './web-platforms'

export const servicePages: Record<ServiceSlug, ServicePage> = {
  'gis-systems': gisSystemsPage,
  arcgis: arcgisPage,
  geoportals: geoportalsPage,
  'web-maps': webMapsPage,
  'remote-sensing': remoteSensingPage,
  'web-platforms': webPlatformsPage,
  'mobile-gis': mobileGisPage,
  consulting: consultingPage,
}

export const serviceSlugs = services.map((s) => s.slug) as ServiceSlug[]

export function getServicePage(slug: string): ServicePage | undefined {
  return Object.hasOwn(servicePages, slug) ? servicePages[slug as ServiceSlug] : undefined
}

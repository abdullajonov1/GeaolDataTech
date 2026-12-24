import { services } from '@/data/site'
import { digitalTwinPage } from './digital-twin'
import { esriConsultingPage } from './esri-consulting'
import { geoaiPage } from './geoai'
import { gisAppsPage } from './gis-apps'
import { gisDeploymentPage } from './gis-deployment'
import { spatialUxPage } from './spatial-ux'
import type { ServicePage, ServiceSlug } from './types'
import { utilityNetworkPage } from './utility-network'

export const servicePages: Record<ServiceSlug, ServicePage> = {
  'digital-twin': digitalTwinPage,
  'utility-network': utilityNetworkPage,
  'gis-apps': gisAppsPage,
  geoai: geoaiPage,
  'spatial-ux': spatialUxPage,
  'esri-consulting': esriConsultingPage,
  'gis-deployment': gisDeploymentPage,
}

export const serviceSlugs = services.map((s) => s.slug) as ServiceSlug[]

export function getServicePage(slug: string): ServicePage | undefined {
  return Object.hasOwn(servicePages, slug) ? servicePages[slug as ServiceSlug] : undefined
}

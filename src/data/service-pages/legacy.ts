import type { ServiceSlug } from './types'

// Old service URLs and the page each one now lives on. next.config.ts turns these into
// permanent redirects, so keep this file free of '@/' imports.
export const legacyServiceRedirects: Record<string, ServiceSlug> = {
  'gis-systems': 'gis-deployment',
  arcgis: 'esri-consulting',
  geoportals: 'gis-apps',
  'web-maps': 'gis-apps',
  'remote-sensing': 'geoai',
  'web-platforms': 'gis-apps',
  'mobile-gis': 'gis-apps',
  consulting: 'esri-consulting',
}

// Shared satellite basemap of Uzbekistan for the home project map and the About coverage map:
// Esri World Imagery under Natural Earth boundaries (public/geo/central-asia.json), with the
// national border drawn bold and neighbours dimmed. Browser only: import from client components.
import { Map as MapLibreMap, Marker, getVersion, setWorkerUrl, type GeoJSONSource, type StyleSpecification } from 'maplibre-gl'
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson'
import type { Locale } from '@/lib/i18n'

export type Area = Feature<Polygon | MultiPolygon, { kind: string; name?: string; home?: number; iso?: string }>

export const UZ_BOUNDS: [[number, number], [number, number]] = [[55.9, 37.1], [73.2, 45.6]]
export const emptyCollection: FeatureCollection = { type: 'FeatureCollection', features: [] }
export const IMAGERY_CREDIT = 'Imagery © Esri, Maxar, Earthstar Geographics · Natural Earth'

// Country labels placed by hand: the style has no glyph server, so labels are HTML markers.
const COUNTRIES: { iso: string; at: [number, number]; name: Record<Locale, string> }[] = [
  { iso: 'UZB', at: [62.4, 41.9], name: { uz: 'O‘zbekiston', ru: 'Узбекистан', en: 'Uzbekistan' } },
  { iso: 'KAZ', at: [66.8, 45.6], name: { uz: 'Qozog‘iston', ru: 'Казахстан', en: 'Kazakhstan' } },
  { iso: 'KGZ', at: [72.6, 41.95], name: { uz: 'Qirg‘iziston', ru: 'Кыргызстан', en: 'Kyrgyzstan' } },
  { iso: 'TJK', at: [70.6, 38.75], name: { uz: 'Tojikiston', ru: 'Таджикистан', en: 'Tajikistan' } },
  { iso: 'TKM', at: [58.6, 39.4], name: { uz: 'Turkmaniston', ru: 'Туркменистан', en: 'Turkmenistan' } },
  { iso: 'AFG', at: [66.6, 35.9], name: { uz: 'Afg‘oniston', ru: 'Афганистан', en: 'Afghanistan' } },
]

const isHome = ['all', ['==', ['get', 'kind'], 'country'], ['==', ['get', 'home'], 1]] as const

function graticule(): FeatureCollection {
  const features: Feature[] = []
  for (let x = 45; x <= 95; x += 5) features.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[x, 25], [x, 60]] } })
  for (let y = 25; y <= 60; y += 5) features.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[45, y], [95, y]] } })
  return { type: 'FeatureCollection', features }
}

function basemapStyle(): StyleSpecification {
  return {
    version: 8,
    sources: {
      sat: {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        maxzoom: 18,
      },
      geo: { type: 'geojson', data: emptyCollection },
      grid: { type: 'geojson', data: graticule() },
      // Regions to light up: the selected project's region on the home page, every project region on About.
      focus: { type: 'geojson', data: emptyCollection },
    },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': '#050d18' } },
      { id: 'sat', type: 'raster', source: 'sat', paint: { 'raster-saturation': -0.2, 'raster-contrast': 0.08, 'raster-brightness-max': 0.72, 'raster-fade-duration': 250 } },
      { id: 'grid', type: 'line', source: 'grid', paint: { 'line-color': '#9fd8ef', 'line-width': 0.5, 'line-opacity': 0.18, 'line-dasharray': [2, 3] } },
      { id: 'land', type: 'fill', source: 'geo', filter: ['all', ['==', ['get', 'kind'], 'country'], ['!=', ['get', 'home'], 1]], paint: { 'fill-color': '#03101c', 'fill-opacity': 0.55 } },
      { id: 'land-edge', type: 'line', source: 'geo', filter: ['all', ['==', ['get', 'kind'], 'country'], ['!=', ['get', 'home'], 1]], paint: { 'line-color': '#9fb8c8', 'line-width': 0.8, 'line-opacity': 0.55 } },
      { id: 'regions', type: 'line', source: 'geo', filter: ['==', ['get', 'kind'], 'region'], paint: { 'line-color': '#bfefff', 'line-width': 0.9, 'line-opacity': 0.7, 'line-dasharray': [3, 2] } },
      { id: 'focus-fill', type: 'fill', source: 'focus', paint: { 'fill-color': '#00c8ff', 'fill-opacity': 0.1 } },
      { id: 'focus-edge', type: 'line', source: 'focus', paint: { 'line-color': '#42dfff', 'line-width': 1.4 } },
      { id: 'home-casing', type: 'line', source: 'geo', filter: isHome as never, layout: { 'line-join': 'round' }, paint: { 'line-color': '#02070d', 'line-width': 6, 'line-opacity': 0.7, 'line-blur': 1 } },
      { id: 'home-glow', type: 'line', source: 'geo', filter: isHome as never, layout: { 'line-join': 'round' }, paint: { 'line-color': '#00d4ff', 'line-width': 12, 'line-blur': 9, 'line-opacity': 0.55 } },
      { id: 'home-edge', type: 'line', source: 'geo', filter: isHome as never, layout: { 'line-join': 'round' }, paint: { 'line-color': '#5ef0ff', 'line-width': ['interpolate', ['linear'], ['zoom'], 4, 2.4, 8, 3.2] } },
    ],
  }
}

function inRing(p: [number, number], ring: number[][]) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j]
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

export function contains(f: Area, p: [number, number]) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
  return polys.some((poly) => inRing(p, poly[0]) && !poly.slice(1).some((hole) => inRing(p, hole)))
}

export const regionAt = (areas: Area[], p: [number, number]) => areas.find((a) => a.properties.kind === 'region' && contains(a, p))
export const homeCountry = (areas: Area[]) => areas.find((a) => a.properties.kind === 'country' && a.properties.home === 1)

export function setFocus(map: MapLibreMap, features: Area[]) {
  ;(map.getSource('focus') as GeoJSONSource | undefined)?.setData({ type: 'FeatureCollection', features })
}

// Creates the map with country labels and starts loading the boundaries. `ready` resolves with
// the boundary features once they are drawn; `markers` collects markers so `destroy` removes them.
export function createUzMap(container: HTMLElement, locale: Locale, padding = 40) {
  // GeoJSON is parsed in MapLibre's worker; point it at the copies in public/vendor (see scripts/copy-maplibre-worker.mjs).
  setWorkerUrl(`/vendor/maplibre/${getVersion()}/maplibre-gl-worker.mjs`)
  const touch = matchMedia('(pointer: coarse)').matches
  const map = new MapLibreMap({
    container,
    style: basemapStyle(),
    bounds: UZ_BOUNDS,
    fitBoundsOptions: { padding },
    attributionControl: false,
    scrollZoom: false,
    dragRotate: false,
    pitchWithRotate: false,
    dragPan: !touch,
    renderWorldCopies: false,
    maxBounds: [[40, 24], [100, 60]],
    maxZoom: 12,
  })
  map.touchZoomRotate.disableRotation()

  const markers: Marker[] = []
  COUNTRIES.forEach((c) => {
    const el = document.createElement('span')
    el.className = 'pmap-country' + (c.iso === 'UZB' ? ' home' : '')
    el.dataset.iso = c.iso
    el.textContent = c.name[locale]
    markers.push(new Marker({ element: el, anchor: 'center' }).setLngLat(c.at).addTo(map))
  })

  let cancelled = false
  // Boundaries are fetched on the main thread rather than by the worker, and kept for region lookups.
  const boundaries = fetch('/geo/central-asia.json').then((r) => r.json() as Promise<FeatureCollection>)
  const styled = new Promise<void>((done) => (map.isStyleLoaded() ? done() : map.once('load', () => done())))
  const ready = Promise.all([boundaries, styled]).then(([data]) => {
    if (cancelled) throw new Error('map removed')
    ;(map.getSource('geo') as GeoJSONSource | undefined)?.setData(data)
    return data.features as Area[]
  })
  ready.catch(() => {})

  const destroy = () => {
    cancelled = true
    markers.forEach((mk) => mk.remove())
    map.remove()
  }
  return { map, markers, ready, destroy }
}

'use client'

import { useEffect, useRef } from 'react'
import { LngLatBounds, Marker, type Map as MapLibreMap } from 'maplibre-gl'
import { company, tx } from '@/data/site'
import type { Locale } from '@/lib/i18n'
import type { StoryProject } from '@/lib/story'
import { IMAGERY_CREDIT, UZ_BOUNDS, createUzMap, regionAt, setFocus, type Area } from '@/lib/uz-basemap'

const COPY = {
  uz: { map: 'Qamrov xaritasi', office: 'Ofis', officePlace: 'Zangiota, Toshkent viloyati', project: 'Loyiha', region: 'Loyiha hududi', zoomIn: 'Yaqinlashtirish', zoomOut: 'Uzoqlashtirish', reset: 'Butun hudud' },
  ru: { map: 'Карта охвата', office: 'Офис', officePlace: 'Зангиата, Ташкентская область', project: 'Проект', region: 'Регион проекта', zoomIn: 'Приблизить', zoomOut: 'Отдалить', reset: 'Вся территория' },
  en: { map: 'Coverage map', office: 'Office', officePlace: 'Zangiota, Tashkent Region', project: 'Project', region: 'Project region', zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Whole region' },
} as const

type Located = StoryProject & { lat: number; lng: number }
const located = (p: StoryProject): p is Located => typeof p.lat === 'number' && typeof p.lng === 'number'

// About page coverage map: the same satellite basemap as the home project map, with the office,
// every located project, and the regions those projects cover lit up.
export function CoverageMap({ locale, projects }: { locale: Locale; projects: StoryProject[] }) {
  const copy = COPY[locale]
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<MapLibreMap | null>(null)

  useEffect(() => {
    if (!box.current) return
    const { map: m, markers, ready, destroy } = createUzMap(box.current, locale, 32)
    map.current = m
    const points = projects.filter((p) => p.published !== false).filter(located)

    points.forEach((p) => {
      const el = document.createElement('span')
      el.className = 'pmap-pin cmap-project'
      el.setAttribute('role', 'img')
      el.setAttribute('aria-label', tx(p.title, locale))
      el.innerHTML = '<i></i><b></b><span></span>'
      ;(el.querySelector('span') as HTMLSpanElement).textContent = tx(p.title, locale)
      markers.push(new Marker({ element: el, anchor: 'center' }).setLngLat([p.lng, p.lat]).addTo(m))
    })

    const office = document.createElement('span')
    office.className = 'cmap-office'
    office.setAttribute('role', 'img')
    office.setAttribute('aria-label', `${copy.office}: ${copy.officePlace}`)
    office.innerHTML = '<i></i><b></b><span><strong></strong><em></em></span>'
    ;(office.querySelector('strong') as HTMLElement).textContent = company.name
    ;(office.querySelector('em') as HTMLElement).textContent = copy.officePlace
    markers.push(new Marker({ element: office, anchor: 'center' }).setLngLat([company.coords.lng, company.coords.lat]).addTo(m))

    ready
      .then((areas) => {
        const lit = new Map<string, Area>()
        points.forEach((p) => {
          const r = regionAt(areas, [p.lng, p.lat])
          if (r) lit.set(r.properties.name ?? String(lit.size), r)
        })
        setFocus(m, [...lit.values()])
      })
      .catch(() => {})

    return () => {
      destroy()
      map.current = null
    }
  }, [projects, locale, copy])

  const zoom = (d: number) => map.current?.easeTo({ zoom: map.current.getZoom() + d, duration: 300 })
  const reset = () => map.current?.fitBounds(new LngLatBounds(UZ_BOUNDS[0], UZ_BOUNDS[1]), { padding: 32, duration: 700 })

  return (
    <div className="pmap-stage cmap">
      <div ref={box} className="pmap-canvas" role="region" aria-label={copy.map} />
      <div className="pmap-tools">
        <button type="button" onClick={() => zoom(1)} aria-label={copy.zoomIn}>+</button>
        <button type="button" onClick={() => zoom(-1)} aria-label={copy.zoomOut}>−</button>
        <button type="button" onClick={reset} aria-label={copy.reset}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
      </div>
      <ul className="cmap-legend">
        <li><i className="office" />{copy.office}</li>
        <li><i className="project" />{copy.project}</li>
        <li><i className="region" />{copy.region}</li>
      </ul>
      <span className="pmap-badge">{IMAGERY_CREDIT}</span>
    </div>
  )
}

'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { LngLatBounds, Marker, type Map as MapLibreMap } from 'maplibre-gl'
import { ArrowUpRight, MapPin } from '@/components/icons'
import { tx, ui } from '@/data/site'
import type { Locale } from '@/lib/i18n'
import type { StoryProject } from '@/lib/story'
import { IMAGERY_CREDIT, UZ_BOUNDS, createUzMap, homeCountry, regionAt, setFocus, type Area } from '@/lib/uz-basemap'

const COPY = {
  uz: { list: 'Loyihalar', national: 'Respublika miqyosida', hint: 'Xaritadagi nuqtani yoki ro‘yxatdan loyihani tanlang', zoomIn: 'Yaqinlashtirish', zoomOut: 'Uzoqlashtirish', reset: 'Butun hudud', map: 'Loyihalar xaritasi' },
  ru: { list: 'Проекты', national: 'По всей республике', hint: 'Выберите точку на карте или проект из списка', zoomIn: 'Приблизить', zoomOut: 'Отдалить', reset: 'Вся территория', map: 'Карта проектов' },
  en: { list: 'Projects', national: 'Nationwide', hint: 'Pick a point on the map or a project from the list', zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Whole region', map: 'Project map' },
} as const

const num = (n: number) => String(n).padStart(2, '0')

// Home page project map: satellite basemap with the national border (see lib/uz-basemap),
// numbered pins for located projects, and a list beside it. Projects without coordinates
// are treated as nationwide and light up the whole of Uzbekistan.
export function HomeProjectMap({ locale, projects }: { locale: Locale; projects: StoryProject[] }) {
  const copy = COPY[locale]
  const items = useMemo(() => projects.filter((p) => p.published !== false), [projects])
  const [active, setActive] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<MapLibreMap | null>(null)
  const areas = useRef<Area[]>([])
  // Runs the latest highlight once the boundary file has loaded.
  const onReady = useRef<(() => void) | null>(null)
  const pins = useRef<Map<string, HTMLButtonElement>>(new Map())
  const select = useRef(setActive)
  select.current = setActive

  const located = (p: StoryProject): p is StoryProject & { lat: number; lng: number } => typeof p.lat === 'number' && typeof p.lng === 'number'

  useEffect(() => {
    if (!box.current) return
    const { map: m, markers, ready, destroy } = createUzMap(box.current, locale)
    map.current = m
    const pinMap = pins.current

    items.forEach((p, i) => {
      if (!located(p)) return
      const el = document.createElement('button')
      el.type = 'button'
      el.className = 'pmap-pin'
      el.setAttribute('aria-label', `${num(i + 1)}: ${tx(p.title, locale)}`)
      el.innerHTML = `<i></i><b>${num(i + 1)}</b><span></span>`
      ;(el.querySelector('span') as HTMLSpanElement).textContent = tx(p.title, locale)
      el.addEventListener('click', () => select.current(i))
      pinMap.set(p.slug, el)
      markers.push(new Marker({ element: el, anchor: 'center' }).setLngLat([p.lng, p.lat]).addTo(m))
    })

    ready
      .then((features) => {
        areas.current = features
        onReady.current?.()
        onReady.current = null
      })
      .catch(() => {})

    return () => {
      pinMap.clear()
      destroy()
      map.current = null
      areas.current = []
      onReady.current = null
    }
  }, [items, locale])

  // Highlight and frame the active project: its region for a pin, the whole country otherwise.
  useEffect(() => {
    const m = map.current
    const p = items[active]
    if (!m || !p) return
    pins.current.forEach((el, slug) => el.classList.toggle('active', slug === p.slug))
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    const apply = () => {
      const focus = located(p) ? regionAt(areas.current, [p.lng, p.lat]) : homeCountry(areas.current)
      setFocus(m, focus ? [focus] : [])
      if (located(p)) m.flyTo({ center: [p.lng, p.lat], zoom: Math.max(5.6, m.getZoom()), duration: smooth ? 900 : 0, essential: true })
      else m.fitBounds(UZ_BOUNDS, { padding: 40, duration: smooth ? 900 : 0 })
    }
    if (areas.current.length) apply()
    else onReady.current = apply
  }, [active, items])

  const zoom = (d: number) => map.current?.easeTo({ zoom: map.current.getZoom() + d, duration: 300 })
  const reset = () => map.current?.fitBounds(new LngLatBounds(UZ_BOUNDS[0], UZ_BOUNDS[1]), { padding: 40, duration: 700 })

  const project = items[active]
  if (!project) return null

  return (
    <div className="pmap">
      <div className="pmap-stage">
        <div ref={box} className="pmap-canvas" role="region" aria-label={copy.map} />
        <div className="pmap-tools">
          <button type="button" onClick={() => zoom(1)} aria-label={copy.zoomIn}>+</button>
          <button type="button" onClick={() => zoom(-1)} aria-label={copy.zoomOut}>−</button>
          <button type="button" onClick={reset} aria-label={copy.reset}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
        <p className="pmap-hint">{copy.hint}</p>
        <span className="pmap-badge">{IMAGERY_CREDIT}</span>
      </div>

      <aside className="pmap-panel">
        <div className="pmap-list">
          <span className="pmap-list-head">
            {copy.list} <b>{num(items.length)}</b>
          </span>
          <ol>
            {items.map((p, i) => (
              <li key={p.slug}>
                <button type="button" onClick={() => setActive(i)} aria-current={i === active ? 'true' : undefined}>
                  <small>{num(i + 1)}</small>
                  <span>
                    <strong>{tx(p.title, locale)}</strong>
                    <em>{located(p) ? tx(p.location, locale) : copy.national}</em>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <article className="pmap-detail" key={project.slug}>
          {project.image ? (
            <span className="pmap-detail-media">
              <img src={project.image} alt="" loading="lazy" />
            </span>
          ) : null}
          <span className="pmap-detail-meta">
            {project.category} · {project.year}
          </span>
          <p className="pmap-detail-place">
            <MapPin aria-hidden="true" /> {tx(project.location, locale)}
          </p>
          <p className="pmap-detail-result">{tx(project.result, locale)}</p>
          <Link href={`/${locale}/projects/${project.slug}`}>
            {ui[locale].view}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </article>
      </aside>
    </div>
  )
}

'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from '@/components/icons'
import type { Locale } from '@/lib/i18n'

const COPY = {
  uz: { prev: 'Oldingi loyihalar', next: 'Keyingi loyihalar' },
  ru: { prev: 'Предыдущие проекты', next: 'Следующие проекты' },
  en: { prev: 'Previous projects', next: 'Next projects' },
} as const

// Horizontal rail of featured projects. The native scrollbar is hidden; when the cards
// do not all fit, a slim progress line with arrow buttons appears under the rail.
export function ProjectRail({ locale, children }: { locale: Locale; children: ReactNode }) {
  const copy = COPY[locale]
  const rail = useRef<HTMLDivElement>(null)
  const [state, setState] = useState({ overflow: false, start: 0, size: 1, atStart: true, atEnd: true })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth
      const overflow = max > 2
      setState({
        overflow,
        size: overflow ? el.clientWidth / el.scrollWidth : 1,
        start: overflow ? (el.scrollLeft / el.scrollWidth) : 0,
        atStart: el.scrollLeft <= 2,
        atEnd: el.scrollLeft >= max - 2,
      })
    }
    measure()
    el.addEventListener('scroll', measure, { passive: true })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    Array.from(el.children).forEach((child) => ro.observe(child))
    return () => {
      el.removeEventListener('scroll', measure)
      ro.disconnect()
    }
  }, [])

  const step = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const by = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * by, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div ref={rail} className="project-rail">{children}</div>
      {state.overflow && (
        <div className="project-rail-nav">
          <div className="project-rail-progress" aria-hidden="true">
            <i style={{ width: `${state.size * 100}%`, left: `${state.start * 100}%` }} />
          </div>
          <button type="button" className="project-rail-arrow" aria-label={copy.prev} onClick={() => step(-1)} disabled={state.atStart}><ArrowLeft /></button>
          <button type="button" className="project-rail-arrow" aria-label={copy.next} onClick={() => step(1)} disabled={state.atEnd}><ArrowRight /></button>
        </div>
      )}
    </>
  )
}

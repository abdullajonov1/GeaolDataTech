'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@/components/icons'
import { services, tx, ui } from '@/data/site'
import type { Locale } from '@/lib/i18n'

const COPY = {
  uz: { label: 'Xizmatlar', prev: 'Oldingi xizmat', next: 'Keyingi xizmat', pause: 'Aylanishni to‘xtatish', play: 'Aylanishni davom ettirish', goTo: 'Xizmatga o‘tish' },
  ru: { label: 'Услуги', prev: 'Предыдущая услуга', next: 'Следующая услуга', pause: 'Остановить прокрутку', play: 'Продолжить прокрутку', goTo: 'Перейти к услуге' },
  en: { label: 'Services', prev: 'Previous service', next: 'Next service', pause: 'Pause rotation', play: 'Resume rotation', goTo: 'Go to service' },
} as const

const INTERVAL = 5000
const total = services.length
const num = (n: number) => String(n).padStart(2, '0')

// Position of slide i relative to the active one, wrapped so the ring has no ends:
// 0 is the centre card, -1/1 the two cards beside it, anything further sits hidden behind.
const offsetOf = (i: number, active: number) => {
  let d = (i - active) % total
  if (d > total / 2) d -= total
  if (d < -total / 2) d += total
  return d
}

// Home page services carousel: the active card sits large in the centre, its neighbours
// smaller on each side, and the ring turns on its own until the visitor takes over.
export function ServiceSlider({ locale }: { locale: Locale }) {
  const copy = COPY[locale]
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [reduced, setReduced] = useState(false)
  const swipeX = useRef<number | null>(null)

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const playing = !stopped && !reduced && !hovered && !focused

  // Restarts on every change of `active`, so a manual step also resets the countdown.
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => {
      if (document.visibilityState === 'visible') setActive((a) => (a + 1) % total)
    }, INTERVAL)
    return () => clearTimeout(id)
  }, [playing, active])

  const go = (dir: 1 | -1) => setActive((a) => (a + dir + total) % total)

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => { swipeX.current = e.clientX }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeX.current === null) return
    const dx = e.clientX - swipeX.current
    swipeX.current = null
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
  }

  return (
    <div
      className="svc-ring"
      role="region"
      aria-roledescription="carousel"
      aria-label={copy.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => setFocused((e.target as HTMLElement).matches(':focus-visible'))}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false) }}
      onKeyDown={onKey}
    >
      <div
        className="svc-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipeX.current = null }}
        aria-live={playing ? 'off' : 'polite'}
      >
        {services.map((s, i) => {
          const d = offsetOf(i, active)
          const place = d === 0 ? 'center' : d === -1 ? 'left' : d === 1 ? 'right' : d < 0 ? 'back-left' : 'back-right'
          const side = d !== 0
          const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
            // A side card first comes to the centre; only the centre card opens the page.
            if (side) { e.preventDefault(); setActive(i) }
          }
          return (
            <Link
              key={s.slug}
              href={`/${locale}/services/${s.slug}`}
              className="svc-card"
              data-place={place}
              onClick={onClick}
              draggable={false}
              tabIndex={side ? -1 : 0}
              aria-hidden={side}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${total}: ${tx(s.title, locale)}`}
            >
              <span className="svc-card-media">
                <img src={`/images/services/${s.slug}.jpg?v=4`} alt="" width={1600} height={900} draggable={false} loading={Math.abs(d) <= 1 ? 'eager' : 'lazy'} />
                <small>{num(i + 1)}</small>
              </span>
              <span className="svc-card-body">
                <h3>{tx(s.title, locale)}</h3>
                <p>{tx(s.summary, locale)}</p>
                <span className="svc-card-more">
                  {ui[locale].view}
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </span>
            </Link>
          )
        })}
      </div>

      <div className="svc-pager">
        <button type="button" className="svc-pager-arrow" onClick={() => go(-1)} aria-label={copy.prev}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <span className="svc-pager-count" aria-hidden="true">
          <b>{num(active + 1)}</b>
        </span>
        <span className="svc-pager-track">
          {services.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              className="svc-pager-seg"
              data-on={i === active || undefined}
              onClick={() => setActive(i)}
              aria-label={`${copy.goTo} ${i + 1}: ${tx(s.title, locale)}`}
              aria-current={i === active ? 'true' : undefined}
            >
              {i === active && <i key={`${active}-${playing}`} data-run={playing || undefined} style={{ animationDuration: `${INTERVAL}ms` }} />}
            </button>
          ))}
        </span>
        <span className="svc-pager-count" aria-hidden="true">{num(total)}</span>
        <button type="button" className="svc-pager-arrow" onClick={() => go(1)} aria-label={copy.next}>
          <ArrowRight aria-hidden="true" />
        </button>
        {!reduced && (
          <>
            <span className="svc-pager-sep" aria-hidden="true" />
            <button type="button" className="svc-pager-arrow svc-pager-toggle" onClick={() => setStopped((v) => !v)} aria-label={stopped ? copy.play : copy.pause}>
              {stopped ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z" fill="currentColor" /></svg>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

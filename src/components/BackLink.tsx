'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, type MouseEvent, type ReactNode } from 'react'
import { ArrowLeft } from '@/components/icons'

// Pages seen in this tab since the site loaded. Header (mounted on every page) feeds it.
let pagesSeen = 0
export function useTrackPageViews(pathname: string) {
  useEffect(() => {
    pagesSeen++
  }, [pathname])
}

// Goes back to the previous page when the visitor got here from inside the site, otherwise
// (opened from a search result or a shared link) to the fallback page.
export function BackLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter()
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    let internal = false
    try {
      internal = document.referrer !== '' && new URL(document.referrer).origin === location.origin
    } catch {}
    if ((pagesSeen > 1 || internal) && history.length > 1) {
      e.preventDefault()
      router.back()
    }
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      <ArrowLeft aria-hidden="true" />
      {children}
    </Link>
  )
}

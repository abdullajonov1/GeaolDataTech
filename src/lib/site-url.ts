export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://geoaidata.uz').replace(/\/$/, '')

export const SITE_LAST_MODIFIED = new Date('2026-12-02T00:00:00Z')

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

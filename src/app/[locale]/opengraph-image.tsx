import { ImageResponse } from 'next/og'
import { defaultLocale, isLocale, locales } from '@/lib/i18n'
import { tx } from '@/data/site'
import { pageSeo } from '@/data/seo'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'GeoAIData Tech'

const TITLE_SEPARATOR = ' — '

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  const locale = isLocale(raw) ? raw : defaultLocale
  const title = tx(pageSeo[''].title, locale)
  const subtitle = title.includes(TITLE_SEPARATOR) ? title.split(TITLE_SEPARATOR).slice(1).join(TITLE_SEPARATOR) : title

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#050b14',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 120 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, color: '#ffffff' }}>GeoAIData Tech</div>
          <div style={{ display: 'flex', fontSize: 36, color: '#cbd5e1' }}>{subtitle}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#7dd3fc' }}>geoaidata.uz</div>
      </div>
    ),
    { ...size },
  )
}

import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { serviceSlugs } from '@/data/service-pages'
import { listProjects } from '@/lib/projects-store'
import { SITE_URL, SITE_LAST_MODIFIED } from '@/lib/site-url'
import { isNavSlugVisible } from '@/lib/features'

export const dynamic = 'force-dynamic'

type Entry = MetadataRoute.Sitemap[number]

const PAGES = ['', 'about', 'services', 'projects', 'technologies', 'careers', 'contact', 'privacy-policy', 'terms'].filter(isNavSlugVisible)

const localizedUrl = (locale: string, path: string): string =>
  `${SITE_URL}/${locale}${path ? `/${path}` : ''}`

const alternatesFor = (path: string): Entry['alternates'] => ({
  languages: {
    ...Object.fromEntries(locales.map(locale => [locale, localizedUrl(locale, path)])),
    'x-default': `${SITE_URL}/${path}`,
  },
})

const entry = (locale: string, path: string, priority: number): Entry => ({
  url: localizedUrl(locale, path),
  lastModified: SITE_LAST_MODIFIED,
  changeFrequency: 'monthly',
  priority,
  alternates: alternatesFor(path),
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await listProjects()
  const staticPages = locales.flatMap(locale => PAGES.map(page => entry(locale, page, page ? 0.8 : 1)))
  const projectPages = locales.flatMap(locale => projects.map(project => entry(locale, `projects/${project.slug}`, 0.7)))
  const servicePages = locales.flatMap(locale => serviceSlugs.map(slug => entry(locale, `services/${slug}`, 0.8)))
  return [...staticPages, ...servicePages, ...projectPages]
}

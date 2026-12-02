import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from '@/components/icons'
import { ui } from '@/data/site'
import { pageSeo } from '@/data/seo'
import { isLocale, type Locale } from '@/lib/i18n'
import { getProject, type StoredProject } from '@/lib/projects-store'
import { buildMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site-url'
import { StoryView } from '@/components/StoryView'

export const dynamic = 'force-dynamic'

const MAX_DESCRIPTION_LENGTH = 160

function text(value: Record<Locale, string>, locale: Locale): string {
  return (value[locale] || value.uz || '').trim()
}

function trimDescription(value: string): string {
  if (value.length <= MAX_DESCRIPTION_LENGTH) return value
  const cut = value.slice(0, MAX_DESCRIPTION_LENGTH - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–—-]+$/, '')}…`
}

function projectTitle(project: StoredProject, locale: Locale): string {
  const industry = text(project.industry, locale)
  const title = text(project.title, locale)
  return industry ? `${title} — ${industry}` : title
}

function projectDescription(project: StoredProject, locale: Locale): string {
  const parts = [text(project.result, locale), text(project.location, locale)].filter(Boolean)
  const description = parts.length ? `${text(project.title, locale)}: ${parts.join('. ')}` : pageSeo.projects.description[locale]
  return trimDescription(description)
}

function breadcrumb(project: StoredProject, locale: Locale) {
  const base = `${SITE_URL}/${locale}`
  const items = [
    { name: 'GeoAIData Tech', item: base },
    { name: ui[locale].nav[3], item: `${base}/projects` },
    { name: text(project.title, locale), item: `${base}/projects/${project.slug}` },
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({ '@type': 'ListItem', position: index + 1, ...entry })),
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string, slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const project = await getProject(slug)
  if (!project) return {}
  return buildMetadata({ locale, path: `projects/${slug}`, title: projectTitle(project, locale), description: projectDescription(project, locale) })
}

export default async function Page({ params }: { params: Promise<{ locale: string, slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const project = await getProject(slug)
  if (!project) notFound()
  return <>
    <Link className="story-back" href={`/${locale}/projects`}><ArrowLeft/>{ui[locale].back}</Link>
    <StoryView project={project} locale={locale}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb(project, locale)) }}/>
  </>
}

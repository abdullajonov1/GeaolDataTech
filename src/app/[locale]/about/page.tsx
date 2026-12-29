import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AboutPage } from '@/components/ContentPages'
import { isLocale, type Locale } from '@/lib/i18n'
import { listProjects } from '@/lib/projects-store'
export const dynamic = 'force-dynamic'
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return pageMetadata(locale,'about')}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <AboutPage locale={locale as Locale} projects={await listProjects()}/>}


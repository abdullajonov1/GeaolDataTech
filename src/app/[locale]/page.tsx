import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Home } from '@/components/Home'
import { isLocale, type Locale } from '@/lib/i18n'
import { listProjects } from '@/lib/projects-store'
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return pageMetadata(locale,'')}
export const dynamic = 'force-dynamic'
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Home locale={locale as Locale} projects={await listProjects()}/>}


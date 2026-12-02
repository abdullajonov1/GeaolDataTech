import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CareersPage } from '@/components/ContentPages'
import { isLocale, type Locale } from '@/lib/i18n'
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return pageMetadata(locale,'careers')}
export const dynamic='force-dynamic'
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <CareersPage locale={locale as Locale}/>}


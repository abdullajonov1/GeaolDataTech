import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CareersPage } from '@/components/ContentPages'
import { isLocale, type Locale } from '@/lib/i18n'
import { CAREERS_ENABLED } from '@/lib/features'
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return CAREERS_ENABLED?pageMetadata(locale,'careers'):{}}
export const dynamic='force-dynamic'
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!CAREERS_ENABLED||!isLocale(locale))notFound();return <CareersPage locale={locale as Locale}/>}


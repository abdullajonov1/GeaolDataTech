import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { LegalPage } from '@/components/LegalPage'
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;return pageMetadata(locale,'privacy-policy')}
export default function Page({params}:{params:Promise<{locale:string}>}){return <LegalPage params={params} type="privacy"/>}

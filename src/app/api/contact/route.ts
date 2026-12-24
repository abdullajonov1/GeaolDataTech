import { NextResponse } from 'next/server'
import { z } from 'zod'
import { addInbox } from '@/lib/admin-store'
import { BRIEF_IDS, briefLines, hasBrief } from '@/data/solution-builder'

export const runtime = 'nodejs'

const briefSchema = z.object({
  tasks: z.array(z.enum(BRIEF_IDS.tasks)).max(BRIEF_IDS.tasks.length).default([]),
  solutions: z.array(z.enum(BRIEF_IDS.solutions)).max(BRIEF_IDS.solutions.length).default([]),
  scale: z.enum(BRIEF_IDS.scale).optional(),
  users: z.enum(BRIEF_IDS.users).optional(),
  timeline: z.enum(BRIEF_IDS.timeline).optional(),
  systems: z.array(z.enum(BRIEF_IDS.systems)).max(BRIEF_IDS.systems.length).default([]),
})

const schema = z.object({
  name: z.string().min(2),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(7),
  message: z.string().max(5000).default(''),
  locale: z.string().optional(),
  brief: briefSchema.optional(),
}).refine(d => d.message.trim().length >= 5 || (d.brief?.tasks.length ?? 0) > 0, { path: ['message'] })

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
  }

  const data = parsed.data
  const company = data.company?.trim()
  const brief = hasBrief(data.brief) ? { ...data.brief, tasks: [...new Set(data.brief.tasks)], solutions: [...new Set(data.brief.solutions)], systems: [...new Set(data.brief.systems)] } : undefined
  const message = data.message.trim()
  await addInbox({
    name: data.name,
    company: company || '',
    email: data.email,
    phone: data.phone,
    message,
    locale: data.locale || 'uz',
    ...(brief ? { brief } : {}),
  })

  if (!token || !chatId) {
    return NextResponse.json({ ok: true })
  }
  const text = [
    '<b>Yangi xabar</b>',
    `Til: ${escapeHtml(data.locale || 'uz')}`,
    '',
    `<b>Ism:</b> ${escapeHtml(data.name)}`,
    company ? `<b>Kompaniya:</b> ${escapeHtml(company)}` : null,
    `<b>Email:</b> ${escapeHtml(data.email)}`,
    `<b>Telefon:</b> ${escapeHtml(data.phone)}`,
    ...(brief ? ['', '<b>Loyiha brifi</b>', ...briefLines(brief, 'uz').map(([k, v]) => `<b>${escapeHtml(k)}:</b> ${escapeHtml(v)}`)] : []),
    ...(message ? ['', `<b>Xabar:</b>`, escapeHtml(message)] : []),
  ]
    .filter(Boolean)
    .join('\n')

  const telegramRes = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    },
  )

  const telegramJson = await telegramRes.json().catch(() => null)
  if (!telegramRes.ok || !telegramJson?.ok) {
    console.error('Telegram send failed', telegramJson)
  }

  return NextResponse.json({ ok: true })
}

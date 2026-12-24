import { L, tx, type Localized } from '@/data/site'
import type { Locale } from '@/lib/i18n'

// Content for the project brief builder on the contact page.
// Edit the lists below to change what visitors can pick; ids are stored with each message.

export type BriefOption = { id: string; title: Localized; text?: Localized }
export type BriefTask = BriefOption & { suggests: readonly SolutionId[] }

export const SOLUTIONS = [
  { id: 'utility-network', title: L('Utility Network', 'Utility Network', 'Utility Network'), text: L('Gaz, suv va elektr tarmoqlarining ArcGIS modeli', 'Модель газовых, водных и электросетей в ArcGIS', 'ArcGIS model of gas, water and power networks') },
  { id: 'digital-twin', title: L('Raqamli egizak', 'Цифровой двойник', 'Digital twin'), text: L('Shahar yoki obyektning 3D raqamli nusxasi', '3D-копия города или объекта', '3D digital replica of a city or site') },
  { id: 'gis-app', title: L('GIS ilova', 'ГИС-приложение', 'GIS application'), text: L('Vazifangiz uchun maxsus GIS dastur', 'Специальное ГИС-приложение под задачу', 'A custom GIS application for your workflow') },
  { id: 'geoai', title: L('GeoAI tahlil', 'Геопространственный ИИ', 'GeoAI analytics'), text: L('Tasvir va ma’lumotlarni sun’iy intellekt bilan tahlil qilish', 'Анализ снимков и данных с помощью ИИ', 'AI analysis of imagery and spatial data') },
  { id: 'web-portal', title: L('Veb-portal', 'Веб-портал', 'Web portal'), text: L('Xaritalar va qatlamlar ochiladigan sayt', 'Сайт с картами и слоями', 'A site where maps and layers open') },
  { id: 'dashboards', title: L('Dashboardlar', 'Дашборды', 'Dashboards'), text: L('Ko‘rsatkichlarni xarita bilan kuzatish paneli', 'Панель показателей с картой', 'Map-driven KPI panels') },
  { id: 'field-mobile', title: L('Mobil ilova va CRM', 'Мобильное приложение и CRM', 'Mobile app & CRM'), text: L('Dala xodimlari uchun ilova va boshqaruv tizimi', 'Приложение и система учёта для полевых сотрудников', 'Field staff app with a back-office system') },
  { id: 'spatial-ux', title: L('Fazoviy UX/UI', 'Пространственный UX/UI', 'Spatial UX/UI'), text: L('Xarita interfeyslari dizayni', 'Дизайн картографических интерфейсов', 'Design of map-based interfaces') },
  { id: 'esri-consulting', title: L('ESRI konsalting', 'Консалтинг по ESRI', 'ESRI consulting'), text: L('ArcGIS arxitekturasi va texnik yechim tanlash', 'Архитектура ArcGIS и выбор технического решения', 'ArcGIS architecture and technical design') },
  { id: 'deployment', title: L('GIS joriy etish', 'Внедрение ГИС', 'GIS deployment'), text: L('Serverga o‘rnatish, sozlash va o‘qitish', 'Установка, настройка и обучение', 'Installation, configuration and training') },
] as const satisfies readonly BriefOption[]

export type SolutionId = (typeof SOLUTIONS)[number]['id']

export const TASKS = [
  { id: 'utility', title: L('Kommunal tarmoqlarni raqamlashtirish', 'Цифровизация инженерных сетей', 'Digitise utility networks'), text: L('Gaz, suv, elektr yoki issiqlik tarmoqlari', 'Газ, вода, электричество или тепло', 'Gas, water, power or heating networks'), suggests: ['utility-network', 'field-mobile', 'dashboards'] },
  { id: 'twin', title: L('Shahar yoki obyekt raqamli egizagi', 'Цифровой двойник города или объекта', 'Digital twin of a city or site'), text: L('3D model, rejalashtirish va monitoring', '3D-модель, планирование и мониторинг', '3D model, planning and monitoring'), suggests: ['digital-twin', 'web-portal', 'spatial-ux'] },
  { id: 'agro', title: L('Ekin va suv monitoringi', 'Мониторинг посевов и воды', 'Crop and water monitoring'), text: L('Sun’iy yo‘ldosh, evapotranspiratsiya, hosildorlik', 'Спутник, эвапотранспирация, урожайность', 'Satellite, evapotranspiration, yield'), suggests: ['geoai', 'web-portal', 'dashboards'] },
  { id: 'field', title: L('Dala xodimlari ishini boshqarish', 'Управление полевыми сотрудниками', 'Manage field teams'), text: L('Topshiriqlar, GPS va dala ma’lumotlarini yig‘ish', 'Задания, GPS и сбор полевых данных', 'Assignments, GPS and field data collection'), suggests: ['field-mobile', 'dashboards', 'gis-app'] },
  { id: 'energy', title: L('Energetika obyektlari va quyosh panellari', 'Энергообъекты и солнечные панели', 'Energy sites and solar panels'), text: L('Joy tanlash, salohiyat va ishlashni kuzatish', 'Выбор площадок, потенциал и мониторинг работы', 'Site selection, potential and performance tracking'), suggests: ['geoai', 'web-portal', 'dashboards'] },
  { id: 'portal', title: L('Geoportal yoki ochiq ma’lumotlar sayti', 'Геопортал или сайт открытых данных', 'Geoportal or open data site'), text: L('Xaritalarni xodimlar yoki aholiga ochish', 'Открыть карты сотрудникам или жителям', 'Publish maps to staff or the public'), suggests: ['web-portal', 'spatial-ux', 'gis-app'] },
  { id: 'esri', title: L('Mavjud ArcGIS tizimini rivojlantirish', 'Развитие существующей ArcGIS', 'Extend an existing ArcGIS setup'), text: L('Audit, yangilash, integratsiya', 'Аудит, обновление, интеграция', 'Audit, upgrade, integration'), suggests: ['esri-consulting', 'deployment', 'gis-app'] },
  { id: 'new-gis', title: L('GIS tizimini noldan joriy etish', 'Внедрение ГИС с нуля', 'Launch a GIS from scratch'), text: L('Ma’lumotlar bazasi, server va foydalanuvchilar', 'База данных, сервер и пользователи', 'Database, server and users'), suggests: ['deployment', 'esri-consulting', 'gis-app'] },
] as const satisfies readonly BriefTask[]

export type TaskId = (typeof TASKS)[number]['id']

export const SCALES = [
  { id: 'site', title: L('Bitta obyekt', 'Один объект', 'Single site') },
  { id: 'city', title: L('Shahar yoki tuman', 'Город или район', 'City or district') },
  { id: 'region', title: L('Viloyat', 'Область', 'Region') },
  { id: 'country', title: L('Respublika', 'Вся страна', 'Nationwide') },
] as const satisfies readonly BriefOption[]

export const USERS = [
  { id: 'u10', title: L('10 tagacha', 'До 10', 'Up to 10') },
  { id: 'u50', title: L('10–50', '10–50', '10–50') },
  { id: 'u200', title: L('50–200', '50–200', '50–200') },
  { id: 'u200plus', title: L('200 dan ortiq', 'Более 200', '200+') },
] as const satisfies readonly BriefOption[]

export const TIMELINES = [
  { id: 't3', title: L('3 oygacha', 'До 3 месяцев', 'Up to 3 months') },
  { id: 't6', title: L('3–6 oy', '3–6 месяцев', '3–6 months') },
  { id: 't12', title: L('6–12 oy', '6–12 месяцев', '6–12 months') },
  { id: 'unknown', title: L('Hali aniq emas', 'Пока не ясно', 'Not sure yet') },
] as const satisfies readonly BriefOption[]

export const SYSTEMS = [
  { id: 'arcgis-enterprise', title: L('ArcGIS Enterprise', 'ArcGIS Enterprise', 'ArcGIS Enterprise') },
  { id: 'arcgis-online', title: L('ArcGIS Online', 'ArcGIS Online', 'ArcGIS Online') },
  { id: 'other-gis', title: L('Boshqa GIS dastur', 'Другая ГИС', 'Other GIS software') },
  { id: 'spreadsheets', title: L('Excel yoki qog‘oz', 'Excel или бумага', 'Spreadsheets or paper') },
  { id: 'none', title: L('Hech narsa yo‘q', 'Ничего нет', 'Nothing yet') },
] as const satisfies readonly BriefOption[]

const ids = <T extends readonly { id: string }[]>(list: T) => list.map((o) => o.id) as unknown as [T[number]['id'], ...T[number]['id'][]]

export const BRIEF_IDS = {
  tasks: ids(TASKS),
  solutions: ids(SOLUTIONS),
  scale: ids(SCALES),
  users: ids(USERS),
  timeline: ids(TIMELINES),
  systems: ids(SYSTEMS),
}

export type Brief = {
  tasks: string[]
  solutions: string[]
  scale?: string
  users?: string
  timeline?: string
  systems: string[]
}

export const emptyBrief = (): Brief => ({ tasks: [], solutions: [], systems: [] })

export const briefCopy = {
  uz: {
    steps: ['Vazifa', 'Yechim', 'Loyiha', 'Aloqa'],
    taskTitle: 'Qanday masalani hal qilmoqchisiz?',
    taskHint: 'Bir nechtasini tanlash mumkin.',
    solutionTitle: 'Qaysi yechimlar kerak bo‘ladi?',
    solutionHint: 'Vazifangizga mos yechimlarni belgilab qo‘ydik. Keraksizini olib tashlang yoki boshqasini qo‘shing.',
    recommended: 'Vazifangizga mos',
    others: 'Boshqa yechimlar',
    layers: 'Loyiha qatlamlari',
    picked: (n: number) => (n ? `${n} ta tanlandi` : ''),
    answered: (n: number, total: number) => (n ? `${n} / ${total} javob` : ''),
    detailsTitle: 'Loyiha haqida qisqacha',
    detailsHint: 'Bilmasangiz, o‘tkazib yuboring.',
    scale: 'Hudud',
    users: 'Foydalanuvchilar soni',
    timeline: 'Muddat',
    systems: 'Hozir nimadan foydalanasiz?',
    contactTitle: 'Siz bilan qanday bog‘lanamiz?',
    summary: 'Tanlovingiz',
    edit: 'O‘zgartirish',
    next: 'Davom etish',
    back: 'Ortga',
    skip: 'Faqat xabar yozmoqchiman',
    useBuilder: 'Yechim tanlash konstruktori',
    messageOptional: 'Qo‘shimcha izoh',
    pickTask: 'Kamida bitta vazifani tanlang yoki xabar yozing.',
    stepOf: (n: number, total: number) => `${n}-qadam, jami ${total}`,
  },
  ru: {
    steps: ['Задача', 'Решение', 'Проект', 'Контакты'],
    taskTitle: 'Какую задачу вы хотите решить?',
    taskHint: 'Можно выбрать несколько.',
    solutionTitle: 'Какие решения понадобятся?',
    solutionHint: 'Мы отметили решения под вашу задачу. Снимите лишнее или добавьте другое.',
    recommended: 'Подходят к вашей задаче',
    others: 'Другие решения',
    layers: 'Слои проекта',
    picked: (n: number) => (n ? `Выбрано: ${n}` : ''),
    answered: (n: number, total: number) => (n ? `Ответов: ${n} из ${total}` : ''),
    detailsTitle: 'Коротко о проекте',
    detailsHint: 'Если не знаете — пропустите.',
    scale: 'Территория',
    users: 'Число пользователей',
    timeline: 'Сроки',
    systems: 'Что используете сейчас?',
    contactTitle: 'Как с вами связаться?',
    summary: 'Ваш выбор',
    edit: 'Изменить',
    next: 'Далее',
    back: 'Назад',
    skip: 'Хочу просто написать сообщение',
    useBuilder: 'Конструктор решений',
    messageOptional: 'Дополнительный комментарий',
    pickTask: 'Выберите хотя бы одну задачу или напишите сообщение.',
    stepOf: (n: number, total: number) => `Шаг ${n} из ${total}`,
  },
  en: {
    steps: ['Task', 'Solution', 'Project', 'Contact'],
    taskTitle: 'What do you need to solve?',
    taskHint: 'Pick as many as apply.',
    solutionTitle: 'Which solutions will you need?',
    solutionHint: 'We ticked the solutions that fit your task. Untick any you don’t need or add others.',
    recommended: 'Fits your task',
    others: 'Other solutions',
    layers: 'Project layers',
    picked: (n: number) => (n ? `${n} selected` : ''),
    answered: (n: number, total: number) => (n ? `${n} of ${total} answered` : ''),
    detailsTitle: 'A little about the project',
    detailsHint: 'Skip anything you are unsure about.',
    scale: 'Area',
    users: 'Number of users',
    timeline: 'Timeline',
    systems: 'What do you use today?',
    contactTitle: 'How can we reach you?',
    summary: 'Your selection',
    edit: 'Edit',
    next: 'Continue',
    back: 'Back',
    skip: 'I just want to write a message',
    useBuilder: 'Solution builder',
    messageOptional: 'Additional notes',
    pickTask: 'Pick at least one task or write a message.',
    stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
  },
} satisfies Record<Locale, unknown>

const titleOf = (list: readonly BriefOption[], id: string | undefined, locale: Locale) =>
  id ? tx(list.find((o) => o.id === id)?.title ?? L(id, id, id), locale) : ''

export function suggestedSolutions(tasks: readonly string[]): SolutionId[] {
  const out = new Set<SolutionId>()
  for (const t of TASKS) if (tasks.includes(t.id)) t.suggests.forEach((s) => out.add(s))
  return [...out]
}

export function hasBrief(brief: Brief | undefined): brief is Brief {
  return !!brief && (brief.tasks.length > 0 || brief.solutions.length > 0 || !!brief.scale || !!brief.users || !!brief.timeline || brief.systems.length > 0)
}

// Human-readable lines (label, value) for the summary, Telegram and the admin inbox.
export function briefLines(brief: Brief, locale: Locale): [string, string][] {
  const c = briefCopy[locale]
  const many = (list: readonly BriefOption[], values: readonly string[]) => values.map((v) => titleOf(list, v, locale)).join(', ')
  const rows: [string, string][] = [
    [c.steps[0], many(TASKS, brief.tasks)],
    [c.steps[1], many(SOLUTIONS, brief.solutions)],
    [c.scale, titleOf(SCALES, brief.scale, locale)],
    [c.users, titleOf(USERS, brief.users, locale)],
    [c.timeline, titleOf(TIMELINES, brief.timeline, locale)],
    [c.systems, many(SYSTEMS, brief.systems)],
  ]
  return rows.filter(([, v]) => v)
}

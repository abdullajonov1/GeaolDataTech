import { L } from '@/data/site'
import type { ServicePage } from './types'

export const consultingPage: ServicePage = {
  slug: 'consulting',
  seo: {
    title: L('GIS konsalting va GIS audit', 'ГИС-консалтинг и аудит ГИС', 'GIS Consulting and GIS Audit'),
    description: L(
      'Toshkentda GIS konsalting va GIS audit: strategiya, ma’lumotlar auditi, migratsiya, arxitektura va xavfsizlik bo‘yicha ekspertiza davlat va biznes uchun.',
      'ГИС-консалтинг и аудит ГИС в Ташкенте: стратегия, аудит данных, миграция, архитектура и безопасность для госорганов и бизнеса Узбекистана.',
      'GIS consulting and GIS audit in Tashkent, Uzbekistan: strategy, data audits, migration, architecture and security expertise for government and business.'
    ),
  },
  intro: [
    L(
      'GIS konsalting tashkilotga geoaxborot tizimlarini to‘g‘ri tanlash, qurish va rivojlantirishda yordam beradi. U davlat organlari va O‘zbekistondagi korxonalar uchun mos, ayniqsa tizim allaqachon mavjud, ammo ma’lumotlar tarqoq, jarayonlar sekin yoki keyingi qadam noaniq bo‘lsa. GIS audit esa joriy holatni xolis baholaydi. Natijada qarorlar taxminlarga emas, aniq faktlarga tayanadi.',
      'ГИС-консалтинг помогает организации правильно выбирать, строить и развивать геоинформационные системы. Он подходит государственным органам и предприятиям Узбекистана, особенно когда система уже есть, но данные разрознены, процессы медленные или неясен следующий шаг. Аудит ГИС даёт объективную оценку текущего состояния. В итоге решения принимаются на основе фактов, а не предположений.',
      'GIS consulting helps an organisation choose, build and evolve its geospatial systems with confidence. It suits government bodies and companies in Uzbekistan, especially when a system already exists but data is scattered, processes are slow or the next step is unclear. A GIS audit gives an objective view of where you stand. As a result, decisions rest on facts rather than assumptions.'
    ),
    L(
      'GeoAIData Tech mavjud tizim, ma’lumotlar va jarayonlarni o‘rganadi, so‘ng aniq tavsiyalar beradi. Siz ustuvorliklar bilan yo‘l xaritasini, arxitektura taklifini va xavfsizlik bo‘yicha xulosalarni olasiz, kerak bo‘lsa loyihani amalga oshirishda ham ishtirok etamiz. Barcha topilmalar oddiy va tushunarli tilda, rahbariyat va texnik mutaxassislar uchun alohida bayon etiladi.',
      'GeoAIData Tech изучает существующую систему, данные и процессы, а затем даёт конкретные рекомендации. Вы получаете дорожную карту с приоритетами, предложение по архитектуре и выводы по безопасности, а при необходимости мы участвуем и в реализации проекта. Все выводы излагаются понятным языком, отдельно для руководства и технических специалистов.',
      'GeoAIData Tech reviews your existing system, data and processes, then gives concrete recommendations. You receive a prioritised roadmap, an architecture proposal and security findings, and when needed we can also help carry the work through to implementation. All findings are written in plain language, separately for management and for technical staff.'
    ),
  ],
  deliverables: [
    {
      title: L('GIS strategiyasi va yo‘l xaritasi', 'ГИС-стратегия и дорожная карта', 'GIS strategy and roadmap'),
      text: L(
        'Maqsadlar, ustuvorliklar va bosqichlar bo‘yicha hujjat, u GIS rivojlanishini biznes yoki idoraviy vazifalarga bog‘laydi.',
        'Документ с целями, приоритетами и этапами, связывающий развитие ГИС с задачами бизнеса или ведомства.',
        'A document of goals, priorities and stages that ties GIS development to your business or agency objectives.'
      ),
    },
    {
      title: L('Ma’lumotlar va tizim auditi', 'Аудит данных и системы', 'Data and system audit'),
      text: L(
        'Qatlamlar sifati, to‘liqligi, tuzilmasi va mavjud dasturiy ta’minot holati baholanadi, muammolar ro‘yxati beriladi.',
        'Оценка качества, полноты и структуры слоёв, а также состояния используемого ПО, со списком выявленных проблем.',
        'Assessment of layer quality, completeness and structure plus the state of current software, with a list of findings.'
      ),
    },
    {
      title: L('Migratsiya va arxitektura rejasi', 'План миграции и архитектуры', 'Migration and architecture plan'),
      text: L(
        'Yangi platformaga o‘tish yoki tizimni qayta qurish bo‘yicha texnik reja, xatarlar va bosqichlar bilan.',
        'Технический план перехода на новую платформу или перестройки системы с учётом рисков и этапов.',
        'A technical plan for moving to a new platform or restructuring your system, covering risks and stages.'
      ),
    },
    {
      title: L('Xavfsizlik tekshiruvi', 'Проверка безопасности', 'Security review'),
      text: L(
        'Kirish huquqlari, ma’lumotlarni saqlash va uzatish tekshiriladi, kuchsiz joylar va tuzatish choralari bayon etiladi.',
        'Проверяются права доступа, хранение и передача данных; описываются слабые места и меры по их устранению.',
        'Access rights, data storage and transfer are reviewed, with weak points and remediation steps described.'
      ),
    },
  ],
  faq: [
    {
      q: L('GIS konsalting narxi nimaga bog‘liq?', 'От чего зависит стоимость ГИС-консалтинга?', 'What affects the cost of GIS consulting?'),
      a: L(
        'Narx tizim kattaligi, ma’lumotlar hajmi, tekshiriladigan yo‘nalishlar soni va hujjatlar chuqurligiga bog‘liq. Dastlabki muhokamadan so‘ng ish hajmini va natijalarni aniq belgilaymiz.',
        'Стоимость зависит от масштаба системы, объёма данных, числа проверяемых направлений и глубины документации. После первой беседы мы чётко определяем объём работ и результаты.',
        'Cost depends on the size of the system, the volume of data, how many areas are reviewed and how detailed the documentation must be. After an initial discussion we define the scope and outputs clearly.'
      ),
    },
    {
      q: L('GIS audit mavjud tizimlarimiz ishiga xalaqit beradimi?', 'Помешает ли аудит ГИС работе наших действующих систем?', 'Will a GIS audit disrupt our existing systems?'),
      a: L(
        'Yo‘q. Audit asosan tahlil va suhbatlarga tayanadi, ish tizimiga o‘zgartirish kiritilmaydi. Ma’lumotlarning nusxasi yoki cheklangan kirish yetarli bo‘ladi.',
        'Нет. Аудит опирается в основном на анализ и интервью и не вносит изменений в рабочую систему. Достаточно копии данных или ограниченного доступа.',
        'No. An audit relies mainly on analysis and interviews and makes no changes to your live system. A copy of the data or limited access is usually enough.'
      ),
    },
    {
      q: L('Ma’lumotlarimiz va kirish huquqlari qanday himoyalanadi?', 'Как защищены наши данные и доступы?', 'How are our data and access credentials protected?'),
      a: L(
        'Biz faqat kerakli minimal kirishni so‘raymiz, uni siz istalgan vaqtda bekor qilishingiz mumkin. Maxfiy ma’lumotlar kelishuv doirasida qayta ishlanadi va uchinchi shaxslarga berilmaydi.',
        'Мы запрашиваем только минимально необходимый доступ, который вы можете отозвать в любой момент. Конфиденциальные данные обрабатываются в рамках соглашения и не передаются третьим лицам.',
        'We request only the minimum access needed, and you can withdraw it whenever you choose. Confidential data is handled under an agreement and is never passed to third parties.'
      ),
    },
  ],
  related: ['gis-systems', 'arcgis', 'geoportals'],
}

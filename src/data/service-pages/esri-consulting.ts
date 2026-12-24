import { L } from '@/data/site'
import type { ServicePage } from './types'

export const esriConsultingPage: ServicePage = {
  slug: 'esri-consulting',
  seo: {
    title: L('ESRI va ArcGIS bo‘yicha texnik konsalting', 'Консалтинг по техническим решениям ESRI', 'Esri and ArcGIS Technical Consulting'),
    description: L(
      'ArcGIS arxitekturasini loyihalash, mahsulot va litsenziya tanlovi, mavjud tizim auditi va GIS rivojlanish rejasi bo‘yicha maslahat.',
      'Проектирование архитектуры ArcGIS, подбор продуктов и лицензий, аудит существующей системы и план развития ГИС.',
      'ArcGIS architecture design, product and licence selection, audits of existing systems and a GIS development roadmap.'
    ),
  },
  intro: [
    L(
      'ArcGIS Enterprise, ArcGIS Online, ArcGIS Pro, Utility Network, Field Maps — Esri oilasida o‘nlab mahsulot va litsenziya turi bor. Noto‘g‘ri tanlangan tarkib ortiqcha xarajatga, sekin ishlaydigan serverlarga yoki keyinchalik qimmatga tushadigan qayta qurishga olib keladi. ESRI bo‘yicha texnik konsalting tizimni qurishdan oldin to‘g‘ri yo‘lni tanlashga yordam beradi.',
      'ArcGIS Enterprise, ArcGIS Online, ArcGIS Pro, Utility Network, Field Maps — в семействе Esri десятки продуктов и типов лицензий. Неверно подобранный состав оборачивается лишними расходами, медленными серверами или дорогой перестройкой в будущем. Технический консалтинг по ESRI помогает выбрать правильный путь ещё до того, как система будет построена.',
      'ArcGIS Enterprise, ArcGIS Online, ArcGIS Pro, Utility Network, Field Maps: the Esri family has dozens of products and licence types. The wrong mix leads to wasted spend, slow servers or an expensive rebuild later. Esri technical consulting helps you choose the right path before the system is built.'
    ),
    L(
      'GeoAIData Tech vazifalaringiz, foydalanuvchilar soni, ma’lumotlar hajmi va xavfsizlik talablarini o‘rganadi, mavjud tizim bo‘lsa uni audit qiladi. Natijada sizga arxitektura sxemasi, kerakli mahsulot va litsenziyalar ro‘yxati, server talablari va bosqichma-bosqich rivojlanish rejasi tushunarli tilda yozilgan hujjat ko‘rinishida topshiriladi. Bu hujjat bilan ichki jamoa ham, har qanday pudratchi ham ishlay oladi.',
      'GeoAIData Tech изучает ваши задачи, число пользователей, объёмы данных и требования безопасности, а при наличии действующей системы проводит её аудит. Вы получаете схему архитектуры, перечень нужных продуктов и лицензий, требования к серверам и поэтапный план развития — в документе, написанном понятным языком. С ним может работать как ваша команда, так и любой подрядчик.',
      'GeoAIData Tech studies your goals, user numbers, data volumes and security requirements, and audits your current system if you have one. You receive an architecture diagram, the list of products and licences you need, server requirements and a staged roadmap, written up in plain language. Your own team or any contractor can work from that document.'
    ),
  ],
  deliverables: [
    {
      title: L('Arxitektura sxemasi', 'Схема архитектуры', 'Architecture design'),
      text: L(
        'Serverlar, portal, ma’lumotlar bazasi va integratsiyalar qanday bog‘lanishini ko‘rsatuvchi aniq sxema.',
        'Понятная схема того, как связаны серверы, портал, базы данных и интеграции.',
        'A clear diagram of how servers, the portal, databases and integrations fit together.'
      ),
    },
    {
      title: L('Mahsulot va litsenziya tavsiyasi', 'Рекомендация по продуктам и лицензиям', 'Product and licence plan'),
      text: L(
        'Qaysi ArcGIS mahsulotlari va nechta litsenziya kerakligi, ortiqcha xarajatsiz.',
        'Какие продукты ArcGIS и сколько лицензий действительно нужны — без лишних расходов.',
        'Which ArcGIS products and how many licences you actually need, without overspend.'
      ),
    },
    {
      title: L('Tizim auditi', 'Аудит системы', 'System audit'),
      text: L(
        'Mavjud GIS’ning unumdorligi, xavfsizligi va ma’lumot sifati tekshiriladi, muammolar ustuvorlik bo‘yicha saralanadi.',
        'Проверка производительности, безопасности и качества данных действующей ГИС с приоритизацией проблем.',
        'A review of your current GIS for performance, security and data quality, with problems ranked by priority.'
      ),
    },
    {
      title: L('Rivojlanish rejasi', 'План развития', 'Development roadmap'),
      text: L(
        'Tizimni bosqichma-bosqich qurish yoki yangilash rejasi: ish hajmi, ketma-ketlik va xavflar.',
        'Поэтапный план построения или обновления системы: объём работ, очерёдность и риски.',
        'A staged plan to build or upgrade the system, covering scope, sequence and risks.'
      ),
    },
  ],
  faq: [
    {
      q: L('ArcGIS Online yoki ArcGIS Enterprise — qaysi biri bizga mos?', 'ArcGIS Online или ArcGIS Enterprise — что нам подходит?', 'ArcGIS Online or ArcGIS Enterprise — which suits us?'),
      a: L(
        'Bu ma’lumotlar qayerda saqlanishi shartligiga, foydalanuvchilar soniga va integratsiyalarga bog‘liq. Talablaringizni ko‘rib chiqib, har bir variantning afzallik va kamchiliklarini aniq taqqoslab beramiz.',
        'Это зависит от того, где должны храниться данные, сколько пользователей и какие нужны интеграции. Мы разбираем ваши требования и наглядно сравниваем плюсы и минусы каждого варианта.',
        'It depends on where your data must be stored, how many users you have and what integrations you need. We review your requirements and lay out the pros and cons of each option side by side.'
      ),
    },
    {
      q: L('Konsaltingdan keyin joriy etishni ham bajarasizmi?', 'Выполняете ли вы внедрение после консалтинга?', 'Do you also carry out the implementation?'),
      a: L(
        'Ha, xohlasangiz rejani o‘zimiz amalga oshiramiz. Lekin hujjat mustaqil yozilgan, uni ichki jamoangiz yoki boshqa pudratchi bilan ham bajarishingiz mumkin.',
        'Да, при желании реализуем план сами. Но документ самодостаточен, и его можно выполнить силами вашей команды или другого подрядчика.',
        'Yes, we can deliver the plan if you want us to. The document stands on its own, though, so your team or another contractor can carry it out.'
      ),
    },
    {
      q: L('Audit qancha vaqt oladi?', 'Сколько длится аудит?', 'How long does an audit take?'),
      a: L(
        'Vaqt tizim hajmiga bog‘liq. Avval qamrovni kelishib olamiz va audit boshlanishidan oldin aniq muddatni aytamiz.',
        'Срок зависит от масштаба системы. Сначала согласуем объём и называем точный срок ещё до начала аудита.',
        'It depends on the size of the system. We agree the scope first and give you a firm timeline before the audit starts.'
      ),
    },
  ],
  related: ['gis-deployment', 'utility-network', 'geoai'],
}

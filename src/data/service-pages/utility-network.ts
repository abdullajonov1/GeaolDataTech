import { L } from '@/data/site'
import type { ServicePage } from './types'

export const utilityNetworkPage: ServicePage = {
  slug: 'utility-network',
  seo: {
    title: L('ArcGIS Utility Network — kommunal tarmoqlar', 'ArcGIS Utility Network для коммунальных сетей', 'ArcGIS Utility Network for Utilities'),
    description: L(
      'Gaz, suv, elektr va issiqlik tarmoqlarini ArcGIS Utility Network’ga o‘tkazish: ma’lumot modeli, migratsiya, trassirovka va dala ilovalari.',
      'Внедрение ArcGIS Utility Network для газовых, водопроводных, электрических и тепловых сетей: модель данных, миграция, трассировка.',
      'ArcGIS Utility Network implementation for gas, water, power and heating networks: data model, migration, tracing and field apps.'
    ),
  },
  intro: [
    L(
      'Ko‘p kommunal korxonalarda tarmoq hali ham qog‘oz sxemalar, CAD fayllar va alohida jadvallarda saqlanadi. ArcGIS Utility Network esa quvurlar, kabellar, zadvijkalar, transformatorlar va hisoblagichlarni bir-biriga ulangan yagona model sifatida yuritadi. Bu gaz, suv, elektr va issiqlik ta’minoti korxonalariga avariyani tez lokalizatsiya qilish, ta’mirni rejalashtirish va tarmoq holatini ishonchli hisobga olish imkonini beradi.',
      'Во многих коммунальных предприятиях сеть до сих пор хранится в бумажных схемах, CAD-файлах и разрозненных таблицах. ArcGIS Utility Network ведёт трубы, кабели, задвижки, трансформаторы и счётчики как единую связанную модель. Газовые, водопроводные, электро- и теплоснабжающие предприятия быстрее локализуют аварии, планируют ремонты и надёжно учитывают состояние сети.',
      'Many utilities still keep their network in paper schematics, CAD files and scattered spreadsheets. ArcGIS Utility Network manages pipes, cables, valves, transformers and meters as one connected model. Gas, water, power and heating utilities can isolate outages faster, plan repairs and keep a reliable record of network condition.'
    ),
    L(
      'GeoAIData Tech tarmoq turingiz uchun ma’lumot modelini moslaydi, eski sxema va fayllarni tozalab, topologik xatolarni tuzatgan holda yangi modelga ko‘chiradi. Shundan so‘ng trassirovka, ulanishlarni tekshirish va tahrirlash qoidalarini sozlaymiz, dala brigadalari uchun mobil ilova tayyorlaymiz. Natijada dispetcher, muhandis va brigada bitta, doim dolzarb tarmoq bilan ishlaydi.',
      'GeoAIData Tech адаптирует модель данных под ваш тип сети, очищает старые схемы и файлы и переносит их в новую модель с исправлением топологических ошибок. Затем настраиваем трассировку, проверку связности и правила редактирования, а для полевых бригад готовим мобильное приложение. В итоге диспетчер, инженер и бригада работают с одной, всегда актуальной сетью.',
      'GeoAIData Tech adapts the data model to your network type, cleans up old schematics and files and migrates them into the new model while fixing topology errors. We then configure tracing, connectivity checks and editing rules, and prepare a mobile app for field crews. Dispatchers, engineers and crews end up working from one network that is always current.'
    ),
  ],
  deliverables: [
    {
      title: L('Moslashtirilgan tarmoq modeli', 'Адаптированная модель сети', 'Tailored network model'),
      text: L(
        'Gaz, suv, elektr yoki issiqlik tarmog‘ingiz uchun sozlangan Utility Network ma’lumot modeli va qoidalari.',
        'Модель данных и правила Utility Network, настроенные под вашу газовую, водопроводную, электро- или тепловую сеть.',
        'A Utility Network data model and rule set configured for your gas, water, power or heating network.'
      ),
    },
    {
      title: L('Ma’lumotlar migratsiyasi', 'Миграция данных', 'Data migration'),
      text: L(
        'Eski CAD, shp va jadval ma’lumotlari tozalanib, topologik xatolari tuzatilgan holda yangi modelga ko‘chiriladi.',
        'Старые данные CAD, shp и таблиц очищаются и переносятся в новую модель с исправленной топологией.',
        'Legacy CAD, shapefile and spreadsheet data is cleaned and moved into the new model with its topology fixed.'
      ),
    },
    {
      title: L('Trassirovka va tahlil', 'Трассировка и анализ', 'Tracing and analysis'),
      text: L(
        'Avariyada o‘chiriladigan hudud, yopiladigan zadvijkalar va ta’sirlangan iste’molchilar bir necha soniyada aniqlanadi.',
        'Зона отключения при аварии, перекрываемые задвижки и затронутые потребители определяются за секунды.',
        'The outage area, the valves to close and the affected customers are identified within seconds.'
      ),
    },
    {
      title: L('Dala brigadalari ilovasi', 'Приложение для полевых бригад', 'Field crew app'),
      text: L(
        'Brigadalar tarmoqni planshetda ko‘radi, nosozlikni qayd etadi va o‘zgarishlarni joyidan yuboradi.',
        'Бригады видят сеть на планшете, фиксируют неисправности и отправляют изменения прямо с объекта.',
        'Crews view the network on a tablet, log faults and send changes straight from site.'
      ),
    },
  ],
  faq: [
    {
      q: L('Bizda tarmoq faqat qog‘oz va CAD’da bo‘lsa-chi?', 'Что если наша сеть есть только на бумаге и в CAD?', 'What if our network only exists on paper and in CAD?'),
      a: L(
        'Bu ko‘p uchraydigan holat. Sxemalarni raqamlashtiramiz, CAD fayllarni koordinatalarga bog‘laymiz va kerak bo‘lsa dala tekshiruvi bilan to‘ldiramiz. Ish ustuvor hududdan boshlanadi, shunda natija tez ko‘rinadi.',
        'Это частая ситуация. Мы оцифровываем схемы, привязываем CAD-файлы к координатам и при необходимости дополняем данные полевым обследованием. Начинаем с приоритетного участка, чтобы результат был виден быстро.',
        'That is a common starting point. We digitise the schematics, georeference the CAD files and, where needed, add field verification. Work starts with a priority area so results show up quickly.'
      ),
    },
    {
      q: L('Utility Network ArcGIS’ning qaysi mahsulotlarini talab qiladi?', 'Какие продукты ArcGIS нужны для Utility Network?', 'Which ArcGIS products does Utility Network need?'),
      a: L(
        'Odatda ArcGIS Enterprise, tahrirlash uchun ArcGIS Pro va dala ishlari uchun mobil ilovalar kerak bo‘ladi. Aniq tarkib foydalanuvchilar soni va vazifalarga bog‘liq, uni loyiha boshida birga hisoblab chiqamiz.',
        'Как правило, нужны ArcGIS Enterprise, ArcGIS Pro для редактирования и мобильные приложения для полевых работ. Точный состав зависит от числа пользователей и задач — мы рассчитываем его вместе в начале проекта.',
        'You typically need ArcGIS Enterprise, ArcGIS Pro for editing and mobile apps for field work. The exact set depends on your users and tasks, and we work it out with you at the start of the project.'
      ),
    },
    {
      q: L('Joriy etish ishimizni to‘xtatib qo‘yadimi?', 'Остановит ли внедрение нашу работу?', 'Will the rollout disrupt our operations?'),
      a: L(
        'Yo‘q. Yangi model eski tizim bilan parallel quriladi va sinovdan o‘tkaziladi. O‘tish bosqichma-bosqich, tuman yoki tarmoq qismi bo‘yicha amalga oshiriladi.',
        'Нет. Новая модель строится и тестируется параллельно со старой системой, а переход проходит поэтапно — по районам или участкам сети.',
        'No. The new model is built and tested alongside the old system, and the switchover happens in stages, district by district or section by section.'
      ),
    },
  ],
  related: ['gis-deployment', 'gis-apps', 'digital-twin'],
}

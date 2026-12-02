import { L } from '@/data/site'
import type { ServicePage } from './types'

export const webMapsPage: ServicePage = {
  slug: 'web-maps',
  seo: {
    title: L('Interaktiv xarita yaratish va veb-xarita', 'Разработка интерактивных карт', 'Interactive Web Map Development'),
    description: L(
      'Interaktiv xarita yaratish Toshkentda: sayt va ichki tizimlar uchun veb-xarita, qidiruv, filtrlash, geokodlash va marshrutlash. Biznes va idoralar uchun.',
      'Разработка интерактивных карт в Ташкенте: веб-карта для сайта и систем с поиском, фильтрами, геокодированием и маршрутами для бизнеса Узбекистана.',
      'Interactive web map development in Tashkent: maps for websites and internal systems with search, filtering, geocoding and routing for Uzbekistan businesses.'
    )
  },
  intro: [
    L(
      'Interaktiv xarita yaratish — bu ma’lumotni jadval va ro‘yxat o‘rniga ko‘rgazmali xaritada ko‘rsatish, foydalanuvchiga obyektlarni qidirish, filtrlash va bosib batafsil ko‘rish imkonini berishdir. Shunday qilib, murakkab ma’lumot bir qarashda tushunarli bo‘ladi. Bunday veb-xarita ochiq sayt yoki ichki xizmat uchun O‘zbekistondagi savdo, logistika, qurilish, turizm kompaniyalariga va davlat idoralariga mos keladi.',
      'Разработка интерактивных карт превращает таблицы и списки в наглядную карту, где пользователь ищет объекты, фильтрует их и открывает подробную информацию одним кликом. Такая веб-карта для сайта или внутреннего сервиса полезна торговым, логистическим, строительным и туристическим компаниям, а также госорганам Узбекистана, которым нужно показывать свои объекты и данные понятно и наглядно.',
      'Interactive web map development turns tables and lists into a clear map where users search, filter and open details with a single click. These maps are useful for retail, logistics, construction and tourism companies as well as government agencies in Uzbekistan, whether they appear on a public website or inside an internal service.'
    ),
    L(
      'GeoAIData Tech xaritani sizning ma’lumotlaringiz va brendingizga moslab loyihalaydi, uni saytingizga yoki tizimingizga joylaydi va jonli ma’lumot manbalariga ulaydi. Mijoz tez ishlaydigan, telefon va kompyuterda bir xil qulay xaritani oladi, jamoasi esa ma’lumotni dasturchi yordamisiz o‘zi yangilay oladi va xaritani vaqt o‘tishi bilan rivojlantirib, yangi funksiyalar qo‘shib boradi.',
      'GeoAIData Tech проектирует карту под ваши данные и фирменный стиль, встраивает её в сайт или систему и подключает к актуальным источникам данных. В итоге вы получаете быструю карту, одинаково удобную на телефоне и на компьютере, а ваша команда сама обновляет данные без обращения к разработчикам и может развивать карту дальше.',
      'GeoAIData Tech designs the map around your data and brand, embeds it into your website or system and connects it to live data sources. You get a fast map that works equally well on phones and desktops, and your team can keep the data up to date and extend the map later without calling a developer.'
    )
  ],
  deliverables: [
    {
      title: L('Jonli ma’lumotli xarita', 'Карта с данными в реальном времени', 'Live data map'),
      text: L(
        'Datchiklar, transport yoki ichki tizimlardan kelgan yangilanishlar xaritada deyarli bir zumda ko‘rinadi.',
        'Обновления от датчиков, транспорта или внутренних систем появляются на карте практически сразу.',
        'Updates from sensors, vehicles or internal systems appear on the map almost immediately.'
      )
    },
    {
      title: L('Qidiruv va filtrlash', 'Поиск и фильтрация', 'Search and filtering'),
      text: L(
        'Foydalanuvchi obyektlarni nom, manzil, toifa va boshqa xususiyatlar bo‘yicha tez topadi.',
        'Пользователь быстро находит объекты по названию, адресу, категории и другим признакам.',
        'Users quickly find objects by name, address, category and other attributes.'
      )
    },
    {
      title: L('Geokodlash va marshrutlash', 'Геокодирование и маршруты', 'Geocoding and routing'),
      text: L(
        'Manzillar koordinatalarga aylanadi, xarita esa nuqtalar orasidagi yo‘nalishlarni hisoblab beradi.',
        'Адреса преобразуются в координаты, а карта строит маршруты между точками.',
        'Addresses are converted to coordinates and the map calculates routes between points.'
      )
    },
    {
      title: L('Maxsus kartografiya dizayni', 'Авторский дизайн карты', 'Custom cartography design'),
      text: L(
        'Ranglar, belgilar va yozuvlar brendingizga va xarita vazifasiga moslab ishlab chiqiladi.',
        'Цвета, значки и подписи разрабатываются под ваш бренд и назначение карты.',
        'Colours, symbols and labels are designed to match your brand and the purpose of the map.'
      )
    }
  ],
  faq: [
    {
      q: L('Xarita narxi nimaga bog‘liq?', 'От чего зависит стоимость веб-карты?', 'What affects the cost of a web map?'),
      a: L(
        'Narx obyektlar va ma’lumot manbalari soniga, funksiyalarga (qidiruv, marshrut, jonli yangilanish) va dizayn murakkabligiga bog‘liq. Oddiy ko‘rsatkichli xarita va to‘liq tahliliy xizmat bir-biridan farq qiladi.',
        'Стоимость зависит от количества объектов и источников данных, набора функций (поиск, маршруты, живые обновления) и сложности дизайна. Простая карта с точками и полноценный аналитический сервис заметно отличаются по объёму работ.',
        'Cost depends on the number of objects and data sources, the functions required (search, routing, live updates) and design complexity. A simple map with markers and a full analytical service differ considerably in scope.'
      )
    },
    {
      q: L('Xaritani mavjud sayt yoki tizimga qo‘shish mumkinmi?', 'Можно ли встроить карту в наш сайт или систему?', 'Can the map be embedded into our site or system?'),
      a: L(
        'Ha, xarita mavjud saytga, CRM yoki ichki tizimga joylanadi va Excel, ma’lumotlar bazasi yoki API orqali ma’lumot oladi. Texnologiyani sizning platformangizga moslab tanlaymiz.',
        'Да, карта встраивается в существующий сайт, CRM или внутреннюю систему и получает данные из Excel, базы данных или API. Технологию мы подбираем под вашу платформу.',
        'Yes, the map can be embedded into an existing website, CRM or internal system and can read data from Excel files, databases or APIs. We choose the technology to suit your platform.'
      )
    },
    {
      q: L('Ma’lumotlarim xavfsizmi va kimga ko‘rinadi?', 'Насколько безопасны данные и кто их видит?', 'Is our data secure and who can see it?'),
      a: L(
        'Xarita ochiq yoki parol bilan himoyalangan bo‘lishi mumkin. Maxfiy qatlamlar faqat ruxsat berilgan foydalanuvchilarga ko‘rinadi. Ma’lumotlar qayerda saqlanishini siz bilan kelishamiz.',
        'Карта может быть открытой или защищённой паролем, а конфиденциальные слои видны только пользователям с разрешением. Место хранения данных мы согласовываем с вами заранее.',
        'The map can be public or password protected, and confidential layers are visible only to authorised users. We agree with you in advance where the data is stored.'
      )
    }
  ],
  related: ['geoportals', 'web-platforms', 'mobile-gis']
}

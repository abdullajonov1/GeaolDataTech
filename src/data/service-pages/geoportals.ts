import { L } from '@/data/site'
import type { ServicePage } from './types'

export const geoportalsPage: ServicePage = {
  slug: 'geoportals',
  seo: {
    title: L('Geoportal yaratish va ishlab chiqish', 'Разработка геопортала под ключ', 'Geoportal Development in Uzbekistan'),
    description: L(
      'Geoportal yaratish Toshkentda: davlat idoralari va biznes uchun ochiq va yopiq xarita portallari, metama’lumot kataloglari va kirish nazorati.',
      'Разработка геопортала в Ташкенте: открытые и закрытые картографические порталы, каталоги метаданных и контроль доступа для госорганов и бизнеса Узбекистана.',
      'Geoportal development in Tashkent: public and internal map portals, metadata catalogs and access control for government bodies and businesses across Uzbekistan.'
    )
  },
  intro: [
    L(
      'Geoportal yaratish — bu tashkilotning fazoviy ma’lumotlarini bitta veb-manzilda jamlab, xodimlar, hamkorlar yoki fuqarolarga qulay xarita orqali taqdim etishdir. Bunday portal O‘zbekistondagi vazirliklar, hokimliklar, kommunal tarmoqlar va joylashuv ma’lumotiga tayanadigan kompaniyalar uchun mos keladi, chunki ma’lumot bir joyda saqlanadi, doim dolzarb bo‘ladi, tezda topiladi va barcha mas’ul xodimlarga birdek ochiq bo‘ladi.',
      'Разработка геопортала позволяет собрать пространственные данные организации в одном веб-адресе и дать сотрудникам, партнёрам или жителям удобный доступ через карту. Решение подходит министерствам, хокимиятам, коммунальным службам и компаниям Узбекистана, которые ежедневно работают с данными о территории и хотят видеть их в одном надёжном и всегда актуальном источнике.',
      'Geoportal development brings an organisation’s spatial data together at a single web address and gives staff, partners or citizens simple access through a map. It suits ministries, local authorities, utilities and data-driven businesses in Uzbekistan that work with information about territory every day and need one trusted, always current source for it.'
    ),
    L(
      'GeoAIData Tech loyihani maqsad va ehtiyojlarni aniqlashdan boshlaydi, ma’lumot manbalarini tartiblaydi, portalni ishlab chiqadi, sinovdan o‘tkazadi va ishga tushiradi. Natijada mijoz tayyor xarita qatlamlari, qidiruv, kataloglar va rollar bo‘yicha kirish tizimiga ega bo‘ladi, jamoasi esa portalni mustaqil yuritishni va yangi ma’lumot qo‘shishni amaliyotda, bevosita ish jarayonida o‘rganadi.',
      'GeoAIData Tech начинает с анализа целей и задач, приводит в порядок источники данных, разрабатывает, тестирует и запускает портал. На практике заказчик получает готовые слои карты, поиск, каталог метаданных и систему ролей, а его специалисты учатся самостоятельно поддерживать портал и наполнять его новыми данными без обращения к разработчикам.',
      'GeoAIData Tech starts by clarifying your goals and organises your data sources, then builds, tests and launches the portal. In practice you receive ready map layers, search, a metadata catalog and role-based access, and your team is trained to maintain the portal and publish new data on its own, without relying on outside developers.'
    )
  ],
  deliverables: [
    {
      title: L('Ochiq va ichki portal', 'Открытый и внутренний портал', 'Public and internal portal'),
      text: L(
        'Keng auditoriya uchun ochiq xarita portali yoki xodimlar uchun yopiq ichki muhit, shuningdek ikkalasining uyg‘un varianti.',
        'Открытый картографический портал для широкой аудитории или закрытый контур для сотрудников, а также сочетание обоих вариантов.',
        'An open map portal for a wide audience or a closed environment for staff, or a combination of both.'
      )
    },
    {
      title: L('Meta-ma’lumot katalogi', 'Каталог метаданных', 'Metadata catalog'),
      text: L(
        'Qatlamlar va ma’lumot to‘plamlarini tavsif, manba va yangilanish holati bilan qidirish mumkin bo‘lgan yagona katalog.',
        'Единый каталог слоёв и наборов данных с описанием, источником и статусом обновления, в котором удобно искать нужное.',
        'A single searchable catalog of layers and datasets with descriptions, sources and update status.'
      )
    },
    {
      title: L('Qatlamlarni boshqarish paneli', 'Панель управления слоями', 'Layer management panel'),
      text: L(
        'Mas’ul xodimlar qatlamlarni qo‘shadi, yangilaydi va ko‘rinishini sozlaydi, dasturchi yordamisiz.',
        'Ответственные сотрудники сами добавляют и обновляют слои и настраивают их отображение без участия разработчиков.',
        'Responsible staff add and update layers and adjust their appearance without developer help.'
      )
    },
    {
      title: L('Kirish nazorati tizimi', 'Система контроля доступа', 'Access control system'),
      text: L(
        'Foydalanuvchi rollari va ruxsatlari har bir qatlam va funksiya uchun alohida belgilanadi.',
        'Роли и права пользователей настраиваются отдельно для каждого слоя и функции портала.',
        'User roles and permissions are set separately for each layer and function of the portal.'
      )
    }
  ],
  faq: [
    {
      q: L('Geoportal narxi nimalarga bog‘liq?', 'От чего зависит стоимость геопортала?', 'What drives the cost of a geoportal?'),
      a: L(
        'Narx qatlamlar va ma’lumot manbalari soniga, kerakli funksiyalarga va foydalanuvchilar turiga bog‘liq. Ochiq va yopiq portal talablari ham farq qiladi. Aniq baho uchun talablarni birga ko‘rib chiqamiz.',
        'Стоимость зависит от числа слоёв и источников данных, набора функций и типа пользователей. Открытый и закрытый порталы предъявляют разные требования. Для точной оценки мы вместе разбираем ваши задачи.',
        'Cost depends on the number of layers and data sources, the functions you need and the type of users. Public and internal portals have different requirements. We review your needs together to give an accurate estimate.'
      )
    },
    {
      q: L('Portal mavjud tizimlar va ma’lumotlar bilan ulanadimi?', 'Можно ли подключить портал к текущим системам и данным?', 'Can the portal connect to our existing systems and data?'),
      a: L(
        'Ha, portal mavjud geoma’lumotlar bazalari, ArcGIS va ochiq standartlardagi xizmatlar hamda boshqa axborot tizimlari bilan ulanadi. Avval ma’lumotlaringiz sifatini tekshiramiz, keyin integratsiyani rejalashtiramiz.',
        'Да, портал подключается к существующим геобазам, сервисам ArcGIS и открытых стандартов, а также к другим информационным системам. Сначала мы проверяем качество ваших данных, затем планируем интеграцию.',
        'Yes, the portal can connect to existing geodatabases, ArcGIS and open-standard services, and other information systems. We first check the quality of your data and then plan the integration.'
      )
    },
    {
      q: L('Ma’lumotlar xavfsizligi qanday ta’minlanadi?', 'Как обеспечивается безопасность данных?', 'How is data security handled?'),
      a: L(
        'Har bir qatlam uchun rollar bo‘yicha kirish huquqlari belgilanadi, maxfiy ma’lumotlar yopiq muhitda saqlanadi. Joylashtirish variantini, shu jumladan o‘z serveringizda, talablaringizga qarab tanlaymiz.',
        'Для каждого слоя настраиваются права доступа по ролям, а конфиденциальные данные хранятся в закрытом контуре. Вариант размещения, в том числе на вашем собственном сервере, выбираем исходя из ваших требований.',
        'Access rights are set by role for every layer, and sensitive data stays in a closed environment. We choose the hosting option, including your own servers, based on your requirements.'
      )
    }
  ],
  related: ['gis-systems', 'web-maps', 'web-platforms']
}

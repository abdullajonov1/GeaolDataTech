import { L } from '@/data/site'
import type { ServicePage } from './types'

export const mobileGisPage: ServicePage = {
  slug: 'mobile-gis',
  seo: {
    title: L('Mobil GIS ilova ishlab chiqish', 'Мобильное ГИС-приложение', 'Mobile GIS App Development'),
    description: L(
      'Toshkentda mobil GIS ilova va dala ma’lumotlarini yig‘ish tizimlari: oflayn xaritalar, GPS kuzatuvi va inspeksiyalar davlat va biznes uchun.',
      'Мобильное ГИС-приложение и сбор полевых данных в Ташкенте: офлайн-карты, GPS-мониторинг и инспекции для организаций и бизнеса Узбекистана.',
      'Mobile GIS app development and field data collection for government bodies and businesses in Tashkent, Uzbekistan: offline maps, GPS and inspections.'
    ),
  },
  intro: [
    L(
      'Mobil GIS ilova xodimlarga xaritani, obyektlar ro‘yxatini va shakllarni to‘g‘ridan-to‘g‘ri telefon yoki planshetda taqdim etadi. U O‘zbekistondagi davlat organlari, kommunal xizmatlar, qurilish va logistika kompaniyalari uchun mos: inspektorlar va surveyerlar ma’lumotni joyning o‘zida kiritadi, qog‘oz hisobotlar va qayta kiritish esa kerak bo‘lmaydi. Bu ma’lumot sifatini oshiradi va qarorlar uchun kerakli axborot tezroq yetib keladi.',
      'Мобильное ГИС-приложение даёт сотрудникам карту, перечень объектов и формы прямо в телефоне или планшете. Оно подходит государственным органам, коммунальным службам, строительным и логистическим компаниям Узбекистана: инспекторы и полевые специалисты вносят данные на месте, а бумажные отчёты и повторный ввод больше не нужны. Это повышает качество данных и ускоряет получение сведений для принятия решений.',
      'A mobile GIS app puts the map, asset lists and survey forms directly on a phone or tablet. It suits government bodies, utilities, construction and logistics companies in Uzbekistan: inspectors and surveyors record data on site, so paper reports and double entry are no longer needed. This improves data quality and gets information to decision makers sooner.'
    ),
    L(
      'GeoAIData Tech ilovani sizning jarayonlaringiz asosida loyihalaydi: dala shakllari, oflayn xaritalar, GPS kuzatuvi va ma’lumotlarni sinxronlash. Natijada jamoangiz internet bo‘lmagan joylarda ham ishlaydi, markaziy GIS esa yangilangan ma’lumotlarni, fotosuratlar va koordinatalar bilan birga, avtomatik oladi. Ilova xodimlarning qurilmalariga va ish uslubiga moslashtiriladi, shuning uchun jamoa uni tez o‘zlashtiradi.',
      'GeoAIData Tech проектирует приложение под ваши процессы: полевые формы, офлайн-карты, GPS-мониторинг и синхронизацию данных. На практике команда работает даже там, где нет интернета, а центральная ГИС автоматически получает обновлённые сведения вместе с фотографиями и координатами. Приложение подстраивается под устройства и привычки сотрудников, поэтому команда быстро осваивает его.',
      'GeoAIData Tech designs the app around your own workflows: field forms, offline maps, GPS tracking and data synchronisation. In practice your team keeps working where there is no signal, and the central GIS receives updated records automatically, complete with photos and coordinates. The app is adapted to your staff’s devices and habits, so the team picks it up quickly.'
    ),
  ],
  deliverables: [
    {
      title: L('Oflayn xaritalar', 'Офлайн-карты', 'Offline map access'),
      text: L(
        'Kerakli hudud xaritalari qurilmaga yuklanadi, shuning uchun jamoa aloqasiz joylarda ham xarita bilan ishlaydi.',
        'Карты нужной территории загружаются на устройство, поэтому команда работает с ними и в местах без связи.',
        'Maps of your working area are stored on the device, so teams keep using them where there is no connectivity.'
      ),
    },
    {
      title: L('Dala so‘rovnoma shakllari', 'Формы полевых обследований', 'Custom field survey forms'),
      text: L(
        'Sizning jarayoningizga mos shakllar: ro‘yxatlar, fotosuratlar, koordinatalar va majburiy maydonlar tekshiruvi.',
        'Формы под ваш процесс: списки, фотографии, координаты и проверка обязательных полей.',
        'Forms tailored to your process, with pick lists, photos, coordinates and mandatory-field validation.'
      ),
    },
    {
      title: L('GPS kuzatuvi va marshrutlar', 'GPS-мониторинг и маршруты', 'GPS tracking and routes'),
      text: L(
        'Xodimlar joylashuvi va bosib o‘tilgan marshrutlar xaritada ko‘rinadi, bu rejalashtirish va nazoratni osonlashtiradi.',
        'Местоположение сотрудников и пройденные маршруты видны на карте, что упрощает планирование и контроль.',
        'Staff positions and travelled routes appear on the map, making planning and supervision easier.'
      ),
    },
    {
      title: L('Inspeksiya va sinxronlash', 'Инспекции и синхронизация', 'Inspections with data sync'),
      text: L(
        'Tekshiruv natijalari aloqa tiklanganda markaziy GIS yoki ma’lumotlar bazasiga avtomatik yuboriladi.',
        'Результаты инспекций автоматически передаются в центральную ГИС или базу данных, когда появляется связь.',
        'Inspection results are sent to the central GIS or database automatically once a connection is available.'
      ),
    },
  ],
  faq: [
    {
      q: L('Mobil GIS ilova narxi nimalarga bog‘liq?', 'От чего зависит стоимость мобильного ГИС-приложения?', 'What drives the cost of a mobile GIS app?'),
      a: L(
        'Narx shakllar soni, oflayn rejim murakkabligi, platformalar (Android, iOS) va boshqa tizimlar bilan integratsiyaga bog‘liq. Talablarni ko‘rib chiqqach, biz aniq hajm va smetani taklif qilamiz.',
        'Стоимость зависит от числа форм, сложности офлайн-режима, платформ (Android, iOS) и интеграции с другими системами. После анализа требований мы предлагаем чёткий объём работ и смету.',
        'Cost depends on the number of forms, how complex the offline mode is, the target platforms (Android, iOS) and integration with other systems. After reviewing your requirements we propose a clear scope and estimate.'
      ),
    },
    {
      q: L('Ilova mavjud GIS va ma’lumotlar bazasi bilan ishlaydimi?', 'Работает ли приложение с имеющейся ГИС и базами данных?', 'Can the app work with our existing GIS and databases?'),
      a: L(
        'Ha. Ilova ArcGIS, PostGIS va boshqa keng tarqalgan manbalar hamda REST API orqali ulanadi. Mavjud qatlamlar va atributlar qayta yaratilmasdan ishlatiladi.',
        'Да. Приложение подключается к ArcGIS, PostGIS и другим распространённым источникам, а также через REST API. Существующие слои и атрибуты используются без повторного создания.',
        'Yes. The app connects to ArcGIS, PostGIS and other common sources, as well as through REST APIs. Your existing layers and attributes are reused rather than rebuilt.'
      ),
    },
    {
      q: L('Dala ma’lumotlari qanday himoyalanadi?', 'Как защищены полевые данные?', 'How is field data protected?'),
      a: L(
        'Kirish rollar bo‘yicha cheklanadi, ma’lumotlar uzatishda shifrlanadi, qurilmadagi nusxalarga kirish esa nazorat qilinadi. Ma’lumotlar joylashuvi va ruxsatlarni siz bilan kelishamiz.',
        'Доступ ограничивается по ролям, данные шифруются при передаче, а доступ к копиям на устройствах контролируется. Размещение данных и права доступа мы согласовываем с вами.',
        'Access is limited by role, data is encrypted in transit, and access to copies stored on devices is controlled. We agree data hosting and permissions with you in advance.'
      ),
    },
  ],
  related: ['gis-systems', 'web-maps', 'geoportals'],
}

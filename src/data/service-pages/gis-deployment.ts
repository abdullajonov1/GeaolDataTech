import { L } from '@/data/site'
import type { ServicePage } from './types'

export const gisDeploymentPage: ServicePage = {
  slug: 'gis-deployment',
  seo: {
    title: L('GIS joriy etish va ArcGIS Enterprise o‘rnatish', 'Внедрение ГИС и установка ArcGIS Enterprise', 'GIS Implementation and ArcGIS Enterprise Setup'),
    description: L(
      'ArcGIS Enterprise’ni serverga yoki bulutga o‘rnatish, ma’lumotlarni ko‘chirish, rollar va xavfsizlikni sozlash hamda xodimlarni o‘qitish.',
      'Установка ArcGIS Enterprise на сервер или в облако, миграция данных, настройка ролей и безопасности, обучение сотрудников.',
      'Installing ArcGIS Enterprise on-premises or in the cloud, migrating data, setting up roles and security, and training your staff.'
    ),
  },
  intro: [
    L(
      'Geoaxborot tizimini joriy etish — bu dasturni o‘rnatishdan ko‘ra kengroq ish. Tarqoq fayllar, CAD chizmalar va Excel jadvallarini yagona bazaga yig‘ish, kim nimani ko‘rishi va tahrirlashini belgilash, xodimlarni yangi tartibda ishlashga o‘rgatish kerak. Shu bosqichlar to‘g‘ri bajarilgandagina GIS davlat idorasi yoki korxonaning kundalik ish vositasiga aylanadi.',
      'Внедрение геоинформационной системы — это больше, чем установка программы. Нужно собрать разрозненные файлы, CAD-чертежи и таблицы Excel в единую базу, определить, кто что видит и редактирует, и научить сотрудников работать по-новому. Только когда эти шаги выполнены правильно, ГИС становится повседневным инструментом госоргана или предприятия.',
      'Implementing a GIS is more than installing software. Scattered files, CAD drawings and Excel sheets have to be gathered into one database, you need to decide who can see and edit what, and staff have to learn a new way of working. Only when those steps are done right does a GIS become a day-to-day tool for a government body or company.'
    ),
    L(
      'GeoAIData Tech ArcGIS Enterprise’ni sizning serveringizga yoki bulutga o‘rnatadi, portal, server va ma’lumotlar omborini sozlaydi. Eski ma’lumotlarni tozalab, yagona geobazaga ko‘chiramiz, rollar, kirish huquqlari va zaxira nusxa olishni yo‘lga qo‘yamiz. Ishga tushirishdan so‘ng administratorlar va foydalanuvchilar uchun amaliy o‘quv o‘tkazamiz hamda tizim barqaror ishlashi uchun texnik yordam ko‘rsatamiz.',
      'GeoAIData Tech устанавливает ArcGIS Enterprise на ваш сервер или в облако и настраивает портал, сервер и хранилище данных. Старые данные очищаем и переносим в единую геобазу, настраиваем роли, права доступа и резервное копирование. После запуска проводим практическое обучение для администраторов и пользователей и сопровождаем систему, чтобы она работала стабильно.',
      'GeoAIData Tech installs ArcGIS Enterprise on your servers or in the cloud and configures the portal, server and data store. We clean old data and move it into a single geodatabase, and set up roles, access rights and backups. After go-live we run hands-on training for administrators and users and provide support so the system runs reliably.'
    ),
  ],
  deliverables: [
    {
      title: L('O‘rnatilgan ArcGIS Enterprise', 'Развёрнутый ArcGIS Enterprise', 'Deployed ArcGIS Enterprise'),
      text: L(
        'Portal, server va ma’lumotlar ombori sizning infratuzilmangizda yoki bulutda sozlangan holda.',
        'Портал, сервер и хранилище данных, настроенные в вашей инфраструктуре или в облаке.',
        'Portal, server and data store configured in your infrastructure or in the cloud.'
      ),
    },
    {
      title: L('Yagona geobaza', 'Единая геобаза', 'Single geodatabase'),
      text: L(
        'Fayl, CAD va jadvallardagi ma’lumotlar tozalanib, bitta tartibli bazaga ko‘chiriladi.',
        'Данные из файлов, CAD и таблиц очищаются и переносятся в одну упорядоченную базу.',
        'Data from files, CAD and spreadsheets is cleaned and moved into one organised database.'
      ),
    },
    {
      title: L('Xavfsizlik va rollar', 'Безопасность и роли', 'Security and roles'),
      text: L(
        'Foydalanuvchi guruhlari, kirish huquqlari, domen avtorizatsiyasi va zaxira nusxa olish sozlanadi.',
        'Настраиваются группы пользователей, права доступа, доменная авторизация и резервное копирование.',
        'User groups, access rights, domain sign-in and backups are set up.'
      ),
    },
    {
      title: L('O‘qitish va yordam', 'Обучение и поддержка', 'Training and support'),
      text: L(
        'Administratorlar va foydalanuvchilar uchun amaliy o‘quv, qo‘llanmalar va ishga tushirishdan keyingi yordam.',
        'Практическое обучение для администраторов и пользователей, инструкции и поддержка после запуска.',
        'Hands-on training for administrators and users, written guides and post-launch support.'
      ),
    },
  ],
  faq: [
    {
      q: L('Tizimni o‘z serverimizga o‘rnatsa bo‘ladimi?', 'Можно ли установить систему на наш сервер?', 'Can the system run on our own servers?'),
      a: L(
        'Ha. ArcGIS Enterprise tashkilotingiz serverlarida, yopiq tarmoqda yoki bulutda ishlaydi. Server talablarini oldindan hisoblab, kerakli uskunani tayyorlashda yordam beramiz.',
        'Да. ArcGIS Enterprise работает на серверах вашей организации, в закрытой сети или в облаке. Мы заранее рассчитываем требования к серверам и помогаем подготовить оборудование.',
        'Yes. ArcGIS Enterprise runs on your organisation’s servers, in a closed network or in the cloud. We work out the server requirements in advance and help you prepare the hardware.'
      ),
    },
    {
      q: L('Eski ma’lumotlarimiz yo‘qolmaydimi?', 'Не потеряются ли наши старые данные?', 'Will our old data be lost?'),
      a: L(
        'Yo‘q. Ko‘chirishdan oldin to‘liq nusxa olinadi, har bir qatlam ko‘chirilgandan keyin tekshiriladi. Eski tizim yangisi to‘liq ishlay boshlaguncha saqlanadi.',
        'Нет. Перед миграцией делается полная копия, а каждый слой проверяется после переноса. Старая система сохраняется, пока новая не заработает полностью.',
        'No. A full copy is taken before migration, and every layer is checked after it moves. The old system stays in place until the new one is fully running.'
      ),
    },
    {
      q: L('Xodimlarni qanday o‘qitasiz?', 'Как вы обучаете сотрудников?', 'How do you train staff?'),
      a: L(
        'O‘quv sizning ma’lumotlaringiz va ish jarayonlaringiz asosida, amaliy mashg‘ulotlar ko‘rinishida o‘tadi. Administratorlar va oddiy foydalanuvchilar uchun alohida dastur tuziladi.',
        'Обучение проходит в формате практических занятий на ваших данных и рабочих процессах, с отдельными программами для администраторов и рядовых пользователей.',
        'Training is hands-on and uses your own data and workflows, with separate programmes for administrators and everyday users.'
      ),
    },
  ],
  related: ['esri-consulting', 'utility-network', 'gis-apps'],
}

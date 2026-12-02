import { L } from '@/data/site'
import type { ServicePage } from './types'

export const arcgisPage: ServicePage = {
  slug: 'arcgis',
  seo: {
    title: L('ArcGIS joriy qilish va sozlash', 'Внедрение ArcGIS в Узбекистане', 'ArcGIS Implementation in Uzbekistan'),
    description: L(
      'Toshkentda ArcGIS joriy qilish: ArcGIS Enterprise o‘rnatish, Portal, Experience Builder va API integratsiyalari davlat idoralari va korxonalar uchun.',
      'Внедрение ArcGIS в Ташкенте: установка ArcGIS Enterprise, Portal, Experience Builder и API-интеграции для государственных органов и бизнеса.',
      'ArcGIS implementation in Tashkent: ArcGIS Enterprise deployment, Portal, Experience Builder and API integrations for government bodies and businesses.'
    ),
  },
  intro: [
    L(
      'ArcGIS joriy qilish tashkilotga xaritalar, qatlamlar va tahlilni umumiy platformada boshqarish imkonini beradi. Bu yechim O‘zbekistondagi davlat idoralari va yirik korxonalar uchun mos, chunki ma’lumotlar bir joyda saqlanadi va xodimlar ularga rollar bo‘yicha kiradi. Platforma sozlangach, jamoalar xarita va ilovalarni mustaqil yaratib, o‘zaro almashadi va ularni yangilab boradi.',
      'Внедрение ArcGIS даёт организации единую платформу для карт, слоёв и анализа. Решение подходит госорганам и крупным предприятиям Узбекистана: данные хранятся централизованно, а сотрудники получают доступ по ролям. Когда платформа настроена, команды самостоятельно создают карты и приложения и делятся ими внутри организации, не обращаясь каждый раз к разработчикам.',
      'ArcGIS implementation gives an organisation one platform for maps, layers and analysis. It fits government bodies and large enterprises in Uzbekistan that want data stored centrally and staff working with role-based access. Once the platform is configured, teams can build and share maps and apps on their own.'
    ),
    L(
      'GeoAIData Tech joriy qilishni arxitektura va talablarni baholashdan boshlaydi, so‘ng ArcGIS Enterprise, Portal va xavfsizlik sozlamalarini bajaradi. Kerak joyda Experience Builder ilovalari va API integratsiyalarini yaratadi. Mijoz ishlaydigan platformani, texnik hujjatlarni va xodimlar uchun o‘qitishni oladi. Shu tariqa tashkilot platformani keyinchalik o‘zi yuritishi va rivojlantirishi mumkin bo‘ladi.',
      'GeoAIData Tech начинает с оценки архитектуры и требований, затем выполняет установку ArcGIS Enterprise, Portal и настройку безопасности. При необходимости мы создаём приложения на Experience Builder и API-интеграции. Заказчик получает работающую платформу, техническую документацию и обучение сотрудников. Благодаря этому организация сможет дальше самостоятельно вести платформу и развивать её.',
      'GeoAIData Tech begins by assessing your architecture and requirements, then installs ArcGIS Enterprise and Portal and configures security. Where needed we build Experience Builder apps and API integrations. You receive a working platform, technical documentation and training for your staff, so your organisation can run the platform and keep developing it on its own.'
    ),
  ],
  deliverables: [
    {
      title: L('ArcGIS Enterprise o‘rnatish', 'Установка ArcGIS Enterprise', 'ArcGIS Enterprise deployment'),
      text: L(
        'Arxitektura rejasi bo‘yicha server komponentlarini o‘rnatish, sozlash va ishga tushirish.',
        'Установка, настройка и запуск серверных компонентов в соответствии с согласованной архитектурой.',
        'Installation, configuration and launch of server components according to an agreed architecture.'
      ),
    },
    {
      title: L('Portal va foydalanuvchilarni sozlash', 'Настройка Portal и пользователей', 'Portal and user setup'),
      text: L(
        'Rollar, guruhlar va kirish siyosatlari sozlangan Portal, ma’lumotlarni xavfsiz ulashish uchun.',
        'Portal с настроенными ролями, группами и политиками доступа для безопасного обмена данными.',
        'A Portal configured with roles, groups and access policies for safe data sharing.'
      ),
    },
    {
      title: L('Experience Builder ilovalari', 'Приложения на Experience Builder', 'Experience Builder apps'),
      text: L(
        'Sizning jarayonlaringizga moslangan, kodsiz yig‘iladigan interaktiv veb-ilovalar va StoryMaps.',
        'Интерактивные веб-приложения и StoryMaps, адаптированные под ваши процессы.',
        'Interactive web apps and StoryMaps tailored to your workflows.'
      ),
    },
    {
      title: L('API integratsiyalari', 'API-интеграции', 'API integrations'),
      text: L(
        'ArcGIS ni mavjud ma’lumotlar bazalari va korporativ tizimlar bilan bog‘lash uchun maxsus ulanishlar.',
        'Специальные подключения, которые связывают ArcGIS с вашими базами данных и корпоративными системами.',
        'Custom connections linking ArcGIS with your databases and business systems.'
      ),
    },
  ],
  faq: [
    {
      q: L('ArcGIS joriy qilish narxi nimaga bog‘liq?', 'От чего зависит стоимость внедрения ArcGIS?', 'What affects the cost of an ArcGIS implementation?'),
      a: L(
        'Narx arxitektura murakkabligi, serverlar soni, foydalanuvchilar va integratsiyalar hajmiga bog‘liq. Litsenziya narxi alohida va ishlab chiqaruvchi shartlariga ko‘ra belgilanadi. Talablarni ko‘rib chiqib, aniq taklif beramiz.',
        'Стоимость зависит от сложности архитектуры, числа серверов, пользователей и объёма интеграций. Лицензии оформляются отдельно по условиям производителя. После изучения требований мы даём конкретное предложение.',
        'Cost depends on architectural complexity, the number of servers, users and integrations. Licences are handled separately under the vendor’s terms. After reviewing your requirements, we provide a specific proposal.'
      ),
    },
    {
      q: L('ArcGIS mavjud ma’lumotlar va tizimlar bilan ulanadimi?', 'Можно ли связать ArcGIS с нашими данными и системами?', 'Can ArcGIS connect to our existing data and systems?'),
      a: L(
        'Ha. Mavjud ma’lumotlar bazalari, fayllar va servislarni ArcGIS ga ulaymiz hamda API orqali boshqa tizimlar bilan almashinuvni sozlaymiz. Eski ArcGIS muhitidan migratsiya ham mumkin.',
        'Да. Мы подключаем существующие базы данных, файлы и сервисы к ArcGIS и настраиваем обмен с другими системами через API. Возможна и миграция с прежней среды ArcGIS.',
        'Yes. We connect your existing databases, files and services to ArcGIS and set up exchange with other systems through APIs. Migration from an older ArcGIS environment is also possible.'
      ),
    },
    {
      q: L('Platformada ma’lumotlar xavfsizligi va qo‘llab-quvvatlash qanday?', 'Как обеспечиваются безопасность и поддержка платформы?', 'How are security and support handled on the platform?'),
      a: L(
        'Kirish rollar va guruhlar orqali boshqariladi, tarmoq va autentifikatsiya sozlamalari xavfsizlik talablaringizga moslanadi. Xodimlarni o‘qitamiz va ishga tushgandan keyin ham yordam beramiz.',
        'Доступ управляется через роли и группы, а сетевые настройки и аутентификация подстраиваются под ваши требования безопасности. Мы обучаем сотрудников и помогаем после запуска.',
        'Access is managed through roles and groups, and network and authentication settings are aligned with your security requirements. We train your staff and keep helping after go-live.'
      ),
    },
  ],
  related: ['geoportals', 'web-maps', 'consulting'],
}

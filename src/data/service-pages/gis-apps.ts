import { L } from '@/data/site'
import type { ServicePage } from './types'

export const gisAppsPage: ServicePage = {
  slug: 'gis-apps',
  seo: {
    title: L('GIS ilovalarni ishlab chiqish — ArcGIS', 'Разработка ГИС-приложений на ArcGIS', 'GIS Application Development on ArcGIS'),
    description: L(
      'ArcGIS Maps SDK, Experience Builder va Field Maps asosida veb, mobil va desktop GIS ilovalar, dashboardlar va API integratsiyalari.',
      'Веб-, мобильные и настольные ГИС-приложения, дашборды и интеграции на ArcGIS Maps SDK, Experience Builder и Field Maps.',
      'Web, mobile and desktop GIS applications, dashboards and integrations built with ArcGIS Maps SDK, Experience Builder and Field Maps.'
    ),
  },
  intro: [
    L(
      'GIS ilova — bu xodimlar har kuni ishlatadigan, xarita atrofida qurilgan ish vositasi: inspektor obyektni tekshiradi, dispetcher topshiriq beradi, rahbar ko‘rsatkichlarni kuzatadi. Tayyor dasturlar ko‘pincha jarayonning bir qismini qamraydi xolos. Shuning uchun davlat idoralari, kommunal korxonalar va kompaniyalar o‘z vazifasiga aniq moslangan ilovaga ehtiyoj sezadi.',
      'ГИС-приложение — это рабочий инструмент вокруг карты, которым сотрудники пользуются каждый день: инспектор проверяет объект, диспетчер выдаёт задание, руководитель следит за показателями. Готовые программы обычно закрывают лишь часть процесса, поэтому госорганам, коммунальным предприятиям и компаниям нужно приложение, точно настроенное под их задачи.',
      'A GIS application is a day-to-day work tool built around a map: an inspector checks an asset, a dispatcher assigns a job, a manager tracks the numbers. Off-the-shelf software usually covers only part of that process, which is why government bodies, utilities and companies need an application shaped around their own work.'
    ),
    L(
      'GeoAIData Tech foydalanuvchilar bilan suhbatdan boshlaydi va ish jarayonini bosqichma-bosqich xaritaga tushiradi. Keyin ArcGIS Maps SDK for JavaScript, Experience Builder, Dashboards va Field Maps yordamida veb, mobil yoki desktop ilovani ishlab chiqamiz va mavjud bazalaringiz, 1C yoki boshqa tizimlar bilan API orqali bog‘laymiz. Ilova bosqichlarda topshiriladi, har bosqichda ishlaydigan natijani ko‘rasiz.',
      'GeoAIData Tech начинает с интервью с пользователями и раскладывает рабочий процесс по шагам. Затем на ArcGIS Maps SDK for JavaScript, Experience Builder, Dashboards и Field Maps разрабатываем веб-, мобильное или настольное приложение и связываем его по API с вашими базами, 1С и другими системами. Приложение сдаётся этапами, и на каждом вы видите работающий результат.',
      'GeoAIData Tech starts by interviewing your users and mapping their workflow step by step. We then build the web, mobile or desktop app with ArcGIS Maps SDK for JavaScript, Experience Builder, Dashboards and Field Maps, and connect it to your databases, 1C or other systems through APIs. The app is delivered in stages, and each one gives you something that works.'
    ),
  ],
  deliverables: [
    {
      title: L('Veb-xarita ilovasi', 'Веб-картографическое приложение', 'Web map application'),
      text: L(
        'Brauzerda ishlaydigan ilova: qidiruv, filtrlar, tahrirlash, hisobotlar va rollar bo‘yicha kirish.',
        'Приложение в браузере с поиском, фильтрами, редактированием, отчётами и доступом по ролям.',
        'A browser app with search, filters, editing, reports and role-based access.'
      ),
    },
    {
      title: L('Mobil va dala ilovasi', 'Мобильное и полевое приложение', 'Mobile and field app'),
      text: L(
        'Internet bo‘lmasa ham ishlaydigan, GPS, surat va shakllar bilan ma’lumot yig‘uvchi ilova.',
        'Приложение для сбора данных с GPS, фото и формами, которое работает и без интернета.',
        'A data collection app with GPS, photos and forms that keeps working offline.'
      ),
    },
    {
      title: L('Boshqaruv dashboardi', 'Управленческий дашборд', 'Management dashboard'),
      text: L(
        'Rahbariyat uchun xarita, grafik va ko‘rsatkichlar bitta ekranda, real vaqtda yangilanadi.',
        'Карта, графики и показатели для руководства на одном экране с обновлением в реальном времени.',
        'Map, charts and key figures for management on one screen, updated in real time.'
      ),
    },
    {
      title: L('Tizimlar integratsiyasi', 'Интеграция с системами', 'System integration'),
      text: L(
        'Ilova mavjud bazalar, 1C, CRM va davlat axborot tizimlari bilan API orqali ma’lumot almashadi.',
        'Приложение обменивается данными по API с имеющимися базами, 1С, CRM и госинформсистемами.',
        'The app exchanges data with your existing databases, 1C, CRM and government systems through APIs.'
      ),
    },
  ],
  faq: [
    {
      q: L('Nega tayyor ArcGIS ilovasi yetarli emas?', 'Почему не хватает готовых приложений ArcGIS?', 'Why not just use a ready-made ArcGIS app?'),
      a: L(
        'Ko‘p hollarda yetarli bo‘ladi, va biz avval aynan shuni tekshiramiz. Maxsus ilova faqat jarayoningizda tayyor vositalar qamramaydigan qadamlar yoki integratsiyalar bo‘lsa kerak bo‘ladi.',
        'Часто хватает, и мы в первую очередь проверяем именно это. Собственное приложение нужно, только если в вашем процессе есть шаги или интеграции, которые готовые инструменты не закрывают.',
        'Often it is enough, and that is the first thing we check. A custom app is only needed when your workflow has steps or integrations that ready-made tools do not cover.'
      ),
    },
    {
      q: L('Ilova qaysi qurilmalarda ishlaydi?', 'На каких устройствах работает приложение?', 'Which devices does the app run on?'),
      a: L(
        'Veb-ilovalar kompyuter va planshet brauzerida ochiladi, mobil ilovalar Android va iOS’da ishlaydi. Ekran o‘lchamiga qarab interfeys moslashadi.',
        'Веб-приложения открываются в браузере компьютера и планшета, мобильные работают на Android и iOS. Интерфейс подстраивается под размер экрана.',
        'Web apps open in a desktop or tablet browser, and mobile apps run on Android and iOS. The interface adapts to the screen size.'
      ),
    },
    {
      q: L('Ilovani keyin kim rivojlantiradi?', 'Кто будет развивать приложение дальше?', 'Who develops the app afterwards?'),
      a: L(
        'Manba kodi va hujjatlar sizga topshiriladi. Ilovani o‘zingiz rivojlantirishingiz yoki biz bilan qo‘llab-quvvatlash shartnomasini davom ettirishingiz mumkin.',
        'Исходный код и документация передаются вам. Развивать приложение можно своими силами или продолжить работу с нами по договору поддержки.',
        'You receive the source code and documentation. You can develop the app in-house or continue with us under a support agreement.'
      ),
    },
  ],
  related: ['spatial-ux', 'utility-network', 'gis-deployment'],
}

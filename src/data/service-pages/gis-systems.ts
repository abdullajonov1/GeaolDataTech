import { L } from '@/data/site'
import type { ServicePage } from './types'

export const gisSystemsPage: ServicePage = {
  slug: 'gis-systems',
  seo: {
    title: L('GIS tizimlarini ishlab chiqish', 'Разработка ГИС в Ташкенте', 'GIS Development in Uzbekistan'),
    description: L(
      'Toshkentda GIS tizimlarini ishlab chiqish: korporativ fazoviy bazalar, boshqaruv panellari va geoaxborot tizimi yaratish davlat idoralari va biznes uchun.',
      'Разработка ГИС в Ташкенте: корпоративные пространственные базы, панели управления и создание геоинформационной системы для госорганов и бизнеса.',
      'GIS development in Tashkent: enterprise spatial databases, dashboards and custom GIS software for government bodies and businesses across Uzbekistan.'
    ),
  },
  intro: [
    L(
      'GIS tizimlarini ishlab chiqish tashkilot ma’lumotlarini xaritaga bog‘lab, yagona boshqaruv muhitiga aylantiradi. Bunday tizim O‘zbekistondagi davlat idoralari, kommunal xizmatlar va biznes uchun mos: obyektlar, yerlar, tarmoqlar va jarayonlar bir joyda ko‘rinadi, qarorlar esa dalillarga tayanadi. Natijada hisobotlar tezlashadi, ma’lumotlar takrorlanmaydi va jamoalar bir xil manbadan ishlaydi.',
      'Разработка ГИС превращает разрозненные данные организации в единую управляемую среду на карте. Такое решение подходит госорганам, коммунальным службам и бизнесу в Узбекистане: объекты, земли, сети и процессы собраны в одном месте, а решения опираются на факты. Отчёты готовятся быстрее, а данные перестают дублироваться в разных файлах и отделах.',
      'GIS development turns an organisation’s scattered records into one managed environment built around the map. It suits government bodies, utilities and businesses in Uzbekistan that need to see assets, land, networks and processes together and base decisions on evidence. Reporting gets faster and the same data stops being duplicated across departments and files.'
    ),
    L(
      'GeoAIData Tech loyihani ehtiyojlarni aniqlashdan boshlaydi, so‘ng fazoviy ma’lumotlar bazasini loyihalaydi, veb-interfeys va boshqaruv panellarini yaratadi. Mijoz ishga tayyor tizimni, ma’lumotlarni yuklash va yangilash tartibini, foydalanuvchilar uchun yo‘riqnomani oladi. Tizim keyinchalik yangi qatlam va modullar bilan kengaytiriladi, shuning uchun u tashkilot bilan birga o‘sadi va ehtiyojlar o‘zgarganda qayta ishlanmaydi.',
      'GeoAIData Tech начинает с анализа задач, затем проектирует пространственную базу данных, создаёт веб-интерфейс и панели управления. Заказчик получает готовую к работе систему, понятный порядок загрузки и обновления данных и инструкции для пользователей. Всё это делается в согласованные этапы. В дальнейшем систему можно расширять новыми слоями и модулями без перестройки основы.',
      'GeoAIData Tech starts by clarifying your needs, then designs the spatial database and builds the web interface and dashboards. In practice you receive a working system, a clear routine for loading and updating data, and guidance for your users. The platform can later grow with new layers and modules without rebuilding its foundation.'
    ),
  ],
  deliverables: [
    {
      title: L('Fazoviy ma’lumotlar bazasi', 'Пространственная база данных', 'Spatial database design'),
      text: L(
        'Qatlamlar, atributlar va ruxsatlar tuzilgan, kelajakda kengayishga tayyor bazaviy ma’lumotlar modeli.',
        'Продуманная модель данных со слоями, атрибутами и правами доступа, готовая к дальнейшему расширению.',
        'A structured data model with layers, attributes and permissions, ready to scale as your needs grow.'
      ),
    },
    {
      title: L('Veb GIS ilovasi', 'Веб-приложение ГИС', 'Web GIS application'),
      text: L(
        'Brauzerda ishlaydigan xarita interfeysi: qidiruv, filtrlash, tahrirlash va ma’lumotlarni ko‘rish.',
        'Картографический интерфейс в браузере: поиск, фильтрация, редактирование и просмотр данных.',
        'A browser-based map interface with search, filtering, editing and data viewing.'
      ),
    },
    {
      title: L('GIS boshqaruv panellari', 'GIS-панели управления', 'GIS dashboards'),
      text: L(
        'Rahbariyat va mutaxassislar uchun ko‘rsatkichlar, diagrammalar va xaritalar jamlangan tahliliy panellar.',
        'Аналитические панели с показателями, диаграммами и картами для руководителей и специалистов.',
        'Analytical panels combining indicators, charts and maps for managers and specialists.'
      ),
    },
    {
      title: L('Ma’lumotlarni boshqarish tartibi', 'Регламент управления данными', 'Data management workflow'),
      text: L(
        'Ma’lumotlarni yuklash, tekshirish va yangilash bo‘yicha jarayonlar hamda foydalanuvchilar uchun hujjatlar.',
        'Процессы загрузки, проверки и обновления данных и документация для пользователей системы.',
        'Processes for loading, validating and updating data, plus documentation for your users.'
      ),
    },
  ],
  faq: [
    {
      q: L('GIS tizimi narxiga nima ta’sir qiladi?', 'От чего зависит стоимость разработки ГИС?', 'What drives the cost of a custom GIS?'),
      a: L(
        'Narx ma’lumotlar hajmi, qatlamlar soni, foydalanuvchi rollari va kerakli integratsiyalarga bog‘liq. Funksiyalar murakkabligi ham muhim. Talablarni ko‘rib chiqib, aniq taklif tayyorlaymiz.',
        'Стоимость зависит от объёма данных, числа слоёв, ролей пользователей и нужных интеграций, а также от сложности функций. После анализа требований мы готовим конкретное предложение.',
        'Cost depends on data volume, the number of layers, user roles and the integrations you need, as well as functional complexity. Once we review your requirements, we prepare a specific proposal.'
      ),
    },
    {
      q: L('Tizim mavjud ma’lumotlar va dasturlar bilan ishlaydimi?', 'Можно ли подключить существующие данные и системы?', 'Can it work with our existing data and systems?'),
      a: L(
        'Ha. Biz mavjud jadval, ma’lumotlar bazasi va fazoviy fayllarni import qilamiz, API orqali boshqa tizimlar bilan ulaymiz. Avval ma’lumot sifatini baholab, kerak bo‘lsa tozalaymiz.',
        'Да. Мы импортируем имеющиеся таблицы, базы и пространственные файлы и связываем систему с другими сервисами через API. Сначала оцениваем качество данных и при необходимости приводим их в порядок.',
        'Yes. We import your existing tables, databases and spatial files and connect to other systems through APIs. We first assess data quality and clean it where needed.'
      ),
    },
    {
      q: L('Ma’lumotlar xavfsizligi va kirish qanday ta’minlanadi?', 'Как обеспечиваются безопасность данных и доступ?', 'How are data security and access handled?'),
      a: L(
        'Foydalanuvchilar rollar bo‘yicha ajratiladi, har bir qatlamga alohida ruxsat beriladi. Tizim sizning serveringizda yoki tanlangan muhitda joylashtirilishi mumkin. Xodimlarni o‘qitamiz va keyin ham qo‘llab-quvvatlaymiz.',
        'Пользователи разделены по ролям, а доступ к каждому слою настраивается отдельно. Систему можно разместить на вашем сервере или в выбранной среде. Мы обучаем сотрудников и поддерживаем систему после запуска.',
        'Users are separated by role and access is set per layer. The system can be hosted on your own server or in an environment you choose. We train your staff and keep supporting the system after launch.'
      ),
    },
  ],
  related: ['geoportals', 'web-maps', 'consulting'],
}

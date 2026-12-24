import { L } from '@/data/site'
import type { ServicePage } from './types'

export const digitalTwinPage: ServicePage = {
  slug: 'digital-twin',
  seo: {
    title: L('Digital Twin (raqamli egizak) yaratish — shahar va obyektlar', 'Создание Digital Twin (цифровых двойников) городов и объектов', 'Digital Twin Development for Cities and Sites'),
    description: L(
      'Shahar, korxona va infratuzilma uchun ArcGIS asosidagi raqamli egizak: 3D model, BIM va IoT ma’lumotlari, rejalashtirish va monitoring.',
      'Цифровые двойники городов, предприятий и инфраструктуры на базе ArcGIS: 3D-модель, данные BIM и IoT, планирование и мониторинг.',
      'ArcGIS-based digital twins for cities, plants and infrastructure in Uzbekistan: 3D models, BIM and IoT data, planning and monitoring.'
    ),
  },
  intro: [
    L(
      'Digital Twin (raqamli egizak) — bu shahar, sanoat maydoni yoki muhandislik obyektining xaritaga bog‘langan aniq 3D nusxasi. Unga kadastr va reestr ma’lumotlari, loyiha chizmalari, datchiklardan keladigan o‘lchovlar ulanadi. Natijada hokimliklar, quruvchilar va korxonalar hududni ekranda xuddi joyida turgandek ko‘radi va qaror qabul qilishdan oldin uning oqibatini modelda sinab ko‘radi.',
      'Digital Twin (цифровой двойник) — это точная 3D-копия города, промышленной площадки или инженерного объекта, привязанная к карте. К ней подключаются данные кадастра и реестров, проектные чертежи и показания датчиков. Хокимияты, застройщики и предприятия видят территорию на экране так, будто стоят на месте, и проверяют последствия решения в модели ещё до того, как его принять.',
      'A digital twin is an accurate, map-referenced 3D replica of a city, an industrial site or an engineering asset. Cadastre and registry data, design drawings and live sensor readings are connected to it. Local authorities, developers and operators see the site on screen as if they were standing in it, and test the effect of a decision in the model before they make it.'
    ),
    L(
      'GeoAIData Tech avval egizak qaysi savollarga javob berishi kerakligini aniqlaydi, so‘ng mavjud 3D, BIM va GIS ma’lumotlarini yig‘ib, ArcGIS’da yagona sahnaga birlashtiradi. Kerak bo‘lsa, aerosurat yoki lazer skanerlash asosida yangi model tayyorlaymiz. Tayyor egizak brauzerda ochiladi, jamoangiz uni o‘zi yangilab boradi, yangi datchik yoki qatlam qo‘shish uchun dasturchi chaqirish shart bo‘lmaydi.',
      'GeoAIData Tech сначала определяет, на какие вопросы должен отвечать двойник, затем собирает имеющиеся 3D-, BIM- и ГИС-данные и объединяет их в единую сцену ArcGIS. При необходимости готовим новую модель по аэросъёмке или лазерному сканированию. Готовый двойник открывается в браузере, а ваша команда сама поддерживает его в актуальном состоянии без привлечения разработчиков.',
      'GeoAIData Tech first defines which questions the twin has to answer, then gathers your existing 3D, BIM and GIS data and combines it into one ArcGIS scene. Where needed, we build a new model from aerial survey or laser scanning. The finished twin opens in a browser, and your team keeps it current, adding sensors or layers without calling in developers.'
    ),
  ],
  deliverables: [
    {
      title: L('3D hudud modeli', '3D-модель территории', '3D site model'),
      text: L(
        'Binolar, relyef, yo‘llar va muhandislik obyektlari aniq koordinatalarda, kerakli batafsillik darajasida.',
        'Здания, рельеф, дороги и инженерные объекты в точных координатах и с нужным уровнем детализации.',
        'Buildings, terrain, roads and engineering assets in accurate coordinates at the level of detail you need.'
      ),
    },
    {
      title: L('BIM va GIS integratsiyasi', 'Интеграция BIM и ГИС', 'BIM and GIS integration'),
      text: L(
        'Loyiha chizmalari va BIM modellar xaritadagi joyiga tushiriladi va boshqa qatlamlar bilan birga ko‘rinadi.',
        'Проектные чертежи и BIM-модели встают на своё место на карте и отображаются вместе с другими слоями.',
        'Design drawings and BIM models are placed in their real location and shown alongside every other layer.'
      ),
    },
    {
      title: L('Jonli ma’lumotlar oqimi', 'Поток живых данных', 'Live data feeds'),
      text: L(
        'Datchiklar, hisoblagichlar va dispetcherlik tizimlaridan keladigan ko‘rsatkichlar modelda real vaqtda yangilanadi.',
        'Показания датчиков, счётчиков и диспетчерских систем обновляются в модели в реальном времени.',
        'Readings from sensors, meters and control systems update in the model in real time.'
      ),
    },
    {
      title: L('Ssenariylar va tahlil', 'Сценарии и анализ', 'Scenarios and analysis'),
      text: L(
        'Yangi qurilish, soya, ko‘rinish yoki suv bosish ssenariylarini modelda sinab, variantlarni solishtirish.',
        'Проверка сценариев новой застройки, затенения, видимости или подтопления и сравнение вариантов в модели.',
        'Test new development, shadow, visibility or flood scenarios in the model and compare the options.'
      ),
    },
  ],
  faq: [
    {
      q: L('Raqamli egizak uchun qanday ma’lumotlar kerak?', 'Какие данные нужны для цифрового двойника?', 'What data does a digital twin need?'),
      a: L(
        'Odatda mavjud GIS qatlamlari, kadastr, loyiha chizmalari va iloji bo‘lsa aerosurat yetarli. Yetishmayotgan qismlarni dron yoki lazer skanerlash bilan to‘ldiramiz. Avval ma’lumotlaringizni ko‘rib chiqib, nima borligi va nima kerakligini aniq aytamiz.',
        'Обычно достаточно имеющихся ГИС-слоёв, кадастра, проектной документации и, по возможности, аэросъёмки. Недостающее дополняем съёмкой с дрона или лазерным сканированием. Сначала изучаем ваши данные и чётко говорим, что уже есть и чего не хватает.',
        'Existing GIS layers, cadastre data, design drawings and, ideally, aerial imagery are usually enough. We fill any gaps with drone survey or laser scanning. We review your data first and tell you exactly what you have and what is missing.'
      ),
    },
    {
      q: L('Egizak qancha vaqtda tayyor bo‘ladi?', 'Сколько времени занимает создание двойника?', 'How long does it take to build a twin?'),
      a: L(
        'Muddat hudud kattaligiga, batafsillik darajasiga va ma’lumotlar holatiga bog‘liq. Odatda bitta mavze yoki obyektdan boshlaymiz, uni ishga tushiramiz, keyin modelni bosqichma-bosqich kengaytiramiz.',
        'Сроки зависят от размера территории, уровня детализации и состояния данных. Обычно начинаем с одного квартала или объекта, запускаем его и затем поэтапно расширяем модель.',
        'Timing depends on the size of the area, the level of detail and the state of your data. We usually start with one district or asset, put it into use, then extend the model in stages.'
      ),
    },
    {
      q: L('Egizakni kim yuritadi?', 'Кто будет поддерживать двойник?', 'Who maintains the twin?'),
      a: L(
        'Egizak sizning jamoangiz qo‘lida qoladi. Biz qatlamlarni yangilash, yangi datchik ulash va sahnani tahrirlashni o‘rgatamiz, kerak bo‘lsa texnik yordamni davom ettiramiz.',
        'Двойник остаётся в руках вашей команды. Мы обучаем обновлять слои, подключать новые датчики и редактировать сцену, а при необходимости продолжаем техническую поддержку.',
        'The twin stays with your team. We train them to update layers, connect new sensors and edit the scene, and we continue technical support if you need it.'
      ),
    },
  ],
  related: ['utility-network', 'geoai', 'gis-deployment'],
}

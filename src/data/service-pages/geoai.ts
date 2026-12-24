import { L } from '@/data/site'
import type { ServicePage } from './types'

export const geoaiPage: ServicePage = {
  slug: 'geoai',
  seo: {
    title: L('GeoAI — geofazoviy sun’iy intellekt servislari', 'GeoAI — геопространственные сервисы ИИ', 'GeoAI — Geospatial AI Services'),
    description: L(
      'Sun’iy yo‘ldosh va aerosuratlardan binolar, dalalar va o‘zgarishlarni sun’iy intellekt bilan avtomatik aniqlash va tasniflash.',
      'Автоматическое распознавание зданий, полей и изменений по спутниковым и аэроснимкам с помощью ИИ, классификация и прогноз.',
      'AI that automatically detects buildings, fields and change in satellite and aerial imagery, with classification and forecasting.'
    ),
  },
  intro: [
    L(
      'Geofazoviy sun’iy intellekt (GeoAI) sun’iy yo‘ldosh, dron va aerosuratlardan kerakli obyektlarni avtomatik ajratib oladi: binolar, yo‘llar, ekin maydonlari, suv havzalari va noqonuniy qurilishlar. Qo‘lda haftalab chiziladigan qatlamlar soatlar ichida tayyor bo‘ladi. Bu kadastr va yer nazorati idoralari, qishloq xo‘jaligi, suv xo‘jaligi va energetika korxonalari uchun katta hududni muntazam kuzatish imkonini beradi.',
      'Геопространственный ИИ (GeoAI) автоматически выделяет нужные объекты на спутниковых снимках, съёмке с дронов и аэрофото: здания, дороги, поля, водоёмы и самовольные постройки. Слои, которые вручную рисовали бы неделями, готовы за часы. Это позволяет кадастровым и земельным службам, аграриям, водному хозяйству и энергетике регулярно отслеживать большие территории.',
      'Geospatial AI (GeoAI) automatically extracts the features you need from satellite, drone and aerial imagery: buildings, roads, fields, water bodies and unauthorised construction. Layers that would take weeks to digitise by hand are ready in hours. That lets cadastre and land agencies, agriculture, water management and energy companies keep regular watch over large areas.'
    ),
    L(
      'GeoAIData Tech vazifani va kerakli aniqlikni belgilaydi, mos suratlarni tanlaydi, so‘ng ArcGIS’ning tayyor modellari yoki mahalliy sharoitga moslab o‘qitilgan o‘z modellarimizdan foydalanadi. Natijalar qo‘lda tekshiriladigan namunalar bilan baholanadi va tayyor GIS qatlami, hisobot yoki dashboard sifatida beriladi. Jarayonni avtomatlashtirib qo‘yamiz, shunda yangi suratlar kelganda tahlil o‘zi takrorlanadi.',
      'GeoAIData Tech определяет задачу и нужную точность, подбирает подходящие снимки и использует готовые модели ArcGIS или собственные модели, дообученные под местные условия. Качество оценивается по выборке, проверенной вручную, а результат передаётся готовым ГИС-слоем, отчётом или дашбордом. Процесс автоматизируется, чтобы при поступлении новых снимков анализ повторялся сам.',
      'GeoAIData Tech defines the task and the accuracy you need, selects suitable imagery, then uses ArcGIS pretrained models or our own models fine-tuned for local conditions. Quality is measured against a hand-checked sample, and the output is delivered as a ready GIS layer, report or dashboard. We automate the pipeline so the analysis reruns itself whenever new imagery arrives.'
    ),
  ],
  deliverables: [
    {
      title: L('Obyektlarni avtomatik aniqlash', 'Автоматическое распознавание объектов', 'Automatic feature extraction'),
      text: L(
        'Binolar, yo‘llar, dalalar va boshqa obyektlar suratdan ajratilib, vektor qatlam sifatida beriladi.',
        'Здания, дороги, поля и другие объекты выделяются по снимку и передаются векторным слоем.',
        'Buildings, roads, fields and other features are extracted from imagery and delivered as a vector layer.'
      ),
    },
    {
      title: L('Yer qoplami tasnifi', 'Классификация земного покрова', 'Land cover classification'),
      text: L(
        'Hudud ekin, o‘rmon, suv, qurilgan va ochiq yer kabi sinflarga ajratilgan xarita.',
        'Карта территории, разделённой на классы: посевы, лес, вода, застройка и открытые земли.',
        'A map of the area split into classes such as cropland, forest, water, built-up and bare land.'
      ),
    },
    {
      title: L('O‘zgarishlar monitoringi', 'Мониторинг изменений', 'Change monitoring'),
      text: L(
        'Ikki davr suratlari solishtirilib, yangi qurilish, kesilgan daraxtlar yoki o‘zgargan ekinlar ko‘rsatiladi.',
        'Сравнение снимков двух периодов показывает новую застройку, вырубку или смену культур.',
        'Two image dates are compared to reveal new construction, tree loss or crop changes.'
      ),
    },
    {
      title: L('Avtomatik tahlil jarayoni', 'Автоматический конвейер анализа', 'Automated analysis pipeline'),
      text: L(
        'Yangi suratlar kelganda tahlil o‘zi ishga tushadi va natija GIS’da yangilanadi.',
        'При поступлении новых снимков анализ запускается сам, а результат обновляется в ГИС.',
        'When new imagery arrives the analysis runs on its own and the result updates in your GIS.'
      ),
    },
  ],
  faq: [
    {
      q: L('Natijalar qanchalik aniq bo‘ladi?', 'Насколько точны результаты?', 'How accurate are the results?'),
      a: L(
        'Aniqlik surat sifati, obyekt turi va hududga bog‘liq. Shuning uchun har bir loyihada qo‘lda tekshirilgan namuna bilan aniqlikni o‘lchab, raqamini sizga ochiq ko‘rsatamiz. Kerakli darajaga yetmasa, modelni qo‘shimcha o‘qitamiz.',
        'Точность зависит от качества снимков, типа объектов и территории. Поэтому в каждом проекте мы измеряем её на выборке, проверенной вручную, и открыто показываем вам цифры. Если уровень недостаточен, дообучаем модель.',
        'Accuracy depends on image quality, feature type and terrain. That is why we measure it against a hand-checked sample on every project and show you the figures openly. If it falls short, we train the model further.'
      ),
    },
    {
      q: L('Suratlarni kim ta’minlaydi?', 'Кто предоставляет снимки?', 'Who provides the imagery?'),
      a: L(
        'Ochiq sun’iy yo‘ldosh ma’lumotlari bilan ishlay olamiz, sizda mavjud dron yoki aerosuratlardan ham foydalanamiz. Yuqori aniqlik kerak bo‘lsa, tijorat suratlarini xarid qilishda yordam beramiz.',
        'Мы работаем с открытыми спутниковыми данными и с вашими снимками с дронов или аэросъёмки. Если нужна высокая детализация, помогаем с закупкой коммерческих снимков.',
        'We can work with open satellite data and with drone or aerial imagery you already have. If you need high resolution, we help you source commercial imagery.'
      ),
    },
    {
      q: L('Ma’lumotlarimiz tashqariga chiqadimi?', 'Уходят ли наши данные наружу?', 'Do our data leave our premises?'),
      a: L(
        'Shart emas. Modellar sizning serveringizda yoki yopiq muhitda ishga tushirilishi mumkin, shunda suratlar va natijalar tashkilotingiz ichida qoladi.',
        'Не обязательно. Модели можно запускать на вашем сервере или в закрытом контуре, тогда снимки и результаты остаются внутри организации.',
        'Not necessarily. Models can run on your own servers or in a closed environment, so imagery and results stay inside your organisation.'
      ),
    },
  ],
  related: ['digital-twin', 'gis-apps', 'esri-consulting'],
}

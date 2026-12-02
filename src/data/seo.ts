import { L, type Localized } from '@/data/site'

export type PageKey = '' | 'about' | 'services' | 'projects' | 'technologies' | 'careers' | 'careers/apply' | 'contact' | 'privacy-policy' | 'terms'

export const pageSeo: Record<PageKey, { title: Localized; description: Localized }> = {
  "": {
    title: L("GeoAIData Tech — GIS tizimlari va geoportallar, Toshkent", "GeoAIData Tech — ГИС-системы и геопорталы в Ташкенте", "GeoAIData Tech — GIS & Geoportal Development in Uzbekistan"),
    description: L("Toshkentdagi GeoAIData Tech: GIS tizimlari, ArcGIS Enterprise, geoportallar, interaktiv xaritalar va sun’iy yo‘ldosh monitoringi davlat va biznes uchun.", "GeoAIData Tech в Ташкенте: разработка геоинформационных систем (ГИС), ArcGIS Enterprise, геопорталов, веб-карт и спутникового мониторинга для госсектора и бизнеса.", "GeoAIData Tech builds GIS systems, ArcGIS Enterprise solutions, geoportals, interactive web maps and satellite monitoring for government and business in Tashkent, Uzbekistan."),
  },
  "about": {
    title: L("Biz haqimizda — geoaxborot kompaniyasi", "О компании — геоинформационные технологии", "About Us — Geospatial Technology Company"),
    description: L("GeoAIData Tech — Toshkentdagi geoaxborot tizimlari kompaniyasi. Jamoamiz, tajribamiz va hududiy ma’lumotlarni boshqaruv qarorlariga aylantirish yondashuvimiz.", "GeoAIData Tech — компания из Ташкента, разрабатывающая геоинформационные системы. Наша команда, опыт и подход к пространственным данным.", "GeoAIData Tech is a Tashkent-based geospatial technology company. Meet our team and learn how we turn spatial data into decisions."),
  },
  "services": {
    title: L("Xizmatlar — GIS, ArcGIS va geoportallar", "Услуги — ГИС, ArcGIS и геопорталы", "Services — GIS, ArcGIS & Geoportals"),
    description: L("GIS tizimlarini ishlab chiqish, ArcGIS yechimlari, geoportallar, veb-xaritalar, masofadan zondlash, mobil GIS va GIS konsalting xizmatlari.", "Разработка ГИС-систем, решения ArcGIS, геопорталы, интерактивные веб-карты, дистанционное зондирование, мобильные ГИС и ГИС-консалтинг.", "GIS system development, ArcGIS solutions, geoportals, interactive web maps, remote sensing, mobile GIS apps and GIS consulting."),
  },
  "projects": {
    title: L("Loyihalar — GIS va monitoring keyslari", "Проекты — кейсы ГИС и мониторинга", "Projects — GIS & Monitoring Case Studies"),
    description: L("Suv resurslari monitoringi, agromonitoring va onlayn geoportallar: O‘zbekistonda amalga oshirilgan GIS va sun’iy yo‘ldosh loyihalari.", "Мониторинг водных ресурсов, агромониторинг и онлайн-геопорталы: реализованные проекты ГИС и спутникового мониторинга в Узбекистане.", "Water resource monitoring, agricultural monitoring and online geoportals: GIS and satellite projects delivered in Uzbekistan."),
  },
  "technologies": {
    title: L("Texnologiyalar — GIS texnologik steki", "Технологии — стек ГИС-разработки", "Technologies — Our GIS Technology Stack"),
    description: L("Biz foydalanadigan GIS va veb texnologiyalar: ArcGIS, fazoviy ma’lumotlar bazalari, veb-xarita kutubxonalari va sun’iy yo‘ldosh tasvirlarini qayta ishlash.", "ГИС и веб-технологии, которые мы используем: ArcGIS, пространственные базы данных, библиотеки веб-карт и обработка спутниковых снимков.", "The GIS and web technologies we use: ArcGIS, spatial databases, web mapping libraries and satellite imagery processing."),
  },
  "careers": {
    title: L("Karyera — GIS sohasida ish o‘rinlari", "Карьера — вакансии в сфере ГИС", "Careers — GIS Jobs in Tashkent"),
    description: L("GeoAIData Tech jamoasiga qo‘shiling: Toshkentda GIS dasturchilari, tahlilchilar va veb-ishlab chiquvchilar uchun bo‘sh ish o‘rinlari.", "Присоединяйтесь к GeoAIData Tech: вакансии для ГИС-разработчиков, аналитиков и веб-разработчиков в Ташкенте.", "Join GeoAIData Tech: open positions for GIS developers, analysts and web engineers in Tashkent, Uzbekistan."),
  },
  "careers/apply": {
    title: L("Ishga ariza topshirish", "Отправить заявку на работу", "Apply for a Job"),
    description: L("GeoAIData Tech jamoasiga ariza yuboring: tajribangiz, qiziqishlaringiz va yaratmoqchi bo‘lgan tizimlaringiz haqida yozing.", "Отправьте заявку в GeoAIData Tech: расскажите о своём опыте, интересах и системах, которые хотите создавать.", "Apply to join GeoAIData Tech: tell us about your experience, your interests and the systems you want to build."),
  },
  "contact": {
    title: L("Aloqa — GIS loyihasini muhokama qilish", "Контакты — обсудить ГИС-проект", "Contact — Discuss Your GIS Project"),
    description: L("GeoAIData Tech bilan bog‘laning: +998 90 186 14 11. Toshkent viloyati, Zangiota tumani. GIS, geoportal yoki ArcGIS loyihangizni muhokama qilamiz.", "Свяжитесь с GeoAIData Tech: +998 90 186 14 11. Ташкентская область, Зангиотинский район. Обсудим ваш ГИС-, геопортал- или ArcGIS-проект.", "Contact GeoAIData Tech: +998 90 186 14 11. Zangiota District, Tashkent Region. Let’s discuss your GIS, geoportal or ArcGIS project."),
  },
  "privacy-policy": {
    title: L("Maxfiylik siyosati", "Политика конфиденциальности", "Privacy Policy"),
    description: L("GeoAIData Tech veb-saytida shaxsiy ma’lumotlar qanday yig‘ilishi, ishlatilishi va himoyalanishi haqida ma’lumot.", "Как GeoAIData Tech собирает, использует и защищает персональные данные посетителей сайта.", "How GeoAIData Tech collects, uses and protects the personal data of visitors to this website."),
  },
  "terms": {
    title: L("Foydalanish shartlari", "Условия использования", "Terms of Use"),
    description: L("GeoAIData Tech veb-saytidan foydalanish shartlari va qoidalari: kontent, mas’uliyat va aloqa ma’lumotlari.", "Условия и правила использования сайта GeoAIData Tech: контент, ответственность и контакты.", "Terms and conditions for using the GeoAIData Tech website: content, liability and contact details."),
  },
}

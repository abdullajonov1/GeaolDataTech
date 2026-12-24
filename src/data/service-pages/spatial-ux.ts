import { L } from '@/data/site'
import type { ServicePage } from './types'

export const spatialUxPage: ServicePage = {
  slug: 'spatial-ux',
  seo: {
    title: L('Fazoviy UX/UI — xarita interfeyslari dizayni', 'Пространственный UX/UI — дизайн карт', 'Spatial UX/UI — Map Interface Design'),
    description: L(
      'Geoportal, GIS ilova va dashboardlar uchun UX tadqiqot, xarita interfeysi dizayni, kartografik uslub va interaktiv prototiplar.',
      'UX-исследование, дизайн картографических интерфейсов, картографический стиль и интерактивные прототипы для ГИС и геопорталов.',
      'UX research, map interface design, cartographic styling and interactive prototypes for geoportals, GIS apps and dashboards.'
    ),
  },
  intro: [
    L(
      'Eng to‘liq ma’lumotli GIS ham, agar foydalanuvchi kerakli qatlamni topa olmasa yoki belgilarni tushunmasa, ishlatilmay qoladi. Fazoviy UX/UI dizayn xarita interfeysini odamlar qanday fikrlashi va ishlashiga moslaydi: qaysi qatlam birinchi ko‘rinadi, filtr qayerda turadi, ranglar va belgilar nimani anglatadi. Bu geoportallar, dispetcherlik tizimlari va boshqaruv dashboardlari uchun ayniqsa muhim.',
      'Даже ГИС с самыми полными данными остаётся без дела, если пользователь не может найти нужный слой или не понимает условных знаков. Пространственный UX/UI-дизайн подстраивает картографический интерфейс под то, как люди думают и работают: какой слой виден первым, где находится фильтр, что означают цвета и знаки. Особенно это важно для геопорталов, диспетчерских систем и управленческих дашбордов.',
      'Even the most complete GIS goes unused if people cannot find the layer they need or read the symbols. Spatial UX/UI design shapes a map interface around how people think and work: which layer shows first, where the filter sits, what colours and symbols mean. It matters most for geoportals, dispatch systems and management dashboards.'
    ),
    L(
      'GeoAIData Tech haqiqiy foydalanuvchilar bilan suhbat va kuzatuvdan boshlaydi, ularning kundalik vazifalarini aniqlaydi. So‘ng interfeys tuzilmasi, kartografik uslub va komponentlar to‘plamini loyihalaymiz, interaktiv prototipni foydalanuvchilarda sinab ko‘ramiz. Dasturchilarga tayyor maketlar va dizayn tizimi topshiriladi, shunda interfeys loyiha davomida bir xil sifatda qoladi.',
      'GeoAIData Tech начинает с интервью и наблюдения за реальными пользователями и выясняет их ежедневные задачи. Затем проектируем структуру интерфейса, картографический стиль и библиотеку компонентов и проверяем интерактивный прототип на пользователях. Разработчики получают готовые макеты и дизайн-систему, поэтому интерфейс остаётся единым на всём протяжении проекта.',
      'GeoAIData Tech starts with interviews and observation of real users to understand their daily tasks. We then design the interface structure, the cartographic style and a component library, and test an interactive prototype with users. Developers receive finished layouts and a design system, so the interface stays consistent throughout the project.'
    ),
  ],
  deliverables: [
    {
      title: L('Foydalanuvchi tadqiqoti', 'Исследование пользователей', 'User research'),
      text: L(
        'Suhbatlar va kuzatuvlar asosida kim, qachon va nima uchun xaritadan foydalanishi aniq tavsiflanadi.',
        'По интервью и наблюдениям описывается, кто, когда и зачем пользуется картой.',
        'Interviews and observation produce a clear picture of who uses the map, when and why.'
      ),
    },
    {
      title: L('Interfeys maketlari', 'Макеты интерфейса', 'Interface layouts'),
      text: L(
        'Kompyuter, planshet va telefon uchun barcha ekranlar, holatlar va xato xabarlari.',
        'Все экраны, состояния и сообщения об ошибках для компьютера, планшета и телефона.',
        'Every screen, state and error message for desktop, tablet and phone.'
      ),
    },
    {
      title: L('Kartografik uslub', 'Картографический стиль', 'Cartographic style'),
      text: L(
        'Qatlamlar uchun ranglar, belgilar, yozuvlar va masshtabga qarab ko‘rinish qoidalari.',
        'Цвета, условные знаки, подписи и правила отображения слоёв в зависимости от масштаба.',
        'Colours, symbols, labels and scale-dependent display rules for every layer.'
      ),
    },
    {
      title: L('Dizayn tizimi', 'Дизайн-система', 'Design system'),
      text: L(
        'Tugmalar, panellar, legenda va filtrlardan iborat qayta ishlatiladigan komponentlar to‘plami.',
        'Библиотека переиспользуемых компонентов: кнопки, панели, легенда и фильтры.',
        'A reusable component library of buttons, panels, legends and filters.'
      ),
    },
  ],
  faq: [
    {
      q: L('Mavjud tizimimizni qayta dizayn qila olasizmi?', 'Можете переработать дизайн существующей системы?', 'Can you redesign our existing system?'),
      a: L(
        'Ha. Avval joriy interfeysni foydalanuvchilar bilan birga ko‘rib chiqib, eng ko‘p vaqt yo‘qotiladigan joylarni topamiz. Qayta dizaynni o‘sha joylardan boshlaymiz.',
        'Да. Сначала разбираем текущий интерфейс вместе с пользователями и находим места, где теряется больше всего времени. С них и начинаем переработку.',
        'Yes. We first review the current interface with its users and find where the most time is lost, and the redesign starts there.'
      ),
    },
    {
      q: L('Dizaynni ishlab chiqishni ham o‘zingiz qilasizmi?', 'Вы и разрабатываете по своему дизайну?', 'Do you also build what you design?'),
      a: L(
        'Ha, GIS ilovalar jamoamiz dizaynni to‘g‘ridan-to‘g‘ri ishlab chiqishga o‘tkazadi. Agar o‘z dasturchilaringiz bo‘lsa, ularga maket va dizayn tizimini topshirib, savollariga javob beramiz.',
        'Да, наша команда ГИС-приложений сразу переводит дизайн в разработку. Если у вас свои разработчики, передаём им макеты и дизайн-систему и отвечаем на вопросы.',
        'Yes, our GIS apps team takes the design straight into development. If you have your own developers, we hand over the layouts and design system and answer their questions.'
      ),
    },
    {
      q: L('Dizayn foydalanuvchilarda qanday sinaladi?', 'Как дизайн проверяется на пользователях?', 'How is the design tested with users?'),
      a: L(
        'Interaktiv prototipda foydalanuvchilarga haqiqiy vazifalar beramiz va ular qayerda qiynalayotganini kuzatamiz. Topilgan muammolar keyingi variantda tuzatiladi.',
        'В интерактивном прототипе даём пользователям реальные задачи и наблюдаем, где они затрудняются. Найденные проблемы исправляем в следующей версии.',
        'We give users real tasks in an interactive prototype and watch where they struggle. The problems we find are fixed in the next version.'
      ),
    },
  ],
  related: ['gis-apps', 'digital-twin', 'esri-consulting'],
}

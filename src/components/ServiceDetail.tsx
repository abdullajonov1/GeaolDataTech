import Link from 'next/link'
import { Reveal } from '@/components/Effects'
import { InteriorCTA, PageHero } from '@/components/PageShell'
import { services, tx, ui, type Localized } from '@/data/site'
import type { ServicePage } from '@/data/service-pages/types'
import type { Locale } from '@/lib/i18n'
import styles from './ServiceDetail.module.css'

type Service = (typeof services)[number]

const L3 = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en })

const CREDITS: Record<string, string> = {
  'gis-systems': 'ArcGIS Map Viewer',
  arcgis: 'ArcGIS Map Viewer',
  geoportals: '© OpenStreetMap',
  'web-maps': '© OpenStreetMap',
}

const COPY = {
  eyebrow: L3('XIZMATLAR', 'УСЛУГИ', 'SERVICES'),
  about: L3('Xizmat haqida', 'Об услуге', 'About this service'),
  deliverables: L3('Natijada nima olasiz', 'Что вы получите', 'What you get'),
  process: L3('Qanday ishlaymiz', 'Как мы работаем', 'How we work'),
  faq: L3('Ko‘p beriladigan savollar', 'Частые вопросы', 'Frequently asked questions'),
  related: L3('Boshqa xizmatlar', 'Другие услуги', 'Other services'),
  cta: L3('Loyihangizni muhokama qilaylik.', 'Обсудим ваш проект.', 'Let’s discuss your project.'),
}

const STEPS: Record<Locale, readonly (readonly [string, string])[]> = {
  uz: [
    ['Tahlil', 'Talablar, ma’lumotlar va foydalanuvchilarni o‘rganamiz.'],
    ['Loyihalash', 'Arxitektura, ma’lumot modeli va interfeysni kelishamiz.'],
    ['Ishlab chiqish', 'Bosqichma-bosqich yetkazamiz va har bosqich natijasini ko‘rsatamiz.'],
    ['Qo‘llab-quvvatlash', 'Joriy qilish, o‘qitish va texnik yordam.'],
  ],
  ru: [
    ['Анализ', 'Изучаем задачи, данные и пользователей.'],
    ['Проектирование', 'Согласуем архитектуру, модель данных и интерфейс.'],
    ['Разработка', 'Поставляем по этапам и показываем результат каждого.'],
    ['Поддержка', 'Внедрение, обучение и техническая поддержка.'],
  ],
  en: [
    ['Discovery', 'We study your goals, data and users.'],
    ['Design', 'We agree on the architecture, data model and interface.'],
    ['Build', 'We deliver in stages and demo each one.'],
    ['Support', 'Rollout, training and technical support.'],
  ],
}

const imageSrc = (slug: string) => `/images/services/${slug}.jpg?v=3`
const imagePosition = (slug: string) => (slug === 'arcgis' ? { objectPosition: '82% center' } : undefined)

export function ServiceDetail({
  locale,
  service,
  page,
  index,
}: {
  locale: Locale
  service: Service
  page: ServicePage
  index: number
}) {
  const title = tx(service.title, locale)
  const credit = CREDITS[service.slug]
  const related = page.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s))

  return (
    <div className={styles.detail}>
      <PageHero
        locale={locale}
        index={`02.${index + 1}`}
        eyebrow={tx(COPY.eyebrow, locale)}
        title={title}
        text={tx(service.summary, locale)}
      />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.overview}>
            <Reveal from="up">
              <nav aria-label="Breadcrumb" className={styles.crumbs}>
                <Link href={`/${locale}/services`}>{ui[locale].nav[2]}</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{title}</span>
              </nav>
              <h2 className={styles.h2}>{tx(COPY.about, locale)}</h2>
              {page.intro.map((p, i) => (
                <p key={i} className={styles.intro}>
                  {tx(p, locale)}
                </p>
              ))}
              <ul className={styles.chips}>
                {service.capabilities.map((c) => (
                  <li key={c.en}>{tx(c, locale)}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <img
                className={styles.photo}
                src={imageSrc(service.slug)}
                alt={title}
                width={1200}
                height={900}
                style={imagePosition(service.slug)}
              />
              {credit ? <span className={styles.credit}>{credit}</span> : null}
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.band}`}>
        <div className={styles.container}>
          <Reveal from="up">
            <h2 className={styles.h2}>{tx(COPY.deliverables, locale)}</h2>
            <ul className={styles.deliverables}>
              {page.deliverables.map((d) => (
                <li key={d.title.en}>
                  <h3>{tx(d.title, locale)}</h3>
                  <p>{tx(d.text, locale)}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal from="up">
            <h2 className={styles.h2}>{tx(COPY.process, locale)}</h2>
            <ol className={styles.steps}>
              {STEPS[locale].map(([name, text]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="faq-section">
        <h2>{tx(COPY.faq, locale)}</h2>
        {page.faq.map((f, i) => (
          <details key={f.q.en}>
            <summary>
              <span>0{i + 1}</span>
              {tx(f.q, locale)}
              <b>+</b>
            </summary>
            <p>{tx(f.a, locale)}</p>
          </details>
        ))}
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal from="up">
            <h2 className={styles.h2}>{tx(COPY.related, locale)}</h2>
            <div className={styles.related}>
              {related.map((r) => (
                <Link key={r.slug} data-related href={`/${locale}/services/${r.slug}`} className={styles.card}>
                  <span className={styles.thumb}>
                    <img
                      src={imageSrc(r.slug)}
                      alt=""
                      width={1200}
                      height={675}
                      loading="lazy"
                      style={imagePosition(r.slug)}
                    />
                  </span>
                  <h3>{tx(r.title, locale)}</h3>
                  <p>{tx(r.summary, locale)}</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <InteriorCTA locale={locale} title={tx(COPY.cta, locale)} />
    </div>
  )
}

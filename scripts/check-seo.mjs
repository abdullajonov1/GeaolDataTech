#!/usr/bin/env node
// SEO checker: node scripts/check-seo.mjs [robots|sitemap|meta|jsonld|og|all]
const BASE = (process.env.BASE || 'http://localhost:3000').replace(/\/+$/, '');
const EXPECTED_SITE = (process.env.EXPECTED_SITE || 'https://geoaidata.uz').replace(/\/+$/, '');
const GROUPS = ['robots', 'sitemap', 'meta', 'jsonld', 'og'];
const LOCALES = ['uz', 'ru', 'en'];
const SERVICE_SLUGS = ['digital-twin', 'utility-network', 'gis-apps', 'geoai', 'spatial-ux', 'esri-consulting', 'gis-deployment'];
const PATHS = ['', 'about', 'services', 'projects', 'technologies', 'contact', 'privacy-policy', 'terms', 'projects/space-water-monitoring', ...SERVICE_SLUGS.map((s) => `services/${s}`)];
const MIN_SITEMAP_LOCS = 51; // 8 pages + 7 services per locale, plus projects (careers hidden)
const SERVICE_PAGE = '/uz/services/utility-network';
const MIN_FAQ_ITEMS = 3;
const DESC_MIN = 50;
const DESC_MAX = 180;
const LASTMOD_DELAY_MS = 1100;
const FORBIDDEN = 'geoldatatech';
const JSONLD_PAGES = ['/uz', '/ru', '/en', '/uz/projects/space-water-monitoring', '/uz/services/utility-network'];
const PROJECT_PAGE = '/uz/projects/space-water-monitoring';
const BREADCRUMB_ITEMS = 3;

const failures = [];
let checks = 0;

function check(ok, group, url, reason) {
  checks += 1;
  if (!ok) failures.push(`FAIL ${group} ${url}: ${reason}`);
}

async function get(pathOrUrl) {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : BASE + pathOrUrl;
  try {
    const res = await fetch(url, { redirect: 'manual' });
    return { res, url, status: res.status, type: res.headers.get('content-type') || '' };
  } catch (err) {
    return { res: null, url, status: 0, type: '', error: String(err.message || err) };
  }
}

async function getText(path, group) {
  const r = await get(path);
  if (!r.res) {
    check(false, group, path, `fetch error ${r.error}`);
    return null;
  }
  const body = await r.res.text();
  check(!body.includes(FORBIDDEN), group, path, `body contains ${FORBIDDEN}`);
  r.body = body;
  return r;
}

function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][-\w:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3]);
  }
  return out;
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => attrs(m[0]));
}

function metaContent(html, key, value) {
  const hit = tags(html, 'meta').find((a) => a[key]?.toLowerCase() === value);
  return hit?.content;
}

const stripSlash = (s) => s.replace(/\/+$/, '');

async function checkRobots() {
  const r = await getText('/robots.txt', 'robots');
  if (!r) return;
  check(r.status === 200, 'robots', '/robots.txt', `status ${r.status}`);
  const lines = r.body.split(/\r?\n/).map((l) => l.trim());
  check(lines.includes(`Sitemap: ${EXPECTED_SITE}/sitemap.xml`), 'robots', '/robots.txt', `missing Sitemap: ${EXPECTED_SITE}/sitemap.xml`);
  check(lines.includes('Disallow: /api/'), 'robots', '/robots.txt', 'missing Disallow: /api/');
}

const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<]*?)\s*<\/loc>/g)].map((m) => decode(m[1]));
const lastmods = (xml) => [...xml.matchAll(/<lastmod>\s*([^<]*?)\s*<\/lastmod>/g)].map((m) => m[1]);

async function checkSitemap() {
  const r = await getText('/sitemap.xml', 'sitemap');
  if (!r) return;
  const url = '/sitemap.xml';
  check(r.status === 200, 'sitemap', url, `status ${r.status}`);
  const list = locs(r.body);
  for (const loc of list) check(loc.startsWith(EXPECTED_SITE), 'sitemap', url, `loc not on ${EXPECTED_SITE}: ${loc}`);
  check(list.length >= MIN_SITEMAP_LOCS, 'sitemap', url, `only ${list.length} locs`);
  for (const want of ['/uz', '/ru/services', '/en/contact', '/ru/services/gis-apps']) {
    check(list.includes(EXPECTED_SITE + want), 'sitemap', url, `missing loc ${EXPECTED_SITE + want}`);
  }
  check(r.body.includes('hreflang="ru"'), 'sitemap', url, 'missing hreflang="ru"');
  check(r.body.includes('hreflang="x-default"'), 'sitemap', url, 'missing hreflang="x-default"');
  await new Promise((resolve) => setTimeout(resolve, LASTMOD_DELAY_MS));
  const second = await getText('/sitemap.xml', 'sitemap');
  if (!second) return;
  check(JSON.stringify(lastmods(r.body)) === JSON.stringify(lastmods(second.body)), 'sitemap', url, 'lastmod values differ between fetches');
}

function checkPageMeta(html, locale, path, url) {
  const canonical = `${EXPECTED_SITE}/${locale}${path ? '/' + path : ''}`;
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').trim());
  check(title.length > 0, 'meta', url, 'empty title');
  const desc = metaContent(html, 'name', 'description') || '';
  check(desc.length >= DESC_MIN && desc.length <= DESC_MAX, 'meta', url, `description length ${desc.length}`);
  const links = tags(html, 'link');
  const canon = links.find((a) => a.rel?.toLowerCase() === 'canonical')?.href;
  check(canon === canonical, 'meta', url, `canonical ${canon} !== ${canonical}`);
  const alts = links.filter((a) => a.rel?.toLowerCase() === 'alternate' && a.hreflang);
  const altFor = (lang) => alts.find((a) => a.hreflang.toLowerCase() === lang)?.href;
  for (const lang of [...LOCALES, 'x-default']) {
    const href = altFor(lang);
    check(href !== undefined, 'meta', url, `missing alternate ${lang}`);
    if (href === undefined) continue;
    const expected = lang === 'x-default'
      ? `${EXPECTED_SITE}/${path}`
      : `${EXPECTED_SITE}/${lang}${path ? '/' + path : ''}`;
    const same = lang === 'x-default' ? stripSlash(href) === stripSlash(expected) : href === expected;
    check(same, 'meta', url, `alternate ${lang} ${href} !== ${expected}`);
  }
  const ogUrl = metaContent(html, 'property', 'og:url');
  check(ogUrl === canonical, 'meta', url, `og:url ${ogUrl} !== ${canonical}`);
  check(Boolean(metaContent(html, 'property', 'og:locale')), 'meta', url, 'missing og:locale');
  return { title, desc };
}

function checkUnique(values, label) {
  const seen = new Map();
  for (const { url, value } of values) {
    if (!seen.has(value)) seen.set(value, []);
    seen.get(value).push(url);
  }
  for (const [value, urls] of seen) {
    check(urls.length === 1, 'meta', urls.join(','), `duplicate ${label}: ${value.slice(0, 60)}`);
  }
}

async function checkMeta() {
  const titles = [];
  const descs = [];
  for (const locale of LOCALES) {
    for (const path of PATHS) {
      const url = `/${locale}${path ? '/' + path : ''}`;
      const r = await getText(url, 'meta');
      if (!r) continue;
      check(r.status === 200, 'meta', url, `status ${r.status}`);
      if (r.status !== 200) continue;
      const { title, desc } = checkPageMeta(r.body, locale, path, url);
      titles.push({ url, value: title });
      descs.push({ url, value: desc });
    }
  }
  checkUnique(titles, 'title');
  checkUnique(descs, 'description');
}

function parseJsonLd(html, url) {
  const nodes = [];
  const re = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const m of html.matchAll(re)) {
    try {
      const data = JSON.parse(m[1]);
      for (const item of Array.isArray(data) ? data : [data]) {
        if (Array.isArray(item?.['@graph'])) nodes.push(...item['@graph']);
        else nodes.push(item);
      }
    } catch (err) {
      check(false, 'jsonld', url, `invalid JSON-LD: ${err.message}`);
    }
  }
  return nodes;
}

const hasType = (n, type) => [].concat(n?.['@type'] ?? []).includes(type);

function checkHomeJsonLd(nodes, url) {
  const org = nodes.find((n) => hasType(n, 'Organization'));
  check(Boolean(org), 'jsonld', url, 'missing Organization');
  if (org) {
    check(String(org.url || '').startsWith(EXPECTED_SITE), 'jsonld', url, `Organization url ${org.url}`);
    const logo = typeof org.logo === 'string' ? org.logo : org.logo?.url;
    check(/^https?:\/\//.test(logo || ''), 'jsonld', url, `Organization logo not absolute: ${logo}`);
  }
  check(nodes.some((n) => hasType(n, 'WebSite')), 'jsonld', url, 'missing WebSite');
  const ps = nodes.find((n) => hasType(n, 'ProfessionalService'));
  check(Boolean(ps), 'jsonld', url, 'missing ProfessionalService');
  if (ps) {
    for (const key of ['address', 'geo', 'telephone']) check(Boolean(ps[key]), 'jsonld', url, `ProfessionalService missing ${key}`);
  }
}

function checkProjectJsonLd(nodes, url) {
  const bc = nodes.find((n) => hasType(n, 'BreadcrumbList'));
  check(Boolean(bc), 'jsonld', url, 'missing BreadcrumbList');
  if (bc) {
    const count = bc.itemListElement?.length;
    check(count === BREADCRUMB_ITEMS, 'jsonld', url, `BreadcrumbList has ${count} items`);
  }
}

function checkServiceJsonLd(nodes, url) {
  const service = nodes.find((n) => hasType(n, 'Service'));
  check(Boolean(service), 'jsonld', url, 'missing Service');
  if (service) {
    const providerId = String(service.provider?.['@id'] || '');
    check(providerId.endsWith('#organization'), 'jsonld', url, `Service provider @id ${providerId}`);
  }
  checkProjectJsonLd(nodes, url);
  const faq = nodes.find((n) => hasType(n, 'FAQPage'));
  check(Boolean(faq), 'jsonld', url, 'missing FAQPage');
  if (faq) {
    const count = faq.mainEntity?.length ?? 0;
    check(count >= MIN_FAQ_ITEMS, 'jsonld', url, `FAQPage has ${count} questions`);
  }
}

async function checkJsonLd() {
  for (const url of JSONLD_PAGES) {
    const r = await getText(url, 'jsonld');
    if (!r) continue;
    check(r.status === 200, 'jsonld', url, `status ${r.status}`);
    const nodes = parseJsonLd(r.body, url);
    if (url === SERVICE_PAGE) checkServiceJsonLd(nodes, url);
    else if (url === PROJECT_PAGE) checkProjectJsonLd(nodes, url);
    else checkHomeJsonLd(nodes, url);
  }
}

async function checkOg() {
  for (const page of ['/uz', '/ru', '/en']) {
    const r = await getText(page, 'og');
    if (!r) continue;
    const image = metaContent(r.body, 'property', 'og:image');
    check(Boolean(image) && image.startsWith(EXPECTED_SITE), 'og', page, `og:image ${image}`);
    if (!image) continue;
    let local;
    try {
      const u = new URL(image);
      local = u.pathname + u.search;
    } catch {
      check(false, 'og', page, `og:image not a URL: ${image}`);
      continue;
    }
    const img = await get(local);
    check(img.status === 200, 'og', local, `status ${img.status}`);
    check(img.type.startsWith('image/png'), 'og', local, `content-type ${img.type}`);
    if (img.res) await img.res.arrayBuffer();
  }
}

const RUNNERS = { robots: checkRobots, sitemap: checkSitemap, meta: checkMeta, jsonld: checkJsonLd, og: checkOg };

async function main() {
  const group = process.argv[2] || 'all';
  if (group !== 'all' && !GROUPS.includes(group)) {
    console.error(`Unknown group ${group}. Use ${GROUPS.join('|')}|all`);
    process.exit(2);
  }
  for (const name of group === 'all' ? GROUPS : [group]) await RUNNERS[name]();
  if (failures.length) {
    console.log(failures.join('\n'));
    process.exit(1);
  }
  console.log(`OK ${checks} checks`);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});

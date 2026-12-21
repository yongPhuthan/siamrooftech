#!/usr/bin/env node

import { readdir, readFile } from 'node:fs/promises';

const args = new Map(
  process.argv.slice(2).map((arg) => {
    const [key, value] = arg.split('=');
    return [key.replace(/^--/, ''), value || true];
  })
);

const environment = String(args.get('environment') || process.env.SEO_QA_ENVIRONMENT || 'local');
const expectedOrigins = {
  local: 'http://localhost:3000',
  staging: 'https://staging.siamrooftech.com',
  production: 'https://www.siamrooftech.com',
};
if (!Object.hasOwn(expectedOrigins, environment)) throw new Error(`Unknown SEO QA environment: ${environment}`);
const canonicalOrigin = expectedOrigins[environment];
const baseUrl = String(args.get('base') || process.env.SEO_QA_BASE_URL || canonicalOrigin);
const headers = {};
if (process.env.CF_ACCESS_CLIENT_ID && process.env.CF_ACCESS_CLIENT_SECRET) {
  headers['CF-Access-Client-Id'] = process.env.CF_ACCESS_CLIENT_ID;
  headers['CF-Access-Client-Secret'] = process.env.CF_ACCESS_CLIENT_SECRET;
}

const pages = [
  { path: '/', canonical: canonicalOrigin, schema: ['LocalBusiness', 'FAQPage'] },
  { path: '/contact', canonical: `${canonicalOrigin}/contact` },
  { path: '/projects', canonical: `${canonicalOrigin}/projects`, schema: ['CollectionPage'] },
  { path: '/articles', canonical: `${canonicalOrigin}/articles` },
  { path: '/services/retractable-awning', canonical: `${canonicalOrigin}/services/retractable-awning`, schema: ['Service', 'FAQPage'] },
  { path: '/services/electric-retractable-awning', canonical: `${canonicalOrigin}/services/electric-retractable-awning`, schema: ['Service', 'FAQPage'] },
  { path: '/services/retractable-awning/bangkok', canonical: `${canonicalOrigin}/services/retractable-awning/bangkok`, schema: ['Service', 'FAQPage'] },
  { path: '/services/retractable-awning/nonthaburi', canonical: `${canonicalOrigin}/services/retractable-awning/nonthaburi`, schema: ['Service', 'FAQPage'] },
  { path: '/services/retractable-awning/pathum-thani', canonical: `${canonicalOrigin}/services/retractable-awning/pathum-thani`, schema: ['Service', 'FAQPage'] },
];

const legacyRedirects = [
  ['/%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%81%E0%B9%87%E0%B8%9A%E0%B9%84%E0%B8%94%E0%B9%89', '/services/retractable-awning'],
  ['/%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B9%84%E0%B8%9F%E0%B8%9F%E0%B9%89%E0%B8%B2', '/services/electric-retractable-awning'],
  ['/%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%81%E0%B9%87%E0%B8%9A%E0%B9%84%E0%B8%94%E0%B9%89/%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E', '/services/retractable-awning/bangkok'],
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function getAttr(html, patterns) {
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return match[1];
  }

  return '';
}

async function fetchPath(path, options = {}) {
  // Pace remote checks slightly so 90+ rapid QA requests do not hit Cloudflare Worker burst limits.
  if (environment !== 'local') {
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  try {
    return await fetch(new URL(path, baseUrl), {
      headers,
      redirect: 'manual',
      ...options,
    });
  } catch (error) {
    throw new Error(`Cannot fetch ${baseUrl}${path}. Start the app first, e.g. "yarn start -p 3000". ${error.message}`);
  }
}


const retiredProjectPaths = [
  '/portfolio',
  '/portfolio/LQfEBn95phGTTk9y7dsx',
  `/portfolio/category/${encodeURIComponent('ร้านอาหาร')}`,
  '/works',
  '/works/LQfEBn95phGTTk9y7dsx',
  '/works/not-a-real-project',
  '/allawning',
];

const retiredShortPortfolioSlugs = [
  '5x2-520680',
  '4-5x2-860430',
  '3-5x1.5-744861',
  '5x2-5-351507',
  '4-5x2-542650',
  '5x2-767881',
  '2x1-5-326707',
  '4-7x2.5-886205',
  '2x1-5-368997',
  '2-6x2-881761',
  '3x2-204672',
  '5-7x2.5-290684',
  '5x2-5-472465',
  '5-6x2-728032',
  '4-5x2.5-854715',
  '5-3x2.5-192907',
];

const previousProjectSlugs = [
  'retractable-awning-5x2-520680',
  'retractable-awning-4-5x2-860430',
  'retractable-awning-3-5x1-5-744861',
  'retractable-awning-5x2-5-351507',
  'retractable-awning-4-5x2-542650',
  'retractable-awning-5x2-767881',
  'retractable-awning-2x1-5-326707',
  'retractable-awning-4-7x2-5-886205',
  'retractable-awning-2x1-5-368997',
  'electric-awning-2-6x2-881761',
  'retractable-awning-3x2-204672',
  'retractable-awning-5-7x2-5-290684',
  'retractable-awning-5x2-5-472465',
  'retractable-awning-5-6x2-728032',
  'retractable-awning-4-5x2-5-854715',
  'retractable-awning-5-3x2-5-192907',
];

const retiredProjectIds = [
  '0xsjRpgMF3TUL2uBcpum',
  'IailaI60SuYGitQ5LtS9',
  '8GVaR1JAWdEl5ORKaLIb',
  '98u5zas9XNMfBTYdsmUH',
  'LQfEBn95phGTTk9y7dsx',
  'jBHjDK3XxsgETc9nvj3r',
  'dJ1kY665ES3tkn4I4E7f',
  'YsvKbIiaQVDi2SEhoFx3',
  '9cOoM17u6XoB4eJIQi6O',
  'u12Uzh3H1wJeNoLwsMO3',
  'XY5U8EZNDjSabhZN2jBM',
  'GStr1xNPDU91Y5PbZn3S',
  'O4X2bTHjDrQx4cXmU9bT',
  'KyeA2zp2JohVgZMD0WpA',
  'LRE2Xzf2H6faOfoMgC8N',
  'ANocfCe2kmiS4wdtv5Sm',
];

const portfolioUnknownPaths = [
  '/projects/not-a-real-project',
  '/projects/LQfEBn95phGTTk9y7dsx',
];

const sitemapResponse = await fetchPath('/sitemap.xml');
let sitemap = '';
if (sitemapResponse.status !== 200) {
  fail(`/sitemap.xml: expected 200, got ${sitemapResponse.status}`);
} else {
  sitemap = await sitemapResponse.text();
}

const projectUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)]
  .map(([, value]) => new URL(value, canonicalOrigin).pathname)
  .filter((path) => path.startsWith('/projects/'));
if (projectUrls.length === 0) {
  fail(`/sitemap.xml: no published project URLs were found; reconcile against the target's published inventory`);
}
if (new Set(projectUrls).size !== projectUrls.length) {
  fail('/sitemap.xml: published project URLs are not unique');
}

for (const url of projectUrls) {
  const response = await fetchPath(url);
  if (response.status !== 200) {
    fail(`${url}: expected 200, got ${response.status}`);
    continue;
  }

  const html = await response.text();
  const canonical = getAttr(html, [
    /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i,
    /<link\s+href=["']([^"']*)["']\s+rel=["']canonical["']/i,
  ]);
  if (canonical !== `${canonicalOrigin}${url}`) {
    fail(`${url}: canonical mismatch. expected ${canonicalOrigin}${url}, got ${canonical || 'NONE'}`);
  }
  const hasNoindexMeta = /<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  if (environment === 'staging' && !hasNoindexMeta) fail(`${url}: staging project detail is missing the noindex meta policy`);
  if (environment === 'production' && hasNoindexMeta) fail(`${url}: public project detail unexpectedly has noindex`);
  const schemas = [];
  const jsonLdBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, block] of jsonLdBlocks) {
    try {
      schemas.push(JSON.parse(block));
    } catch {
      fail(`${url}: invalid JSON-LD in initial HTML`);
    }
  }
  if (!schemas.some((schema) => schema['@type'] === 'CreativeWork')) {
    fail(`${url}: missing CreativeWork schema in initial HTML`);
  }
  if (html.includes('/portfolio/') || html.includes('/works/')) {
    fail(`${url}: initial HTML contains retired project URLs`);
  }
}

for (const oldSlug of previousProjectSlugs) {
  retiredProjectPaths.push(`/portfolio/${oldSlug}`);
}
for (const oldSlug of retiredShortPortfolioSlugs) {
  retiredProjectPaths.push(`/portfolio/${oldSlug}`);
}
for (const oldId of retiredProjectIds) {
  retiredProjectPaths.push(`/works/${oldId}`);
}

for (const retiredPath of retiredProjectPaths) {
  const response = await fetchPath(retiredPath);
  if (response.status !== 404 || response.headers.has('location')) {
    fail(`${decodeURIComponent(retiredPath)}: expected 404 without Location, got ${response.status} (${response.headers.get('location') || 'no Location'})`);
  }
}

for (const unknownPath of portfolioUnknownPaths) {
  const response = await fetchPath(unknownPath);
  if (response.status !== 404 || response.headers.has('location')) {
    fail(`${unknownPath}: expected 404 without Location, got ${response.status} (${response.headers.get('location') || 'no Location'})`);
  }
}

function checkServiceContent(path, html, keyword) {
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const heading = getAttr(markup, [/<h1\b[^>]*>([\s\S]*?)<\/h1>/i]).replace(/<[^>]+>/g, '');
  if (!heading.includes(keyword)) fail(`${path}: missing service keyword in H1`);
  if (/data-landing-page=|data-analytics-position="[^"]*_ads_/.test(markup)) {
    fail(`${path}: paid measurement on organic service page`);
  }
  for (const section of ['hero', 'trust', 'categories', 'product_features', 'site_assessment', 'testimonials', 'portfolio', 'process', 'final']) {
    if (!markup.includes(`data-funnel-section="${section}"`)) fail(`${path}: missing section ${section}`);
  }
  if (markup.split(' id="faq"').length !== 2 || !markup.includes('<details')) {
    fail(`${path}: missing visible FAQ content`);
  }
  const work = markup.indexOf(' id="work"');
  const models = markup.indexOf(' id="awning-products"');
  if (work < 0 || models < 0 || markup.split(' id="awning-products"').length !== 2) {
    fail(`${path}: missing work or duplicate model section`);
  }
  for (const name of ['Classic White', 'Modern Black', 'Graphite Grey', 'Full Cassette']) {
    if (markup.split(`data-model="${name}"`).length !== 2) fail(`${path}: expected one ${name} card`);
  }
  if (/href="\/projects\//.test(markup.slice(work).split('</section>')[0])) {
    fail(`${path}: project cards must open the photo dialog`);
  }
  const links = [...markup.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
  for (const area of ['hero', 'final']) {
    const actions = links.filter(tag => tag.includes(`data-analytics-position="${keyword}_${area}"`) && tag.includes('data-analytics-type="line"'));
    if (actions.length !== 1) fail(`${path}: expected one LINE action at ${area}`);
  }
}

for (const page of pages) {
  const response = await fetchPath(page.path);
  if (response.status !== 200) {
    fail(`${page.path}: expected 200, got ${response.status}`);
    continue;
  }

  const html = await response.text();
  if (page.path === '/services/retractable-awning') checkServiceContent(page.path, html, 'กันสาดพับได้');
  if (page.path === '/services/electric-retractable-awning') checkServiceContent(page.path, html, 'กันสาดไฟฟ้า');
  const noindexHeader = response.headers.get('x-robots-tag') || '';
  if (environment === 'staging' && !/noindex/i.test(noindexHeader)) {
    fail(`${page.path}: staging response is missing X-Robots-Tag noindex`);
  }
  if (environment === 'production' && /noindex/i.test(noindexHeader)) {
    fail(`${page.path}: production response unexpectedly has X-Robots-Tag noindex`);
  }
  const canonical = getAttr(html, [
    /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i,
    /<link\s+href=["']([^"']*)["']\s+rel=["']canonical["']/i,
  ]);
  const title = getAttr(html, [/<title[^>]*>([\s\S]*?)<\/title>/i]).replace(/\s+/g, ' ').trim();
  const h1Count = [...html.matchAll(/<h1[^>]*>/gi)].length;
  const hasNoindexMeta = /<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);

  if (environment === 'staging' && !hasNoindexMeta) fail(`${page.path}: staging HTML is missing the noindex meta policy`);
  if (environment === 'production' && hasNoindexMeta) fail(`${page.path}: production HTML unexpectedly has noindex`);

  if (canonical !== page.canonical) {
    fail(`${page.path}: canonical mismatch. expected ${page.canonical}, got ${canonical || 'NONE'}`);
  }

  if (h1Count !== 1) {
    fail(`${page.path}: expected exactly one H1, got ${h1Count}`);
  }

  if ([...title].length > 75) {
    fail(`${page.path}: title too long (${[...title].length} chars)`);
  }

  for (const schemaType of page.schema || []) {
    if (!html.includes(`"@type":"${schemaType}"`) && !html.includes(`"@type":["${schemaType}"`)) {
      fail(`${page.path}: missing ${schemaType} schema`);
    }
  }

  if (page.path === '/projects') {
    for (const projectUrl of projectUrls) {
      if (!html.includes(`href="${projectUrl}"`)) {
        fail(`/projects: initial HTML is missing project link ${projectUrl}`);
      }
    }
    if (html.includes('useEffect')) {
      fail('/projects: initial HTML unexpectedly depends on client-side project loading');
    }
  }
}

if (sitemap) {
  for (const page of pages) {
    if (!sitemap.includes(page.path) && page.path !== '/') {
      fail(`/sitemap.xml: missing ${page.path}`);
    }
  }
  for (const projectUrl of projectUrls) {
    if (!sitemap.includes(`${canonicalOrigin}${projectUrl}`)) {
      fail(`/sitemap.xml: missing ${projectUrl}`);
    }
  }
  if (sitemap.includes('/portfolio') || sitemap.includes('/works') || sitemap.includes('/allawning')) {
    fail('/sitemap.xml: contains a retired project URL');
  }
}

const serviceEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1]);
for (const slug of ['electric-retractable-awning', 'retractable-awning']) {
  const url = canonicalOrigin + '/services/' + slug;
  const entries = serviceEntries.filter(entry => entry.includes('<loc>' + url + '</loc>'));
  const lastmod = entries[0]?.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
  if (entries.length !== 1 || !lastmod || !Number.isFinite(Date.parse(lastmod)) ||
      new Date(lastmod).toISOString().slice(0, 10) !== lastmod) {
    fail(url + ': expected one sitemap entry with a valid modification date');
  }
}

// Check the deployed public proof, not just the copy in the checkout.
const publicDir = new URL('../public/', import.meta.url);
const proofs = (await readdir(publicDir)).filter(name => /^[a-f0-9]{32}\.txt$/i.test(name));
if (!proofs.length) fail('Missing IndexNow verification file');
for (const name of proofs) {
  const expected = name.slice(0, -4);
  const local = await readFile(new URL(name, publicDir), 'utf8');
  const response = await fetchPath('/' + name);
  if (local.trim() !== expected || response.status !== 200 || (await response.text()).trim() !== expected) {
    fail('IndexNow verification file is missing or incorrect');
  }
}

const robotsResponse = await fetchPath('/robots.txt');
if (robotsResponse.status !== 200) {
  fail(`/robots.txt: expected 200, got ${robotsResponse.status}`);
} else {
  const robots = await robotsResponse.text();
  if (environment === 'staging') {
    if (!/Disallow:\s*\//i.test(robots)) fail('/robots.txt: staging must disallow crawling of the entire site');
    if (/Sitemap:/i.test(robots)) fail('/robots.txt: staging must not declare a sitemap');
  }
  if (robots.includes('GPTBot') || robots.includes('ChatGPT-User')) {
    fail('/robots.txt: AI crawlers should not be explicitly blocked');
  }
  if (environment !== 'staging' && !robots.includes('/sitemap.xml')) {
    fail('/robots.txt: missing sitemap reference');
  }
}

const health = await fetchPath('/api/health');
if (health.status !== 200) fail(`/api/health: expected 200, got ${health.status}`);
else {
  const healthBody = await health.json();
  if (healthBody.status !== 'ok' || !healthBody.releaseSha) fail('/api/health: health payload is incomplete');
  const expectedSha = process.env.SEO_QA_RELEASE_SHA;
  if (expectedSha && healthBody.releaseSha !== expectedSha) {
    fail(`/api/health: release SHA mismatch. expected ${expectedSha}, got ${healthBody.releaseSha}`);
  }
  if (health.headers.get('cache-control')?.includes('no-store') !== true) fail('/api/health: response must not be cacheable');
}

for (const [legacyPath, expectedTarget] of legacyRedirects) {
  const response = await fetchPath(legacyPath);
  const location = response.headers.get('location') || '';
  if (response.status !== 308) {
    fail(`${decodeURIComponent(legacyPath)}: expected 308 redirect, got ${response.status}`);
  }

  if (!location.endsWith(expectedTarget) && location !== expectedTarget) {
    fail(`${decodeURIComponent(legacyPath)}: expected redirect to ${expectedTarget}, got ${location || 'NONE'}`);
  }
}

if (failures.length > 0) {
  console.error('SEO QA failed:');
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`SEO QA passed for ${pages.length} shared templates and ${projectUrls.length} published project URLs at ${baseUrl} (${environment})`);

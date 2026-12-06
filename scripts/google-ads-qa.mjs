#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const args = new Map(
  process.argv.slice(2).map((arg) => {
    const [key, value] = arg.split('=');
    return [key.replace(/^--/, ''), value || true];
  })
);

const baseUrl = String(args.get('base') || process.env.ADS_QA_BASE_URL || 'http://localhost:3000');
const canonicalHost = String(args.get('host') || process.env.ADS_QA_HOST || 'www.siamrooftech.com');
const canonicalUrl = new URL(String(args.get('canonical-origin') || `https://${canonicalHost}`));
const canonicalOrigin = canonicalUrl.origin;
const headers = {
  host: canonicalUrl.host,
  'x-forwarded-proto': canonicalUrl.protocol.slice(0, -1),
};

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

async function fetchPath(path) {
  try {
    return await fetch(new URL(path, baseUrl), {
      headers,
      redirect: 'manual',
    });
  } catch (error) {
    throw new Error(`Cannot fetch ${baseUrl}${path}. Start the app first, e.g. "yarn start -p 3000". ${error.message}`);
  }
}

function getCookie(response, name) {
  const setCookies = typeof response.headers.getSetCookie === 'function'
    ? response.headers.getSetCookie()
    : [response.headers.get('set-cookie')].filter(Boolean);

  for (const cookie of setCookies) {
    const match = cookie.match(new RegExp(`^${name}=([^;]*)`));
    if (match) return { value: match[1], raw: cookie };
  }

  return null;
}

async function checkPage({
  path,
  canonical,
  robots,
  shouldInclude = [],
  shouldNotInclude = [],
  imageFreeSections = [],
  orderedText = [],
}) {
  const response = await fetchPath(path);
  if (response.status !== 200) {
    fail(`${path}: expected 200, got ${response.status}`);
    return;
  }

  const html = await response.text();
  const renderedHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const canonicalValue = getAttr(html, [
    /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i,
    /<link\s+href=["']([^"']*)["']\s+rel=["']canonical["']/i,
  ]);
  const h1Count = [...renderedHtml.matchAll(/<h1[^>]*>/gi)].length;

  if (canonicalValue !== canonical) {
    fail(`${path}: canonical mismatch. expected ${canonical}, got ${canonicalValue || 'NONE'}`);
  }

  if (robots) {
    const robotsValue = getAttr(html, [
      /<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i,
      /<meta\s+content=["']([^"']*)["']\s+name=["']robots["']/i,
    ]);
    const normalizeRobots = (value) => value.toLowerCase().split(',').map((item) => item.trim()).sort().join(',');

    if (normalizeRobots(robotsValue) !== normalizeRobots(robots)) {
      fail(`${path}: robots mismatch. expected ${robots}, got ${robotsValue || 'NONE'}`);
    }
  }

  if (h1Count !== 1) {
    fail(`${path}: expected exactly one H1, got ${h1Count}`);
  }

  for (const text of shouldInclude) {
    if (!renderedHtml.includes(text)) {
      fail(`${path}: expected rendered approved text "${text}"`);
    }
  }

  for (const text of shouldNotInclude) {
    if (renderedHtml.includes(text)) {
      fail(`${path}: raw or invalid text leaked into rendered HTML: "${text}"`);
    }
  }

  let previousIndex = -1;
  for (const text of orderedText) {
    const currentIndex = renderedHtml.indexOf(text);
    if (currentIndex === -1) {
      fail(`${path}: expected ordered marker "${text}"`);
      continue;
    }
    if (currentIndex <= previousIndex) {
      fail(`${path}: expected "${text}" after the previous funnel marker`);
    }
    previousIndex = currentIndex;
  }

  for (const heading of imageFreeSections) {
    const section = [...renderedHtml.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/gi)]
      .map(([markup]) => markup)
      .find((markup) => markup.includes(heading));
    // A contact-channel icon inside a CTA is not an installation/case illustration.
    const educationalContent = section?.replace(/<a\b(?=[^>]*data-analytics-type="line")[^>]*>[\s\S]*?<\/a>/gi, '');
    if (!educationalContent || /<(?:img|picture|figure)\b/i.test(educationalContent)) {
      fail(`${path}: "${heading}" must be an image-free educational section`);
    }
    if (section?.includes('id="installation-risks"')) {
      if (section.includes('สิ่งที่ควรตรวจ') || (section.match(/data-risk-icon="x"/g) || []).length !== 6) {
        fail(`${path}: risks must use six X icons and omit the inspection column`);
      }
    }
  }
}

// --- Electric-awning Google Ads landing page --------------------------------

await checkPage({
  path: '/lp/google-ads/electric-awning?gclid=qa-electric-awning&srt_keyword=raw-query-must-not-render',
  canonical: `${canonicalOrigin}/services/electric-retractable-awning`,
  robots: 'noindex, follow',
  orderedText: [
    'data-funnel-section="hero"',
    'data-funnel-section="trust"',
    'data-funnel-section="categories"',
    'data-funnel-section="product_features"',
    'data-funnel-section="site_assessment"',
    'data-funnel-section="testimonials"',
    'data-funnel-section="portfolio"',
    'data-funnel-section="process"',
    'data-funnel-section="final"',
  ],
  shouldInclude: [
    'data-landing-page="google-ads-electric-awning"',
    'สำหรับพื้นที่ของคุณ',
    'จุดเด่นของกันสาดไฟฟ้า',
    'กันสาดไฟฟ้าควบคุมด้วยรีโมท',
    'เพิ่มร่มเงาให้มุมนั่งเล่นนอกบ้าน',
    'ช่วยบังฝนบริเวณหน้าบ้าน',
    'แขนพับและจุดยึด',
    'กันสาดพับเก็บได้ที่มาพร้อมการรับประกันงานติดตั้ง',
    'จุดยึดกับผนังหรือคาน',
    'โครงกันสาดเหนือที่จอดรถ',
    'ผ้าใบกันสาด เลือกให้ทนแดดและสีซีดช้า',
    'ภาพความเสียหายจริง',
    'เปลี่ยนมอเตอร์ตัวใหม่ให้เมื่อเข้าเงื่อนไขประกัน',
    'https://assets.siamrooftech.com/original/fbb5fb57e4ed2450-d2ea169d.webp',
    'https://assets.siamrooftech.com/original/712de2d83cefe4f6-a40d65d4.webp',
    'https://assets.siamrooftech.com/original/776b1db336f9f650-fc1acd4f.webp',
    'https://assets.siamrooftech.com/original/bfff6c4cf62bed05-a24dab31.webp',
    'https://assets.siamrooftech.com/original/2621b8b91cc58c02-c06001a5.webp',
    'https://assets.siamrooftech.com/original/e39c1a2c9ad7e2c1-d01e0bbd.webp',
    'https://assets.siamrooftech.com/original/9ff83c6aa734cb95-1c49b2bb.webp',
    'ส่งรูปทาง LINE',
    'electric_awning_ads_hero',
    'electric_awning_ads_site_assessment',
    'electric_awning_ads_final',
    'electric_awning_ads_sticky_mobile',
    'ไว้ใจสยามรูฟเทค',
    'นัดลงพื้นที่สำรวจ',
    'สอบถาม-ประเมินราคาฟรี',
    'id="awning-projects"',
    'ตัวอย่างงานติดตั้งกันสาดไฟฟ้า',
    'electric_awning_ads_project_gallery_more',
    'href="/projects"',
  ],
  shouldNotInclude: [
    'data-funnel-section="risks"',
    'data-funnel-section="backup_system"',
    'data-funnel-section="why_us"',
    'electric_awning_ads_control_choice',
    'electric_awning_ads_risk_proof',
    // Retired positions: the testimonial CTA, the LP-native WhyUs CTA, and the
    // old "3 steps" section were all removed/replaced by reused home sections.
    'electric_awning_ads_testimonial',
    'electric_awning_ads_why_us',
    'electric_awning_ads_steps',
    // Retired: the nav's own embedded LINE CTA was removed. The responsive
    // sticky controls live outside the page body and are covered by browser QA.
    'electric_awning_ads_header',
    'data-analytics-position="bottom"',
    'why_us_mobile_safety',
    'why_us_mobile_design',
    'why_us_mobile_after_sales',
    'system-overview-v1',
    'risk-structure-motor-v1',
    'risk-limit-alignment-v1',
    'risk-electrical-handover-v1',
    'raw-query-must-not-render',
    'ราคาเริ่มต้น',
    'รับประกัน 1 ปี',
    'รับประกัน 3 ปี',
    'รับประกัน 5 ปี',
    'Dooya',
    'DOOYA',
    'DM45',
    'DM59',
    '50 Nm',
    '80 Nm',
    'IP44',
    'ขอใบเสนอราคาฟรี',
    'ประหยัดพลังงานมากกว่า 50%',
    'IPX4',
    'ระยะรีโมท 30 เมตร',
    'แพงกว่า 20-30%',
    'ลมระดับ 8',
  ],
});

await checkPage({
  path: '/lp/chatgpt-ads/electric-awning',
  canonical: `${canonicalOrigin}/services/electric-retractable-awning`,
  robots: 'noindex, follow',
  orderedText: [
    'data-funnel-section="portfolio"',
    'data-funnel-section="risks"',
    'data-funnel-section="why_us"',
    'data-funnel-section="site_assessment"',
  ],
  shouldInclude: ['data-landing-page="chatgpt-ads-electric-awning"', 'chatgpt_electric_awning_site_assessment'],
  shouldNotInclude: ['data-funnel-section="categories"', 'data-funnel-section="product_features"', 'id="awning-projects"', 'ส่งรูปทาง LINE'],
});

// --- Retractable/manual Google Ads landing page ------------------------------
for (const [keyword, landingPage] of [
  ['retractable_awning', 'google-ads-retractable-awning'],
  ['manual_awning', 'google-ads-manual-awning'],
]) {
  await checkPage({
    path: `/lp/google-ads/retractable-awning?ad_kw=${keyword}&ad_intent=consult`,
    canonical: `${canonicalOrigin}/services/retractable-awning`,
    robots: 'noindex, follow',
    shouldInclude: [
      `data-landing-page="${landingPage}"`,
      'รับออกแบบและติดตั้งกันสาดพับได้',
      'เลือกได้ทั้งมือหมุนและไฟฟ้า',
      `${keyword}_ads_hero`,
      `${keyword}_ads_final`,
    ],
    shouldNotInclude: ['data-page-content="homepage"', 'รับประกันมอเตอร์', 'ถ้าไฟดับ', `ad_kw=${keyword}`],
  });
}

for (const query of ['', '?ad_kw=unknown', '?ad_kw=manual_awning&ad_kw=retractable_awning']) {
  await checkPage({
    path: `/lp/google-ads/retractable-awning${query}`,
    canonical: canonicalOrigin,
    robots: 'noindex, follow',
    shouldInclude: ['data-page-content="homepage"', 'กันสาดพับได้'],
    shouldNotInclude: ['data-landing-page="google-ads-manual-awning"', 'data-landing-page="google-ads-retractable-awning"'],
  });
}

// --- P0: current pilot -- no survey-gate cookie -------------------------------
if (args.has('landing-only')) {
  if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
  }
  console.log(`Google Ads landing QA passed at ${baseUrl}`);
  process.exit(0);
}

async function checkNoGateCookie({ path, label }) {
  const response = await fetchPath(path);
  if (response.status !== 200) {
    fail(`${label} (${path}): expected 200, got ${response.status}`);
    return;
  }

  const cookie = getCookie(response, 'srt_paid');

  if (cookie) {
    fail(`${label} (${path}): retired srt_paid survey cookie must not be set, got: ${cookie.raw}`);
  }
}

await checkNoGateCookie({
  path: '/?gclid=qa-static-gclid',
  label: 'paid session (gclid present)',
});

await checkNoGateCookie({
  path: '/?gbraid=qa-static-gbraid',
  label: 'paid session (gbraid present)',
});

await checkNoGateCookie({
  path: '/',
  label: 'organic session (no params)',
});

await checkNoGateCookie({
  path: '/?utm_source=google_paid&utm_medium=paid&utm_campaign=qa_static',
  label: 'UTM-only session (no gclid)',
});

await checkNoGateCookie({
  path: '/services/retractable-awning?gclid=qa-static-gclid',
  label: 'paid session on a /services/* path',
});

// --- Future: DKI capability check ---------------------------------------------
// Not part of the current P0 pilot (see dynamic-keyword-insertion-contract-
// 2026-07.md status note) -- these pages and their DKI rendering are still
// live in the code, just not what current ad campaigns link to. Kept so a
// regression here is still caught if the capability is reused later.

await checkPage({
  path: '/services/retractable-awning?ad_kw=retractable_awning&ad_audience=home&ad_area=bangkok&ad_intent=quote&srt_keyword=%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%81%E0%B9%87%E0%B8%9A%E0%B9%84%E0%B8%94%E0%B9%89',
  canonical: `${canonicalOrigin}/services/retractable-awning`,
  robots: 'noindex, follow',
  shouldInclude: [
    'data-landing-page="google-ads-retractable-awning"',
    'รับออกแบบและติดตั้งกันสาดพับได้',
    'retractable_awning_ads_hero',
  ],
  shouldNotInclude: ['srt_keyword'],
});

await checkPage({
  path: '/services/retractable-awning/bangkok?ad_kw=retractable_awning&ad_audience=home&ad_area=nonthaburi&srt_keyword=%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%81%E0%B9%87%E0%B8%9A%E0%B9%84%E0%B8%94%E0%B9%89%20%E0%B8%99%E0%B8%99%E0%B8%97%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5',
  canonical: `${canonicalOrigin}/services/retractable-awning/bangkok`,
  shouldInclude: [
    'ติดตั้งกันสาดพับเก็บได้ สำหรับบ้านพักอาศัย ในกรุงเทพ',
  ],
  shouldNotInclude: [
    'ในนนทบุรี',
    'กันสาดพับเก็บได้ นนทบุรี',
  ],
});

await checkPage({
  path: '/services/retractable-awning?ad_kw=cheap_unknown_keyword&ad_audience=unknown&srt_keyword=%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%81%E0%B9%87%E0%B8%9A%E0%B9%84%E0%B8%94%E0%B9%89%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2%E0%B8%96%E0%B8%B9%E0%B8%81%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%AA%E0%B8%B8%E0%B8%94',
  canonical: `${canonicalOrigin}/services/retractable-awning`,
  shouldNotInclude: [
    'cheap_unknown_keyword',
    'กันสาดพับเก็บได้ราคาถูกที่สุด',
    'เตรียมข้อมูลประเมินราคา',
  ],
});

// --- P0: sitemap and source safety --------------------------------------------

const sitemapResponse = await fetchPath('/sitemap.xml');
if (sitemapResponse.status !== 200) {
  fail(`/sitemap.xml: expected 200, got ${sitemapResponse.status}`);
} else {
  const sitemap = await sitemapResponse.text();
  for (const forbidden of ['ad_kw=', 'ad_audience=', 'ad_area=', 'srt_keyword=', 'gclid=', '/lp/google-ads']) {
    if (sitemap.includes(forbidden)) {
      fail(`/sitemap.xml: query variant or internal path leaked into sitemap (${forbidden})`);
    }
  }
}

const gtmSource = await readFile(resolve(process.cwd(), 'src/lib/gtm.ts'), 'utf8');
const requiredTrackedKeys = [
  'gclid',
  'gbraid',
  'wbraid',
  'gad_source',
  'gad_campaignid',
  'srt_platform',
  'srt_campaignid',
  'srt_adgroupid',
  'srt_adid',
  'srt_keyword',
  'srt_matchtype',
  'srt_device',
  'srt_network',
  'srt_location',
  'ad_kw',
  'ad_audience',
  'ad_area',
  'ad_intent',
];

for (const key of requiredTrackedKeys) {
  if (!gtmSource.includes(`'${key}'`)) {
    fail(`src/lib/gtm.ts: missing tracked query key ${key}`);
  }
}

const retiredSurveySymbols = [
  'LEAD_PERSONAS',
  'isPaidLeadSession',
  'getStoredPersona',
  'setStoredPersona',
  'trackLineSurveyStart',
  'trackLineSurveyComplete',
];

for (const symbol of retiredSurveySymbols) {
  if (gtmSource.includes(symbol)) {
    fail(`src/lib/gtm.ts: retired lead-survey symbol remains: ${symbol}`);
  }
}

const middlewareSource = await readFile(resolve(process.cwd(), 'src/middleware.ts'), 'utf8');
if (middlewareSource.includes('srt_paid') || middlewareSource.includes('attachPaidLeadCookie')) {
  fail('src/middleware.ts: retired paid-survey cookie logic remains');
}

if (failures.length > 0) {
  console.error('Google Ads QA failed:');
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`Google Ads QA passed at ${baseUrl}`);

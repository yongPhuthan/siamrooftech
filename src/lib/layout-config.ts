/**
 * Single source of truth for how the shared layout (Navigation, Footer, the
 * sticky LINE buttons) behaves per route.
 *
 * Ad landing pages under /lp/ share the same chrome as the rest of the site but
 * hide the nav links, so a visitor arriving from a paid click has no cheap exit
 * away from the single conversion path. They also keep their own analytics
 * position names so paid conversions stay separable from organic traffic in
 * Google Ads reporting.
 */

export type LineCtaPositions = {
  stickyDesktop: string;
  stickyMobile: string;
};

const DEFAULT_POSITIONS: LineCtaPositions = {
  stickyDesktop: 'desktop',
  stickyMobile: 'mobile',
};

/**
 * Routes that need their own conversion-reporting namespace. Keyed by exact
 * pathname because the names are baked into the Google Ads QA contract
 * (scripts/google-ads-qa.mjs) and the conversion mapping sheet.
 */
const AD_LANDING_POSITIONS: Record<string, LineCtaPositions> = {
  '/lp/google-ads/electric-awning': {
    stickyDesktop: 'electric_awning_ads_sticky_desktop',
    stickyMobile: 'electric_awning_ads_sticky_mobile',
  },
  '/lp/chatgpt-ads/electric-awning': {
    stickyDesktop: 'chatgpt_electric_awning_sticky_desktop',
    stickyMobile: 'chatgpt_electric_awning_sticky_mobile',
  },
};

export function usesLandingLayout(pathname: string | null | undefined): boolean {
  return Boolean(pathname?.startsWith('/lp/')) ||
    pathname === '/services/electric-retractable-awning' ||
    pathname === '/services/retractable-awning';
}

export function isAdminPage(pathname: string | null | undefined): boolean {
  return Boolean(pathname?.startsWith('/admin'));
}

/** Admin screens opt out of the marketing chrome entirely. */
export function hidesSiteChrome(pathname: string | null | undefined): boolean {
  return isAdminPage(pathname);
}

export function getLineCtaPositions(pathname: string | null | undefined): LineCtaPositions {
  return (pathname && AD_LANDING_POSITIONS[pathname]) || DEFAULT_POSITIONS;
}

const RETRACTABLE_AWNING_ADS = {
  retractable_awning: { position: 'retractable_awning_ads', landingPage: 'google-ads-retractable-awning' },
  manual_awning: { position: 'manual_awning_ads', landingPage: 'google-ads-manual-awning' },
} as const;

export type RetractableAwningAd = (typeof RETRACTABLE_AWNING_ADS)[keyof typeof RETRACTABLE_AWNING_ADS];

export function getRetractableAwningAd(keyword: string | string[] | undefined): RetractableAwningAd | undefined {
  const value = Array.isArray(keyword) && keyword.length === 1 ? keyword[0] : keyword;
  if (value === 'manual_awning' || value === 'retractable_awning') return RETRACTABLE_AWNING_ADS[value];
}

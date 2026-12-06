/** @type {import('next').NextConfig} */
import { readFileSync } from 'node:fs';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

// Build reads local content without opening remote email connections.
initOpenNextCloudflareForDev({ remoteBindings: process.env.NODE_ENV === 'development' });

// Wrangler vars are runtime bindings and Next.js does not inline them while
// compiling client components. Forward this public measurement ID at build
// time so the production layout can initialize GA's dataLayer. CI can provide
// an environment-specific public ID explicitly.
const workerConfig = JSON.parse(
    readFileSync(new URL('./wrangler.jsonc', import.meta.url), 'utf8'),
);
// Select public build-time vars independently from Wrangler's runtime env.
// OpenNext dev reads CLOUDFLARE_ENV to choose its D1 proxy, so using that
// variable here would accidentally build against an empty staging emulator.
const workerEnvironment = process.env.CMS_BUILD_ENV || 'local';
if (!['local', 'staging', 'production'].includes(workerEnvironment)) {
    throw new Error(`Unknown CMS_BUILD_ENV "${workerEnvironment}". Expected local, staging, or production.`);
}
if (workerEnvironment !== 'local' && !workerConfig.env?.[workerEnvironment]) {
    throw new Error(`Wrangler environment "${workerEnvironment}" is not configured.`);
}
const workerVars = workerEnvironment === 'local'
    ? workerConfig.vars
    : workerConfig.env[workerEnvironment].vars;
const siteOrigin = workerVars?.SITE_ORIGIN;
if (!siteOrigin || !workerVars?.DEPLOY_ENV) {
    throw new Error(`Wrangler environment "${workerEnvironment}" is missing deployment identity or site origin.`);
}
const ga4MeasurementId =
    process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ??
    workerVars?.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
// Forward Google Ads public tag ID and LINE conversion label at build time so
// client-side conversion pings (src/lib/gtm.ts) work in production while staying
// disabled on staging.
const googleAdsId = workerEnvironment === 'staging'
    ? ''
    : (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? workerVars?.NEXT_PUBLIC_GOOGLE_ADS_ID ?? '').trim();
const googleAdsLineConversionLabel = workerEnvironment === 'staging'
    ? ''
    : (
        process.env.NEXT_PUBLIC_GOOGLE_ADS_LINE_CONVERSION_LABEL ??
        workerVars?.NEXT_PUBLIC_GOOGLE_ADS_LINE_CONVERSION_LABEL ??
        ''
    ).trim();
// OpenAI Ads Pixel ID is public (it ships in page HTML). Like the GA4 ID it is
// read from the production Wrangler vars; staging never measures, and local
// builds measure only when NEXT_PUBLIC_OPENAI_PIXEL_ID is set explicitly.
const openaiPixelId = workerEnvironment === 'staging'
    ? ''
    : (process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID ?? workerVars?.NEXT_PUBLIC_OPENAI_PIXEL_ID ?? '').trim();
if (openaiPixelId && !/^[A-Za-z0-9_-]{1,128}$/.test(openaiPixelId)) {
    throw new Error('NEXT_PUBLIC_OPENAI_PIXEL_ID has an unexpected format.');
}
// Only explicit local builds may target a separate test OA. Never read LINE secrets here.
const localLineContactUrl = workerEnvironment === 'local'
    ? process.env.LOCAL_LINE_CONTACT_URL || ''
    : '';
if (localLineContactUrl && !/^https:\/\/lin\.ee\/[A-Za-z0-9]+$/.test(localLineContactUrl)) {
    throw new Error('LOCAL_LINE_CONTACT_URL must be a LINE short link.');
}

const nextConfig = {
    env: {
        DEPLOY_ENV: workerVars.DEPLOY_ENV,
        SITE_ORIGIN: siteOrigin,
        // Local and staging read production's published projects; production leaves it empty and reads its own D1.
        PROJECTS_SOURCE_URL: workerVars.PROJECTS_SOURCE_URL || '',
        RELEASE_SHA: process.env.GITHUB_SHA || process.env.RELEASE_SHA || 'local-development',
        NEXT_PUBLIC_GA4_MEASUREMENT_ID: ga4MeasurementId || '',
        NEXT_PUBLIC_GOOGLE_ADS_ID: googleAdsId,
        NEXT_PUBLIC_GOOGLE_ADS_LINE_CONVERSION_LABEL: googleAdsLineConversionLabel,
        NEXT_PUBLIC_LINE_TEST_CONTACT_URL: localLineContactUrl,
        NEXT_PUBLIC_OPENAI_PIXEL_ID: openaiPixelId,
    },
    experimental: {
        // Keep generation concurrency bounded for routes that remain static.
        staticGenerationMaxConcurrency: 2,
    },
    images: {
        // Photos are pre-built variants on the assets host; the loader picks one per width (no /_next/image).
        loader: 'custom',
        loaderFile: './src/lib/image-loader.ts',
    },
};

export default nextConfig;

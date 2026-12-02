import type { Metadata } from 'next';
import { ElectricAwningAdsLanding, electricAwningAdsMetadata } from '@/app/components/google-ads/ElectricAwningAdsLanding';

export const dynamic = 'force-dynamic';

// Shared paid landing metadata. ChatGPT Ads has its own URL and measurement
// namespace so its traffic is attributed to the correct ad channel.
export const metadata: Metadata = electricAwningAdsMetadata;

export default function ElectricAwningChatGPTAdsLandingPage() {
  return <ElectricAwningAdsLanding source="chatgpt-ads" />;
}

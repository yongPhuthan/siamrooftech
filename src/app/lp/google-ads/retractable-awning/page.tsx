import type { Metadata } from 'next';
import { RetractableAwningAdsLanding } from '@/app/components/google-ads/RetractableAwningAdsLanding';
import HomePageContent from '@/app/components/HomePageContent';
import { getRetractableAwningAd } from '@/lib/layout-config';
import { canonicalUrl } from '@/lib/seo-config';

export const dynamic = 'force-dynamic';

const generalMetadata: Metadata = {
  alternates: {
    canonical: canonicalUrl('/'),
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

type PageProps = { searchParams: Promise<{ ad_kw?: string | string[] }> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { ad_kw } = await searchParams;
  if (!getRetractableAwningAd(ad_kw)) return generalMetadata;

  return {
    ...generalMetadata,
    title: 'รับออกแบบและติดตั้งกันสาดพับได้ | Siamrooftech',
    description: 'ติดตั้งกันสาดพับได้สำหรับบ้านและร้านค้า เลือกได้ทั้งระบบมือหมุนและไฟฟ้า ส่งรูปทาง LINE ให้ทีมช่วยประเมินราคาฟรี',
    alternates: { canonical: canonicalUrl('/services/retractable-awning') },
  };
}

export default async function RetractableAwningGoogleAdsLandingPage({ searchParams }: PageProps) {
  const { ad_kw } = await searchParams;
  const ad = getRetractableAwningAd(ad_kw);
  return ad ? <RetractableAwningAdsLanding {...ad} /> : <HomePageContent />;
}

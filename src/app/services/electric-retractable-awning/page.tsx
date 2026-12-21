import type { Metadata } from 'next';
import AwningLandingPage from '@/app/components/services/AwningLandingPage';
import { getOrganicServicePage, servicePageUrl } from '@/lib/service-pages';

export const dynamic = 'force-dynamic';

const page = getOrganicServicePage('/services/electric-retractable-awning');

export const metadata: Metadata = {
  title: page.metaTitle,
  formatDetection: { telephone: false },
  description: page.metaDescription,
  alternates: {
    canonical: servicePageUrl(page.slug),
  },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: servicePageUrl(page.slug),
    type: 'website',
    images: [
      {
        url: page.image,
        width: 1200,
        height: 800,
        alt: page.imageAlt,
      },
    ],
  },
};

export default function ElectricAwningPage() {
  return <AwningLandingPage page={page} />;
}

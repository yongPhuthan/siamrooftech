'use client';

import { usePathname } from 'next/navigation';
import Footer from '@/components/site/Footer';
import { hidesSiteChrome, usesLandingLayout } from '@/lib/layout-config';

/** Shared footer on every public page; admin screens opt out. */
export default function SiteFooter() {
  const pathname = usePathname();

  if (hidesSiteChrome(pathname)) {
    return null;
  }

  return <Footer showServiceLinks={!usesLandingLayout(pathname)} />;
}

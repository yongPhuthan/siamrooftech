'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { getLineCtaPositions, getRetractableAwningAd, hidesSiteChrome, usesLandingLayout, type RetractableAwningAd } from '@/lib/layout-config';
import LineButtonDesktop from './LineButtonDesktop';
import LineButtonMobile from './LineButtonMobile';

function RetractableAwningLineButtons({ pathname }: { pathname: string }) {
  const ad = getRetractableAwningAd(useSearchParams().getAll('ad_kw'));
  return <LineButtons pathname={pathname} adPosition={ad?.position} />;
}

/** Sticky LINE buttons on every public page; admin screens opt out. */
export default function LineButtonsLayout() {
  const pathname = usePathname();
  if (pathname === '/lp/google-ads/retractable-awning' || pathname === '/services/retractable-awning') {
    return (
      <Suspense fallback={<LineButtons pathname={pathname} />}>
        <RetractableAwningLineButtons pathname={pathname} />
      </Suspense>
    );
  }
  return <LineButtons pathname={pathname} />;
}

function LineButtons({ pathname, adPosition }: { pathname: string; adPosition?: RetractableAwningAd['position'] }) {
  const landingLayout = Boolean(adPosition) || usesLandingLayout(pathname);
  const [showAdLandingDesktopButton, setShowAdLandingDesktopButton] = useState(false);
  const [showAdLandingMobileButton, setShowAdLandingMobileButton] = useState(true);

  useEffect(() => {
    if (!landingLayout) {
      setShowAdLandingDesktopButton(false);
      setShowAdLandingMobileButton(true);
      return;
    }

    const start = document.querySelector<HTMLElement>('[data-floating-cta-start]');
    const stop = document.querySelector<HTMLElement>('[data-floating-cta-stop]');
    const blockers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-floating-cta-blocker]'),
    );
    const mobileBlockers = blockers.filter(
      (blocker) => blocker.dataset.floatingCtaBlocker === 'mobile',
    );

    if (!start || !stop) {
      setShowAdLandingDesktopButton(false);
      setShowAdLandingMobileButton(true);
      return;
    }

    const isInViewport = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    const updateVisibility = () => {
      const startRect = start.getBoundingClientRect();
      const hasPassedHero = startRect.bottom <= 0;
      const finalCtaIsVisible = isInViewport(stop);
      const inlineCtaIsVisible = blockers.some(isInViewport);

      setShowAdLandingDesktopButton(
        hasPassedHero && !inlineCtaIsVisible && !finalCtaIsVisible,
      );
      setShowAdLandingMobileButton(
        !finalCtaIsVisible && !mobileBlockers.some(isInViewport),
      );
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [landingLayout, adPosition, pathname]);

  if (hidesSiteChrome(pathname)) {
    return null;
  }

  const positions = adPosition
    ? { stickyDesktop: `${adPosition}_sticky_desktop`, stickyMobile: `${adPosition}_sticky_mobile` }
    : getLineCtaPositions(pathname);
  const showFloatingDesktopButton = !landingLayout || showAdLandingDesktopButton;
  const showStickyMobileButton = !landingLayout || showAdLandingMobileButton;

  return (
    <>
      {showStickyMobileButton && <LineButtonMobile analyticsPosition={positions.stickyMobile} />}
      {showFloatingDesktopButton && <LineButtonDesktop analyticsPosition={positions.stickyDesktop} />}
    </>
  );
}

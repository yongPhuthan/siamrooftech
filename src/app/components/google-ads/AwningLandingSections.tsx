import Image from 'next/image';
import { CaretDown, Question } from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';
import TrustedBy from '@/app/components/section/TrustedBy';
import EndSection from '@/app/components/section/EndSection';
import FinalCTASection from '@/components/site/FinalCTASection';
import { PublicContainer } from '@/components/ui/public';
import { AdsLineCta, AdsSectionHeading } from './AdsLandingPrimitives';

export function AwningHero({ actions, position, eyebrow, title, copy, ctaLabel, image, alt }: { actions?: React.ReactNode; position: string; eyebrow: string; title: React.ReactNode; copy: string; ctaLabel: string; image: string; alt: string; }) {
  return (
    <section data-floating-cta-start data-funnel-section="hero" className={actions ? 'relative bg-site-surface' : 'relative bg-white font-heading'}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <div className="text-center md:text-left">
          {/* Paid pages hide the mobile navbar and need a brand label here. */}
          {!actions && <p className="text-base font-black tracking-tight text-site-brand-strong md:hidden">สยามรูฟเทค</p>}
          <p className="mt-3 text-sm font-bold text-neutral-900 md:mt-0">{eyebrow}</p>
          <h1 className={actions ? "heading-display mt-4 text-balance text-site-ink" : "mx-auto mt-4 max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-neutral-900 sm:text-5xl md:mx-0 lg:text-6xl"}>
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-600 md:mx-0">
            {copy}
          </p>
          <div className="mt-5 flex flex-col items-center gap-3 md:mt-8 md:items-start">
            {actions ?? (
              <div className="hidden md:block">
                <AdsLineCta
                  analyticsPosition={`${position}_hero`}
                  label={ctaLabel}
                  tone="monochrome"
                />
              </div>
            )}
          </div>
        </div>

        <figure className="overflow-hidden bg-neutral-100">
          <Image
            src={image}
            alt={alt}
            width={1200}
            height={900}
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

export function AwningTrustedBy() {
  return (
    <section className="border-b border-neutral-300 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <TrustedBy animated />
      </div>
    </section>
  );
}

export function AwningTrust({ items, compact }: { items: readonly { icon: Icon; value: string; label: string }[]; compact?: boolean }) {
  return (
    <section data-funnel-section="trust" aria-label="ข้อมูลบริการ" className="border-y border-neutral-300 bg-white font-heading">
      <PublicContainer width="wide" className={compact ? 'px-0 sm:px-0 lg:px-0' : undefined}>
        <div className="grid grid-cols-2 gap-px bg-neutral-200 lg:grid-cols-4">
          {items.map(({ icon: Icon, value, label }) => (
            <div key={value} className="bg-white px-4 py-6 text-center">
              <Icon aria-hidden="true" className="mx-auto h-6 w-6 text-neutral-700" />
              <p className="mt-2 text-lg font-black text-neutral-900">{value}</p>
              <p className="mt-1 text-sm text-neutral-600">{label}</p>
            </div>
          ))}
        </div>
      </PublicContainer>
    </section>
  );
}

export function AwningFaq({ product, items, compact }: { product: string; items: readonly { question: string; answer: string }[]; compact?: boolean }) {
  return (
    <section id="faq" aria-label={`คำถามที่พบบ่อยเกี่ยวกับ${product}`} className="border-b border-neutral-300 bg-neutral-50">
      <PublicContainer width="wide" className={`py-14 lg:py-20${compact ? ' max-w-4xl' : ''}`}>
        <div className="mx-auto max-w-3xl text-center [&>div]:mx-auto [&_svg]:mx-auto">
          <AdsSectionHeading
            tone="monochrome"
            icon={Question}
            eyebrow=""
            title="คำถามที่พบบ่อย"
            copy=""
          />
        </div>
        <div className="mt-10 divide-y divide-neutral-300 border-y border-neutral-300 bg-white">
          {items.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-base font-bold text-neutral-900 marker:content-none sm:px-6 sm:text-lg">
                <span>{question}</span>
                <CaretDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-neutral-600 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="border-t border-neutral-200 px-5 pb-5 pt-4 text-sm leading-7 text-neutral-600 sm:px-6 sm:text-base">
                <p className={!compact ? 'max-w-3xl' : undefined}>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </PublicContainer>
    </section>
  );
}

export function AwningFinal({ position, title, compact }: { position: string; title: string; compact?: boolean }) {
  return (
    <div data-funnel-section="final" className="mx-auto bg-gradient-to-br from-gray-100 to-gray-200">
      <div data-floating-cta-stop>
        <FinalCTASection
          compactLineButton
          containerWidth={compact ? 'page' : 'wide'}
          analyticsPosition={`${position}_final`}
          title={title}
          subtitle="สำหรับบ้าน ร้านค้า หรือสำนักงานของคุณ?"
          serviceAreaText="บริการสำรวจและติดตั้งในกรุงเทพฯ นนทบุรี และปทุมธานี • ประสบการณ์กว่า 10 ปี"
        />
      </div>
      <EndSection />
    </div>
  );
}

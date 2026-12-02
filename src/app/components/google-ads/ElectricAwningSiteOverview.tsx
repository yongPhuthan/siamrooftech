import { Check, CloudRain, Power, SunDim, ThermometerSimple, X } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import { PublicContainer, PublicHeading, PublicIcon } from '@/components/ui/public';
import { AdsLineCta } from './AdsLandingPrimitives';

const categories = [
  {
    title: 'ร้านค้า',
    image: '/images/landing/electric-awning/1655271700225.webp',
    alt: 'กันสาดพับเก็บได้เหนือทางเข้าร้านค้า',
  },
  {
    title: 'บ้านเดี่ยว',
    subtype: 'ทาวน์โฮม',
    image: '/images/landing/electric-awning/1658991397830.webp',
    alt: 'กันสาดพับเก็บได้ติดตั้งที่บ้านพักอาศัย',
  },
  {
    title: 'อาคาร',
    subtype: 'สำนักงาน',
    image: 'https://assets.siamrooftech.com/original/675136e9b4ac2bfe-63008af7.webp',
    alt: 'กันสาดพับเก็บได้ที่อาคารสำนักงานในเขตสายไหม',
  },
  {
    title: 'คาเฟ่',
    subtype: 'ร้านอาหาร',
    image: 'https://assets.siamrooftech.com/original/0659fc45e69f254d-ebdcf2ca.webp',
    alt: 'กันสาดพับเก็บได้ที่ร้านกาแฟมวลชน',
  },
];

const awningFeatures = [
  {
    icon: Power,
    title: 'กาง-พับเก็บเก็บได้ง่ายด้วยรีโมท',
    copy: 'ไม่ต้องออกแรงหมุนกันสาดด้วยมือ แค่กดปุ่มรีโมทก็ใช้งานได้ทันที ปรับระยะยื่นหดได้ตามมุมแดดที่ต้องการบัง หรือจะตั้งเวลาให้กาง-พับอัตโนมัติก็ได้',
    image: 'https://assets.siamrooftech.com/original/fbb5fb57e4ed2450-d2ea169d.webp',
    alt: 'ผู้หญิงถือรีโมทข้างรถ ใต้กันสาดไฟฟ้าผ้าใบสีทราย',
    imagePosition: 'object-[center_68%]',
  },
  {
    icon: SunDim,
    title: 'เพิ่มร่มเงาให้มุมนั่งเล่นระเบียงบ้าน',
    copy: 'ลดความร้อนจากแดดที่ส่องตรงถึงลานหรือระเบียง ให้มุมนั่งเล่นใช้งานได้สบายขึ้นในช่วงกลางวัน',
    image: 'https://assets.siamrooftech.com/original/712de2d83cefe4f6-a40d65d4.webp',
    alt: 'กันสาดสีทรายให้ร่มเงาเหนือเก้าอี้หวายสองตัวบนลานไม้',
    imagePosition: 'object-[center_66%]',
  },
  {
    icon: CloudRain,
    title: 'ผ้าใบกันน้ำ กันฝน คุณภาพสูง',
    copy: 'ผ้าใบสำหรับงานกันสาดเฉพาะทางรุ่นหนาพิเศษกันน้ำและฝนได้ดี ไม่ซึมผ่านเนื้อผ้าและรอยต่อ-รอยเย็บ',
    image: 'https://assets.siamrooftech.com/original/776b1db336f9f650-fc1acd4f.webp',
    alt: 'หยดน้ำไหลจากชายผ้าใบสีเทาอมฟ้าหน้าประตูกระจก',
    imagePosition: 'object-center',
  },
  {
    icon: ThermometerSimple,
    title: 'ลดความร้อน-ลดอุณหภูมิในพื้นที่',
    copy: ' ผ้าใบกันสาดคุณภาพสูงจาก Siamrooftech ช่วยลดความร้อนจากแสงแดดที่ส่องตรงถึงผนังหรือทางเข้าหน้าบ้านช่วยลดอุณหภูมิภายในห้องได้ทันที',
    image: 'https://assets.siamrooftech.com/original/bfff6c4cf62bed05-a24dab31.webp',
    alt: 'ภาพมุมเงยของแขนพับ ข้อพับ และรางหน้าจากงานติดตั้งกันสาด',
    imagePosition: 'object-center',
  },
];

const installationCare = [
  {
    title: 'งานติดตั้งกันสาดที่รับน้ำหนักได้มากเพื่อความปลอดภัย',
    copy: 'เริ่มต้นจากการตรวจเช็คหน้างานจริงอย่างละเอียดเพื่อออกแบบการติดตั้งอย่างมีมาตรฐาน ให้ใช้งานได้ยาวนาน และคุ้มค่าทุกการลงทุน',
    damage: {
      image: 'https://assets.siamrooftech.com/medium/07923f6bdf1c414a-38035458.webp',
      label: 'ผิวปูนแตกรอบจุดยึด',
      alt: 'ผิวปูนแตกรอบตำแหน่งยึดกันสาด',
      imagePosition: 'object-[center_36%]',
    },
    installation: {
      image: 'https://assets.siamrooftech.com/original/2621b8b91cc58c02-c06001a5.webp',
      label: 'จุดยึดกันสาดกับคานเหล็ก',
      alt: 'ภาพมุมเงยของกันสาดแขนพับและขายึดกับคานเหล็กเหนือพื้นที่หน้าบ้าน',
      source: 'ภาพหน้างานจริง',
      imagePosition: 'object-[center_30%]',
    },
  },
  {
    title: 'ป้องกันความเสี่ยงการเกิดอุบัติเหตุต่อผู้อยู่อาศัย',
    copy: 'กันสาดไฟฟ้าที่ใช้วัสดุได้มาตรฐานจะมีความแข็งแรงและรับแรงตึงได้มากกว่า ประกอบกับการติดตั้งโดยทีมช่างผู้เชี่ยวชาญที่เข้าใจโครงสร้างหน้างานจริง ช่วยลดความเสี่ยงในการเกิดอุบัติเหตุระหว่างใช้งาน ให้ความปลอดภัยต่อชีวิตและทรัพย์สินของผู้อยู่อาศัย',
    damage: {
      image: 'https://assets.siamrooftech.com/medium/7a6166aaa4d6bd66-829a77e5.webp',
      label: 'กันสาดทรุด',
      alt: 'กันสาดเสียรูปเหนือพื้นที่จอดรถ',
      imagePosition: 'object-center',
    },
    installation: {
      image: 'https://assets.siamrooftech.com/original/e39c1a2c9ad7e2c1-d01e0bbd.webp',
      label: 'โครงและแขนพับของกันสาดหน้าบ้าน',
      alt: 'กันสาดแขนพับผ้าใบสีน้ำตาลติดกับโครงหน้าบ้าน เห็นแขนพับและรางหน้า',
      source: 'ภาพหน้างานจริง',
      imagePosition: 'object-center',
    },
  },
  {
    title: 'ผ้าใบกันสาดที่ใช้งานได้ยาวนานไม่ทำให้บ้านดูโทรม',
    copy: 'ผ้าใบที่บางจะเสื่อมสภาพตามกาลเวลา ทำให้สีซีดจางและส่งผลต่อหน้าตาของบ้านและเสื่อมความสามารถในการป้องกันแสงแดด ที่ Siamrooftech เราคัดเลือกผ้าใบคุณภาพสูงที่ทนทานต่อแดด-ฝน ช่วยให้กันสาดมีสีสันสดใหม่และยืดอายุการใช้งานได้ยาวนานกว่า',
    damage: {
      image: 'https://assets.siamrooftech.com/medium/a6e82cd27b1ce946-88c023e4.webp',
      label: 'ผ้าใบฉีกหลายจุด',
      alt: 'ผ้าใบกันสาดฉีกเป็นรูหลายจุด',
      imagePosition: 'object-[center_52%]',
    },
    installation: {
      image: 'https://assets.siamrooftech.com/original/9ff83c6aa734cb95-1c49b2bb.webp',
      label: 'ขอบผ้าและแนวเย็บขณะกาง',
      alt: 'มุมใต้กันสาดผ้าใบสีน้ำตาล เห็นแนวต่อผืนผ้า ชายผ้า และรางหน้า',
      source: 'แต่งจากภาพหน้างาน',
      imagePosition: 'object-center',
    },
  },
];

export function ElectricAwningSiteOverview({ analyticsPosition }: { analyticsPosition: string }) {
  return (
    <>
      <section data-funnel-section="categories" aria-labelledby="awning-categories-heading" className="bg-site-background py-10 sm:py-14 lg:py-20">
        <PublicContainer width="wide">
          <div aria-hidden="true" className="mb-4 h-1 w-11 rounded-site-action bg-site-brand" />
          <PublicHeading id="awning-categories-heading" className="text-balance">
            {/* กันสาดไฟฟ้า<wbr /><span className="block sm:inline">สำหรับพื้นที่ของคุณ</span> */}
          </PublicHeading>
          <ul role="list" className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
            {categories.map(({ title, subtype, image, alt }) => (
              <li key={title} className="relative isolate flex aspect-[3/4] min-w-0 items-end overflow-hidden rounded-site-media bg-site-ink text-white">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  unoptimized={image.startsWith('/')}
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, 50vw"
                  className="-z-20 object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-site-ink/95 via-site-ink/35 to-transparent" />
                <PublicHeading as="h3" level="panel" className="p-3 text-base leading-tight sm:p-5 sm:text-xl xl:text-2xl">
                  <span className="mb-1 block font-body text-xs font-semibold leading-snug sm:text-sm">กันสาดไฟฟ้าสำหรับ</span>
                  {title}{subtype ? <>–<wbr /><span className="whitespace-nowrap">{subtype}</span></> : null}
                </PublicHeading>
              </li>
            ))}
          </ul>
        </PublicContainer>
      </section>

      <section id="awning-features" data-funnel-section="product_features" aria-labelledby="awning-features-heading" className="scroll-mt-6 bg-site-surface pt-10 sm:pt-14 lg:pt-20">
        <PublicContainer width="wide">
          <PublicHeading id="awning-features-heading" level="display" className="text-balance md:text-center">
            กันสาดไฟฟ้าที่ตอบโจทย์พื้นที่ของคุณ
          </PublicHeading>
        </PublicContainer>
        <ul role="list" className="mt-6 sm:mt-8">
          {awningFeatures.map(({ icon, title, copy, image, alt, imagePosition }, index) => (
            <li key={title} className="bg-site-surface py-7 first:pt-0 even:bg-site-background lg:py-12">
              <PublicContainer width="wide" className="grid items-center gap-5 md:grid-cols-2 md:gap-10 lg:gap-16">
                <div className="flex min-w-0 flex-col items-center text-center">
                  <span className="mb-3 grid size-11 place-items-center rounded-full border border-site-border bg-site-subtle text-site-ink grayscale sm:mb-4">
                    <PublicIcon icon={icon} size={24} />
                  </span>
                  <PublicHeading as="h3" level="panel" className="text-balance text-2xl lg:text-3xl">
                    {title}
                  </PublicHeading>
                  <p className="body-copy mt-2 max-w-md text-site-muted sm:mt-3">{copy}</p>
                </div>
                <figure className={index % 2 === 1 ? 'min-w-0 md:order-first' : 'min-w-0'}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-site-media bg-site-subtle md:aspect-square">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 576px, (min-width: 1024px) calc(50vw - 64px), (min-width: 768px) calc(50vw - 44px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                      className={`object-cover ${imagePosition}`}
                    />
                  </div>
                  <figcaption className="mt-1.5 text-right text-xs font-semibold text-site-muted">Siamrooftech</figcaption>
                </figure>
              </PublicContainer>
            </li>
          ))}
        </ul>
      </section>

      <section id="awning-care" data-funnel-section="site_assessment" aria-labelledby="awning-care-heading" className="scroll-mt-6 border-y border-site-border bg-site-surface py-10 sm:py-14 lg:py-20">
        <PublicContainer width="wide">
          <div aria-hidden="true" className="mb-4 h-1 w-11 rounded-site-action bg-site-brand" />
          <PublicHeading id="awning-care-heading" as="h2" level="display" className="max-w-4xl text-balance">
            กันสาดพับเก็บได้ที่มาพร้อมการรับประกันงานติดตั้ง
          </PublicHeading>
          <p className="body-copy mt-3 text-site-muted font-heading">ให้ Siamrooftech ดูแลกันสาดไฟฟ้าของคุณ ตั้งแต่เริ่มต้นสำรวจหน้างานและการติดตั้งไปจนถึงหลังการขาย เพื่อให้แน่ใจว่าหน้างานของลูกค้าจะได้รับการดูแลอย่างครบวงจรและหลีกเลี่ยงปัญหาต่างๆที่อาจจะเกิดขึ้น</p>

          <ul role="list" className="mt-6 divide-y divide-site-border border-y border-site-border sm:mt-8">
            {installationCare.map(({ title, copy, damage, installation }) => (
              <li key={title} className="grid gap-4 py-6 sm:gap-5 sm:py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:items-center lg:gap-12 xl:gap-16">
                <div className="min-w-0">
                  <PublicHeading as="h3" level="panel" className="text-balance text-xl sm:text-2xl lg:text-3xl">{title}</PublicHeading>
                  <p className="body-copy mt-2.5 max-w-prose text-site-muted font-heading">{copy}</p>
                </div>
                <div className="grid w-full max-w-2xl grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-2 rounded-site-card border border-site-border bg-site-background p-2 sm:gap-3 sm:p-3 lg:order-first lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                  <figure className="min-w-0">
                    <div className="relative aspect-square overflow-hidden rounded-site-media bg-site-subtle lg:aspect-[4/5]">
                      <Image
                        src={damage.image}
                        alt={damage.alt}
                        fill
                        sizes="(min-width: 1024px) 205px, (min-width: 720px) 254px, (min-width: 640px) calc(40vw - 34px), calc(40vw - 24px)"
                        className={`object-cover grayscale ${damage.imagePosition}`}
                      />
                      <span aria-hidden="true" className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-site-danger text-white shadow-site-card">
                        <PublicIcon icon={X} size={16} />
                      </span>
                    </div>
                    <figcaption className="sr-only">
                      {damage.label}
                      <span className="block text-site-muted">ภาพความเสียหายจริง</span>
                    </figcaption>
                  </figure>
                  <figure className="min-w-0">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-site-media bg-site-subtle lg:aspect-[8/5]">
                      <Image
                        src={installation.image}
                        alt={installation.alt}
                        fill
                        sizes="(min-width: 1280px) 401px, (min-width: 1024px) calc(37vw - 67px), (min-width: 720px) 380px, (min-width: 640px) calc(60vw - 52px), calc(60vw - 35px)"
                        className={`object-cover ${installation.imagePosition}`}
                      />
                      <span aria-hidden="true" className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-site-success text-white shadow-site-card">
                        <PublicIcon icon={Check} size={16} />
                      </span>
                    </div>
                    <figcaption className="sr-only">
                      {installation.label}
                      <span className="block text-site-muted">{installation.source}</span>
                    </figcaption>
                  </figure>
                </div>
              </li>
            ))}
          </ul>
{/*
          <div className="mt-6 rounded-site-card border border-site-border bg-site-brand-soft px-4 py-3 sm:px-6">
            <PublicHeading as="h3" level="panel" className="text-site-brand-strong">รับประกันมอเตอร์ 2 ปี</PublicHeading>
            <p className="mt-0.5 text-sm leading-relaxed text-site-ink">เปลี่ยนมอเตอร์ตัวใหม่ให้เมื่อเข้าเงื่อนไขประกัน</p>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-site-card border border-site-border bg-site-background p-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <PublicHeading as="h3" level="panel">ขอประเมินราคาเบื้องต้นฟรี</PublicHeading>
              <p className="body-copy mt-1 text-sm text-site-ink sm:text-base">ส่งรูปหน้างานมุมกว้าง พร้อมจังหวัด หน้ากว้าง และระยะยื่นโดยประมาณ</p>
            </div>
            <div data-floating-cta-blocker="mobile" className="shrink-0">
              <AdsLineCta analyticsPosition={analyticsPosition} label="ส่งรูปทาง LINE" tone="monochrome" fullWidth />
            </div>
          </div> */}
        </PublicContainer>
      </section>
    </>
  );
}

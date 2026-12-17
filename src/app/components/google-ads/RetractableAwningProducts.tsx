import Image from 'next/image';
import { PublicCard, PublicContainer, PublicHeading } from '@/components/ui/public';
import { cn } from '@/lib/utils';

type AwningProduct = {
  id: string;
  name: string;
  suitableFor: string;
  operation: 'manual-or-electric' | 'electric';
  photos: ReadonlyArray<{ src: string; view: string; alt: string; thumbnailPosition?: string }>;
};

const projectPhotoBase = 'https://assets.siamrooftech.com/original';

const products: readonly AwningProduct[] = [
  {
    id: 'a',
    name: 'Single Beam',
    suitableFor: 'เฉลียง ระเบียง และมุมนั่งเล่นที่บ้าน',
    operation: 'manual-or-electric',
    photos: [
      { src: `${projectPhotoBase}/f74eda89679b299c-e66e62b9.webp`, view: 'ภาพรวม', alt: 'กันสาดผ้าใบสีดำกางเหนือเคาน์เตอร์หน้าร้าน', thumbnailPosition: 'object-top' },
      { src: `${projectPhotoBase}/64839a5d819958a6-89c70a8e.webp`, view: 'มุมด้านหน้า', alt: 'แนวผ้าใบกันสาดสีดำและชายผ้าเมื่อมองตรงจากหน้าร้าน', thumbnailPosition: 'object-top' },
      { src: `${projectPhotoBase}/a6419cfb315a1af9-920d308c.webp`, view: 'ใต้กันสาด', alt: 'ชายผ้าและแขนพับของกันสาดสีดำเหนือเคาน์เตอร์', thumbnailPosition: 'object-top' },
    ],
  },
  {
    id: 'b',
    name: 'Double Beam',
    suitableFor: 'หน้าร้านและที่นั่งกลางแจ้ง',
    operation: 'manual-or-electric',
    photos: [
      { src: `${projectPhotoBase}/90640f151a597617-5ab93407.webp`, view: 'ภาพรวม', alt: 'กันสาดสีเทากางออกเหนือประตูบ้าน' },
      { src: `${projectPhotoBase}/70204fe10dc571d2-de502ed2.webp`, view: 'มุมด้านข้าง', alt: 'โครงยึดและแขนพับของกันสาดสีเทาจากด้านข้าง' },
      { src: `${projectPhotoBase}/50a721b4f2d22875-4d49d0fc.webp`, view: 'ใต้กันสาด', alt: 'แขนพับและรางด้านหน้าของกันสาดสีเทาจากด้านใต้' },
    ],
  },
  {
    id: 'c',
    name: 'Full Cassette',
    suitableFor: 'พื้นที่ที่ต้องการเก็บผ้าใบและแขนพับเข้ากล่อง',
    operation: 'electric',
    photos: [
      {
        src: '/images/landing/retractable-awning/full-cassette-white-frame-under-awning.webp',
        view: 'มุมเงยใต้กันสาดโครงสีขาว',
        alt: 'มุมเงยใต้กันสาด Full Cassette ผ้าใบสีเบจและแขนพับสีขาว',
        thumbnailPosition: 'object-[center_8%] scale-[1.02]',
      },
      {
        src: '/images/landing/retractable-awning/full-cassette-white-frame-overview.webp',
        view: 'มุมสูงขณะกางริมสระ',
        alt: 'กันสาด Full Cassette กล่องสีขาวและผ้าใบสีเบจขณะกางริมสระ',
        thumbnailPosition: 'object-[center_25%] scale-105',
      },
      {
        src: '/images/landing/retractable-awning/full-cassette-extended.webp',
        view: 'ตอนกางกันสาดโครงสีเทา',
        alt: 'กันสาด Full Cassette สีเทากางเหนือระเบียงบ้าน',
        thumbnailPosition: 'object-top',
      },
      {
        src: '/images/landing/retractable-awning/full-cassette-retracted.webp',
        view: 'ตอนพับเก็บ',
        alt: 'กันสาด Full Cassette พับเก็บอยู่ในกล่องสีเทาติดผนัง',
        thumbnailPosition: 'object-[center_20%] sm:object-[center_12%]',
      },
    ],
  },
];

function ProductGallery({ product }: { product: AwningProduct }) {
  const groupName = `awning-product-${product.id}-photo`;

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">เลือกมุมภาพ {product.name}</legend>
      <div className="relative flex gap-2 px-3 pb-1 pt-[calc(100%+0.625rem)] sm:pb-3 sm:pt-[calc(100%+0.75rem)] lg:pb-0">
        {product.photos.map(({ src, view, alt, thumbnailPosition }, index) => {
          const inputId = `${groupName}-${index}`;
          const isLocalAsset = src.startsWith('/');

          return (
            <div key={src} className="min-w-0 flex-1">
              <input
                className="peer sr-only"
                type="radio"
                id={inputId}
                name={groupName}
                defaultChecked={index === 0}
              />
              <label
                htmlFor={inputId}
                className="block h-full cursor-pointer rounded-site-action border border-site-border bg-site-surface p-0.75 hover:border-site-brand peer-checked:border-site-brand peer-checked:bg-site-brand-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-site-focus"
              >
                <span className="relative block aspect-[2.45] min-h-9 w-full overflow-hidden rounded-site-media bg-site-subtle lg:aspect-auto lg:h-11">
                  <Image fill src={src} alt="" unoptimized={isLocalAsset} sizes="120px" className={cn('object-cover', thumbnailPosition)} />
                </span>
                <span className="sr-only">{view}</span>
              </label>
              <div className="absolute inset-x-0 top-0 hidden aspect-square overflow-hidden bg-site-subtle peer-checked:block">
                <Image
                  fill
                  src={src}
                  alt={alt}
                  unoptimized={isLocalAsset}
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 94vw"
                  className="object-contain"
                />
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

function ProductSpecs({ product, headingId }: { product: AwningProduct; headingId: string }) {
  const electricOnly = product.operation === 'electric';

  return (
    <table aria-labelledby={headingId} className="w-full table-fixed border-collapse text-sm leading-snug sm:text-[0.9375rem]">
      <tbody className="[&_td]:border-t [&_td]:border-site-border [&_td]:px-2 [&_td]:py-2.5 [&_td]:align-top [&_th]:w-[36%] [&_th]:border-t [&_th]:border-site-border [&_th]:px-2 [&_th]:py-2.5 [&_th]:text-start [&_th]:align-top [&_th]:font-semibold">
        <tr className="bg-site-background font-semibold">
          <th scope="row">ระบบพับเก็บ</th>
          <td className={electricOnly ? 'text-site-brand-strong' : undefined}>
            {electricOnly ? 'ไฟฟ้าเท่านั้น' : 'มือหมุน หรือ ไฟฟ้า'}
          </td>
        </tr>
        <tr>
          <th scope="row">แขนพับ</th>
          <td>แขนสลิงคู่ · แขนโซ่</td>
        </tr>
        <tr>
          <th scope="row">ผ้าใบ</th>
          <td>โพลีเอสเตอร์ · อะคริลิก</td>
        </tr>
        <tr>
          <th scope="row">อุปกรณ์เสริม</th>
          <td>
            ไฟ LED · ระบบระบายน้ำ
            <span className="block">รางครอบกันฝน</span>
          </td>
        </tr>
        <tr>
          <th scope="row">เหมาะสำหรับ</th>
          <td>{product.suitableFor}</td>
        </tr>
      </tbody>
    </table>
  );
}

export function RetractableAwningProducts() {
  return (
    <section
      id="awning-products"
      aria-labelledby="awning-products-heading"
      className="bg-site-background py-10 font-heading text-site-ink sm:py-14 lg:py-16"
    >
      <PublicContainer width="wide">
        <PublicHeading id="awning-products-heading" level="display" className="text-balance sm:text-4xl lg:text-5xl">
          เทียบรุ่นกันสาดพับได้
        </PublicHeading>
        <div className="mt-2 mb-5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 text-site-muted sm:mb-6">
          <p className="body-copy font-heading sm:text-lg">ดูแต่ละมุม แล้วเทียบระบบพับเก็บ แขนพับ ผ้าใบ และอุปกรณ์เสริม</p>
          <p className="text-sm">ภาพประกอบสินค้าและงานติดตั้ง</p>
        </div>
        <ul role="list" className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
          {products.map((product) => {
            const headingId = `awning-product-${product.id}-heading`;

            return (
              <li key={product.id} className="min-w-0">
                <PublicCard
                  variant="compact"
                  aria-labelledby={headingId}
                  className="h-full sm:grid sm:grid-cols-2 lg:block"
                >
                  <ProductGallery product={product} />
                  <div className="min-w-0 px-4 pt-4 pb-3 sm:px-5">
                    <PublicHeading as="h3" id={headingId} level="panel" className="mb-3 text-2xl lg:text-3xl">
                      {product.name}
                    </PublicHeading>
                    <ProductSpecs product={product} headingId={headingId} />
                  </div>
                </PublicCard>
              </li>
            );
          })}
        </ul>
      </PublicContainer>
    </section>
  );
}

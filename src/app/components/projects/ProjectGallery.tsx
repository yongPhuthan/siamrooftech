'use client';

import { CaretLeft, CaretRight, X } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PublicIcon } from '@/components/ui/public';
import { trackPortfolioButtonClick } from '@/lib/gtag';
import type { ProjectImage } from '@/features/projects/types';

type ProjectGalleryProps = {
  images: ProjectImage[];
  title: string;
};

const SIDE_TILES = 2;
const SWIPE_DISTANCE = 50;

function altFor(image: ProjectImage, title: string, index: number): string {
  return image.alt_text?.trim() || `${title} รูปที่ ${index + 1}`;
}

function BeforeBadge({ image }: { image: ProjectImage }) {
  if (image.type !== 'before') return null;
  return <span className="absolute left-2 top-2 z-30 rounded-site-badge bg-site-surface px-2 py-0.5 text-xs font-semibold text-site-ink">ก่อน</span>;
}

/** Photo-first gallery: a large lead photo, side tiles on wide screens, thumbnails on phones, and a lightbox. */
export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const count = images.length;
  const openAt = (index: number) => { setActive(index); setOpen(true); };

  if (count === 0) return null;
  const current = images[active];
  const sideTiles = images.slice(1, 1 + SIDE_TILES);
  const hiddenCount = count - 1 - sideTiles.length;

  return (
    <div>
      {/* Wide screens: lead photo with up to two side tiles; the last tile carries the remaining count. */}
      <div className={`hidden gap-2 md:grid ${sideTiles.length ? 'md:grid-cols-3' : ''} ${sideTiles.length === SIDE_TILES ? 'md:grid-rows-2' : ''}`}>
        <button type="button" onClick={() => openAt(0)} className={`relative overflow-hidden rounded-site-media bg-site-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-focus ${sideTiles.length ? `col-span-2 aspect-[4/3] ${sideTiles.length === SIDE_TILES ? 'row-span-2' : ''}` : 'aspect-[16/9]'}`} aria-label={`เปิดรูปที่ 1 จาก ${count}`}>
          <Image src={images[0].original_size} alt={altFor(images[0], title, 0)} fill priority sizes="(min-width: 1280px) 860px, 66vw" className="object-cover" />
          <BeforeBadge image={images[0]} />
        </button>
        {sideTiles.map((image, offset) => {
          const index = offset + 1;
          const isLast = offset === sideTiles.length - 1 && hiddenCount > 0;
          return (
            <button key={image.id} type="button" onClick={() => openAt(index)} className="relative overflow-hidden rounded-site-media bg-site-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-focus" aria-label={`เปิดรูปที่ ${index + 1} จาก ${count}`}>
              <Image src={image.medium_size || image.original_size} alt={altFor(image, title, index)} fill sizes="33vw" className="object-cover" />
              <BeforeBadge image={image} />
              {isLast && <span className="absolute inset-0 z-30 flex items-center justify-center bg-site-overlay text-base font-semibold text-white">+{hiddenCount} รูป</span>}
            </button>
          );
        })}
      </div>

      {/* Phones: the selected photo, then a thumbnail strip. */}
      <div className="md:hidden">
        <button type="button" onClick={() => setOpen(true)} className="relative block aspect-[4/3] w-full overflow-hidden rounded-site-media bg-site-subtle" aria-label={`เปิดรูปที่ ${active + 1} จาก ${count}`}>
          <Image src={current.original_size} alt={altFor(current, title, active)} fill priority sizes="100vw" className="object-cover" />
          <BeforeBadge image={current} />
          {count > 1 && <span className="absolute bottom-2 right-2 z-30 rounded-site-badge bg-site-surface px-2 py-0.5 text-xs font-semibold text-site-ink">{active + 1}/{count}</span>}
        </button>
        {count > 1 && (
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {images.map((image, index) => (
              <button key={image.id} type="button" onClick={() => setActive(index)} aria-label={`ดูรูปที่ ${index + 1}`} aria-pressed={index === active} className={`relative h-14 w-20 flex-none overflow-hidden rounded-site-media ${index === active ? 'ring-2 ring-site-ink' : ''}`}>
                <Image src={image.small_size} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {current.caption?.trim() && <p className="mt-2 text-sm text-site-muted md:hidden">{current.caption}</p>}
      {images[0].caption?.trim() && <p className="mt-2 hidden text-sm text-site-muted md:block">{images[0].caption}</p>}

      {open && (
        <ProjectPhotoDialog images={images} title={title} active={active} onSelect={setActive} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}

export function ProjectGalleryPreview({ images, title, children, footer, position }: ProjectGalleryProps & {
  children: ReactNode;
  footer?: ReactNode;
  position?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div
      className="[&_button[data-gallery-index]]:cursor-pointer [&_button[data-gallery-index]:focus-visible]:outline-2 [&_button[data-gallery-index]:focus-visible]:-outline-offset-2 [&_button[data-gallery-index]:focus-visible]:outline-site-focus"
      onClick={(event) => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest<HTMLButtonElement>('button[data-gallery-index]');
        if (!button) return;
        button.focus({ preventScroll: true });
        setActive(Number(button.dataset.galleryIndex));
        if (position) trackPortfolioButtonClick(position);
      }}
    >
      {children}
      {active !== null && (
        <ProjectPhotoDialog images={images} title={title} active={active} onSelect={setActive} footer={footer} onClose={() => setActive(null)} />
      )}
    </div>
  );
}

type ProjectPhotoDialogProps = ProjectGalleryProps & {
  active: number;
  onSelect: (index: number) => void;
  onClose: () => void;
  footer?: ReactNode;
};

function ProjectPhotoDialog({ images, title, active, onSelect, onClose, footer }: ProjectPhotoDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const current = images[active];
  const show = (index: number) => onSelect((index + count) % count);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      data-service-gallery={footer ? true : undefined}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden border-0 bg-black p-0 text-white open:flex"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === 'ArrowRight') show(active + 1);
        if (event.key === 'ArrowLeft') show(active - 1);
      }}
      onTouchCancel={() => { touchX.current = null; }}
      onTouchStart={(event) => {
        const strip = event.target instanceof Element && event.target.closest('[data-thumbnails]');
        touchX.current = strip ? null : event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchX.current;
        const end = event.changedTouches[0]?.clientX;
        touchX.current = null;
        if (start === null || end === undefined || Math.abs(end - start) < SWIPE_DISTANCE) return;
        show(end < start ? active + 1 : active - 1);
      }}
    >
      <div className="flex items-center justify-between p-3 text-sm">
        <span aria-live="polite">{current.type === 'before' ? 'ก่อนติดตั้ง · ' : footer && current.type === 'after' ? 'หลังติดตั้ง · ' : ''}{active + 1} / {count}</span>
        <button type="button" onClick={onClose} className="rounded-full p-2 hover:bg-white/10" aria-label="ปิด">
          <PublicIcon icon={X} size={24} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2" onClick={onClose}>
        <div className="relative h-full w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
          <Image src={current.original_size} alt={altFor(current, title, active)} fill sizes="100vw" className="object-contain" />
        </div>
        {count > 1 && (
          <>
            <button type="button" onClick={(event) => { event.stopPropagation(); show(active - 1); }} className="absolute left-2 rounded-full bg-white/10 p-3 hover:bg-white/20" aria-label="รูปก่อนหน้า">
              <PublicIcon icon={CaretLeft} size={24} />
            </button>
            <button type="button" onClick={(event) => { event.stopPropagation(); show(active + 1); }} className="absolute right-2 rounded-full bg-white/10 p-3 hover:bg-white/20" aria-label="รูปถัดไป">
              <PublicIcon icon={CaretRight} size={24} />
            </button>
          </>
        )}
      </div>
      {footer ? <>
        {count > 1 && <div data-thumbnails className="flex shrink-0 gap-2 overflow-x-auto p-2">
          {images.map((image, index) => (
            <button key={image.id} type="button" onClick={() => onSelect(index)}
              aria-label={`ภาพที่ ${index + 1}`} aria-current={index === active}
              className="relative h-11 w-14 shrink-0 overflow-hidden rounded-site-media border-2 border-transparent opacity-60 aria-[current=true]:border-site-surface aria-[current=true]:opacity-100">
              <Image src={image.small_size || image.original_size} fill sizes="56px" alt="" className="object-cover" />
            </button>
          ))}
        </div>}
        {footer}
      </> : <p className="min-h-12 px-4 py-3 text-center text-sm text-white/85">{current.caption?.trim() ?? ''}</p>}
    </dialog>
  );
}


export function ProjectCategoryGrid({ entries }: { entries: { id: string; category: string; card: ReactNode }[] }) {
  const [selected, select] = useState('ทั้งหมด');
  const categories = ['ทั้งหมด', ...new Set(entries.map(entry => entry.category))];
  const active = categories.includes(selected) ? selected : 'ทั้งหมด';
  return <>
    {categories.length > 2 && <div role="group" aria-label="ประเภทพื้นที่">
      {categories.map(category => <button type="button" key={category} aria-pressed={active === category}
        onClick={() => select(category)}>{category}</button>)}
    </div>}
    <div data-project-grid>
      {entries.map(entry => <div key={entry.id} hidden={active !== 'ทั้งหมด' && active !== entry.category}>{entry.card}</div>)}
    </div>
  </>;
}

import Image from 'next/image';
import LineContactButton from '@/features/line-contact/LineContactButton';
import { ProjectCategoryGrid, ProjectGalleryPreview } from '../projects/ProjectGallery';
import type { selectAwningProjects } from './awning-projects';
import styles from './AwningServicePage.module.css';

type Works = ReturnType<typeof selectAwningProjects>;

function Specs({ work }: { work: Works[number] }) {
  return <div className={styles.specs}>
    <h3>{work.title}</h3>
    {work.dimensions && <p>{work.dimensions}</p>}
    {work.details && <p>{work.details}</p>}
  </div>;
}

export function Projects({ works, keyword }: { works: Works; keyword: string }) {
  return <section id="work" data-funnel-section="portfolio" className={styles.projects}>
    <h2>ผลงานติดตั้ง</h2>
    {works.length ? <ProjectCategoryGrid entries={works.map(work => {
      const [cover] = work.images;
      return {
        id: work.id, category: work.category,
        card: <>
          <ProjectGalleryPreview images={work.images} title={work.title} position={keyword + '_work'}
            footer={<div className={styles.galleryInfo}>
              <Specs work={work} />
              <LineContactButton analyticsPosition={keyword + '_gallery'} label="ส่งรูปขอราคาทาง LINE" compact />
            </div>}>
            <button type="button" data-gallery-index="0" className={styles.photo}
              aria-label={`ดูภาพ${work.title} ทั้งหมด ${work.images.length} ภาพ`}>
              <Image src={cover.medium_size || cover.original_size} fill alt={cover.alt_text || work.title}
                sizes="(max-width: 730px) 94vw, 450px" className="object-cover" />
              <span>ดู {work.images.length} ภาพ</span>
            </button>
          </ProjectGalleryPreview>
          <Specs work={work} />
        </>,
      };
    })} /> : <p>ยังไม่มีภาพผลงานในหมวดนี้</p>}
  </section>;
}

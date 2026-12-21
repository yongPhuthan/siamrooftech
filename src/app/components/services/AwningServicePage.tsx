import Image from 'next/image';
import { SectionNavigation } from '@/components/site/Navigation';
import LineContactButton from '@/features/line-contact/LineContactButton';
import { listPublishedProjects } from '@/features/projects/server/repository';
import type { getOrganicServicePage } from '@/lib/service-pages';
import { Projects } from './AwningProjects';
import { buildServiceSchema } from './ServiceLandingPage';
import { electricGuide, foldingGuide } from './awning-guide';
import { featured, selectAwningProjects } from './awning-projects';
import { Collections, Measure } from './AwningIllustrations';
import styles from './AwningServicePage.module.css';

type Page = ReturnType<typeof getOrganicServicePage>;
type Works = ReturnType<typeof selectAwningProjects>;

function Guide({ page, works }: { page: Page; works: Works }) {
  const { electric, title } = page;
  const copy = electric ? electricGuide : foldingGuide;
  const photos = works.flatMap(work => work.images);
  const pair = copy.pair.map(item => ({ ...item, photo: photos.find(photo => photo.id === item.id) }));
  const examples = (electric ? [featured.sriwaree, featured.office] : [featured.terrace, featured.cafe])
    .flatMap(item => works.filter(work => work.id === item.id));
  const table = examples.length === 2 && <table>
    <thead><tr><th>งานติดตั้ง</th><th>{electric ? 'ขนาดและระบบที่ใช้' : 'ขนาดและชายผ้า'}</th></tr></thead>
    <tbody>{examples.map(work => <tr key={work.id}><td>{work.title}</td>
      <td>{electric ? work.dimensions : [work.size, work.edge].filter(Boolean).join(' · ')}</td></tr>)}</tbody>
  </table>;
  return <article className={styles.guide}>
    <section id="awning-features">
      <h2>{copy.guide.title}</h2>
      <p>{page.intro}</p><p>{copy.guide.text}</p>
      <h3 id="backup">{copy.backup.title}</h3><p>{copy.backup.text}</p>
      {electric && table}
      <h3 id="box">{copy.box.title}</h3><p>{copy.box.text}</p>
      {pair.every(item => item.photo) && <div className={styles.pair}>
        {pair.map(({ photo, alt, label }) => photo && <figure key={photo.id}>
          <Image fill src={photo.medium_size || photo.original_size} alt={alt} sizes="(max-width: 900px) 46vw, 450px" className="object-cover" />
          <figcaption>{label}</figcaption>
        </figure>)}
      </div>}
    </section>
    <section id="size">
      <h2>วัดขนาดก่อนขอราคา</h2>
      <p>วัดความกว้างตามแนวผนัง แล้ววัดจากผนังออกไปถึงจุดที่อยากให้ชายผ้าสิ้นสุด เช่น กว้าง 4 เมตร ยื่น 2.5 เมตร ถ้าวัดความสูงจากพื้นถึงแนวติดตั้งได้ ให้จดไปพร้อมกัน</p>
      <Measure />
      <h3 id="sun">{copy.sun.title}</h3><p>{copy.sun.text}</p>
    </section>
    <section id="price">
      <h2>{copy.cost.title}</h2><p>{copy.cost.text}</p>
      <h3 id="compare">{copy.compare.title}</h3>
      {!electric && table}
      <p>{copy.compare.text}</p>
      <LineContactButton label="ส่งรูปขอราคาทาง LINE" analyticsPosition={title + '_price'} />
    </section>
    <section id="installation">
      <h2>สำรวจหน้างานและตรวจรับ</h2>
      <p>ก่อนผลิต ช่างจะตรวจจุดยึด วัดระยะจริง และดูสิ่งกีดขวางเหนือประตู ควรเก็บรหัสผ้า สีโครง และรายการอุปกรณ์ที่ตกลงไว้ในใบสั่งงาน</p>
      <p>{copy.inspection}</p>
      <p id="awning-care">ขอรายละเอียดรับประกันแยกตามชิ้นส่วนและงานติดตั้ง พร้อมเบอร์ติดต่อกรณีต้องซ่อม</p>
    </section>
    <section id="faq">
      <h2>คำถามเรื่อง{title}</h2>
      {copy.faqs.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
    </section>
  </article>;
}

export default async function AwningServicePage({ page }: { page: Page }) {
  const { electric, title } = page;
  const copy = electric ? electricGuide : foldingGuide;
  const works = selectAwningProjects(await listPublishedProjects(), electric);
  const hero = works.flatMap(work => work.images).find(image => image.id === copy.hero);
  const schema = buildServiceSchema({ ...page, serviceName: 'รับติดตั้ง' + title, faqs: copy.faqs });
  return <div id="top" data-site-theme className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header><div className={styles.bar}>
      <a href="#top"><Image width={94} height={48} src="/images/logo/IMG_1149.webp" alt="" />Siamrooftech</a>
      <span>098 454 2455</span>
      <LineContactButton analyticsPosition={title + '_hero'} label="ส่งรูปประเมินทาง LINE" compact />
    </div></header>
    <main className={styles.layout}>
      <SectionNavigation sections={copy.sections} />
      <div className={styles.content}>
        <div className={styles.hero}>
          <Image src={hero?.medium_size || hero?.original_size || page.image} priority fill className="object-cover"
            alt={hero?.alt_text || page.imageAlt} sizes="(max-width: 900px) 100vw, 910px" />
          <h1><small>บริการติดตั้ง</small>{title}</h1>
        </div>
        <Projects works={works} keyword={title} />
        <Collections title={title} />
        <Guide page={page} works={works} />
        <section id="contact" className={styles.contact}>
          {works.length > 0 && <div><Image fill src={works[0].images[0].medium_size || works[0].images[0].original_size}
            className="object-cover" sizes="360px" alt="" /></div>}
          <div><h2>ขอราคาติดตั้ง{title}</h2>
            <p>ส่งรูปด้านหน้าและด้านข้าง พร้อมหน้ากว้าง ระยะยื่น และเขตที่ติดตั้งทาง LINE</p>
            <LineContactButton label="ส่งรูปขอราคาทาง LINE" analyticsPosition={title + '_final'} />
            <span>098 454 2455</span>
          </div>
        </section>
      </div>
    </main>
    <footer className={styles.bar}><span>Siamrooftech</span><a href="#top">กลับขึ้นด้านบน ↑</a></footer>
    <div className={styles.mobile}><LineContactButton label="ส่งรูปประเมินทาง LINE" fullWidth analyticsPosition={title + '_sticky_mobile'} /></div>
  </div>;
}

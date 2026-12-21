import { Suspense, type ReactNode } from 'react';
import { Buildings, CloudSun, GearSix, MapPin, Medal, Ruler, SunDim, Wall } from '@phosphor-icons/react/dist/ssr';
import { ProjectShowcaseSection } from '@/app/components/projects/ProjectShowcase';
import { listPublishedProjects } from '@/features/projects/server/repository';
import type { RetractableAwningAd } from '@/lib/layout-config';
import { getProjectPath } from '@/lib/project-url';
import { AwningFaq, AwningFinal, AwningHero, AwningTrust, AwningTrustedBy } from './AwningLandingSections';
import { ElectricAwningProcess, electricAwningProcessSteps } from './ElectricAwningProcess';
import { ProjectProofFallback } from './ElectricAwningProjectProof';
import { AwningCare, AwningCategories, AwningFeatures, awningInstallationCare, electricAwningFeatures } from './ElectricAwningSiteOverview';
import { ElectricAwningTestimonials } from './ElectricAwningTestimonials';
import { RetractableAwningProducts } from './RetractableAwningProducts';

const features = [
  {
    ...electricAwningFeatures[0],
    icon: GearSix,
    title: 'เลือกได้ทั้งมือหมุนและไฟฟ้า',
    copy: 'มีทั้งแบบใช้ก้านหมุนและแบบควบคุมด้วยรีโมทไฟฟ้าหรือทั้งสองระบบเพิ่มความสะดวกในการใช้งาน',
  },
  {
    ...electricAwningFeatures[1],
    icon: SunDim,
    title: 'เพิ่มร่มเงาให้เฉลียงหรือระเบียงบ้าน',
    copy: 'ช่วยบังแดดที่ส่องถึงเฉลียงและประตูกระจก ให้ความร่มเย็นกับพื้นที่ในมุมพักผ่อนของบ้านได้ดีขึ้น',
  },
  {
    ...electricAwningFeatures[2],
    icon: CloudSun,
    title: 'ผ้าใบกันน้ำ กันฝน คุณภาพสูง',
    copy: 'ผ้าใบสำหรับงานกันสาดเฉพาะทางรุ่นหนาพิเศษกันน้ำและฝนได้ดี ไม่ซึมผ่านเนื้อผ้าและรอยต่อ-รอยเย็บ',
  },
  {
    ...electricAwningFeatures[3],
    icon: Ruler,
    title: 'ลดความร้อน-ลดอุณหภูมิในพื้นที่',
    copy: 'ผ้าใบกันสาดคุณภาพสูงจาก Siamrooftech ช่วยลดความร้อนจากแสงแดดที่ส่องตรงถึงผนังหรือทางเข้าหน้าบ้านช่วยลดอุณหภูมิภายในห้องได้ทันที',
  },
];

const care = [
  {
    ...awningInstallationCare[0],
    title: 'งานติดตั้งกันสาดที่รับน้ำหนักได้มากเพื่อความปลอดภัย',
    copy: 'เริ่มต้นจากการตรวจเช็คหน้างานจริงอย่างละเอียดเพื่อออกแบบการติดตั้งอย่างมีมาตรฐาน ให้ใช้งานได้ยาวนาน และคุ้มค่าทุกการลงทุน',
  },
  {
    ...awningInstallationCare[1],
    title: 'ป้องกันความเสี่ยงการเกิดอุบัติเหตุต่อผู้อยู่อาศัย',
    copy: 'กันสาดพับได้คุณภาพสูงจะมีความแข็งแรงและรับแรงตึงได้มากกว่า ประกอบกับการติดตั้งโดยทีมช่างผู้เชี่ยวชาญที่เข้าใจโครงสร้างหน้างานจริง ช่วยลดความเสี่ยงในการเกิดอุบัติเหตุระหว่างใช้งาน ให้ความปลอดภัยต่อชีวิตและทรัพย์สินของผู้อยู่อาศัย',
  },
  {
    ...awningInstallationCare[2],
    title: 'ผ้าใบกันสาดที่ใช้งานได้ยาวนานไม่ทำให้บ้านดูโทรม',
    copy: 'ผ้าใบที่บางจะเสื่อมสภาพตามกาลเวลา ทำให้สีซีดจางและส่งผลต่อหน้าตาของบ้านและเสื่อมความสามารถในการป้องกันแสงแดด ที่ Siamrooftech เราคัดเลือกผ้าใบคุณภาพสูงที่ทนทานต่อแดด-ฝน ช่วยให้กันสาดมีสีสันสดใหม่และยืดอายุการใช้งานได้ยาวนานกว่า',
  },
];

const trust = [
  { icon: Medal, value: '10+ ปี', label: 'ประสบการณ์งานผลิตและติดตั้งกันสาด' },
  { icon: Buildings, value: 'บ้าน · คาเฟ่ · ร้านค้า', label: 'กันสาดพับได้สำหรับหน้างานหลากหลายรูปแบบ' },
  { icon: MapPin, value: 'ประเมินราคาฟรี', label: 'กรุงเทพฯ นนทบุรี และปทุมธานี' },
  { icon: Wall, value: 'ความปลอดภัยต้องมาก่อน', label: 'ติดตั้งกันสาดโดยคำนึงถึงความปลอดภัยต่อการรับน้ำหนัก' },
];

const steps = [
  { ...electricAwningProcessSteps[0], alt: 'แจ้งรายละเอียดพื้นที่ติดตั้งกันสาด' },
  { ...electricAwningProcessSteps[1], note: 'ดูผนัง คาน และระยะยื่น', copy: 'ทีมตรวจตำแหน่งยึด วัดขนาดพื้นที่ และแนะนำผ้าใบให้เหมาะกับหน้างาน' },
  { ...electricAwningProcessSteps[2], title: 'สรุปรายการและนัดติดตั้ง', note: 'ลองกางและพับก่อนส่งมอบ', alt: 'ทีมช่างติดตั้งกันสาดตามนัดหมาย' },
];

const faq = [
  { question: 'กันสาดพับได้คิดราคาจากอะไร?', answer: 'ราคาขึ้นอยู่กับหน้ากว้าง ระยะยื่น ชนิดผ้าใบ ระบบที่เลือก และจุดติดตั้ง ส่งรูปพร้อมขนาดคร่าว ๆ ทาง LINE ให้ทีมช่วยประเมินเบื้องต้นได้ครับ' },
  { question: 'ส่งรูปมุมไหนให้ประเมินราคา?', answer: 'ถ่ายมุมกว้างให้เห็นพื้นที่ทั้งหมดและผนังหรือคานเหนือจุดติดตั้ง พร้อมแจ้งจังหวัด หน้ากว้าง และระยะที่อยากให้กันสาดยื่นออกมา' },
  { question: 'เลือกระบบมือหมุนหรือไฟฟ้าดี?', answer: 'ถ้าใช้งานเป็นช่วง ๆ ระบบมือหมุนก็เพียงพอในหลายพื้นที่ ถ้ากางและเก็บบ่อยหรือต้องการควบคุมด้วยรีโมท ลองพิจารณาแบบไฟฟ้าครับ' },
  { question: 'รับติดตั้งในพื้นที่ไหนบ้าง?', answer: 'บริการสำรวจและติดตั้งในกรุงเทพฯ นนทบุรี และปทุมธานี' },
];

export async function RetractableAwningProjectShowcase({ limit }: { limit?: number }) {
  const eligible = (await listPublishedProjects()).filter((project) =>
    project.type && project.images.some((image) => image.type === 'after') && getProjectPath(project)
  );
  const manual = eligible.find((project) => project.type === 'ระบบมือหมุน');
  const electric = eligible.find((project) => project.type === 'มอเตอร์ไฟฟ้า') ??
    eligible.find((project) => project.type === 'สองระบบ (มือหมุน + มอเตอร์ไฟฟ้า)');
  const projects = [
    ...eligible.filter((project) => project === manual || project === electric),
    ...eligible.filter((project) => project !== manual && project !== electric),
  ];
  return (
    <div data-funnel-section="portfolio">
      <ProjectShowcaseSection id="awning-projects" title="ตัวอย่างผลงาน" projects={projects.slice(0, limit)}
        containerWidth="wide" previewPhotos />
    </div>
  );
}

const hero = {
  eyebrow: 'สำหรับบ้าน ทาวน์โฮม ร้านค้า และธุรกิจ',
  title: 'รับออกแบบและติดตั้งกันสาดพับได้',
  copy: 'กันสาดพับได้สำหรับบ้านเดี่ยว-ทาวน์โฮม คาเฟ่ และสำนักงาน ใส่ใจตั้งแต่พื้นผิวหน้างานจนถึงติดตั้งพร้อมการรับประกันหลังใช้งาน',
  ctaLabel: 'สอบถาม-ประเมินราคาฟรี',
  image: 'https://assets.siamrooftech.com/original/90640f151a597617-5ab93407.webp',
  alt: 'ผลงานติดตั้งกันสาดพับได้ที่บ้านพักอาศัยของสยามรูฟเทค',
};

export const retractableContent = { hero, trust, features, care, steps, faq };

export function RetractableAwningAdsLanding(ad: RetractableAwningAd) {
  return <RetractableAwningLanding {...ad} />;
}

export function RetractableAwningLanding({ landingPage, position, showcase }: {
  landingPage?: string;
  position: string;
  showcase?: ReactNode;
}) {
  return (
    <main data-site-theme data-landing-page={landingPage}
      className="min-w-0 bg-white font-heading text-neutral-900 [--font-body:var(--font-heading)] [--font-sans:var(--font-heading)]">
      <AwningHero position={position} {...hero} />
      <AwningTrustedBy />
      <AwningTrust items={trust} />
      <AwningCategories product="กันสาดพับได้" />
      <AwningFeatures title="กันสาดพับได้ที่ตอบโจทย์พื้นที่ของคุณ" items={features} />
      <AwningCare heading="กันสาดพับเก็บได้ที่มาพร้อมการรับประกันงานติดตั้ง" intro="ให้ Siamrooftech ดูแลกันสาดพับได้ของคุณ ตั้งแต่เริ่มต้นสำรวจหน้างานและการติดตั้งไปจนถึงหลังการขาย เพื่อให้แน่ใจว่าหน้างานของลูกค้าจะได้รับการดูแลอย่างครบวงจรและหลีกเลี่ยงปัญหาต่างๆที่อาจจะเกิดขึ้น" items={care} />
      <div data-funnel-section="testimonials">
        <ElectricAwningTestimonials title="ประสบการณ์ติดตั้งกันสาดของสยามรูฟเทค"
          copy="ทีมติดตั้งกันสาดให้ทั้งบ้านพักอาศัยและร้านค้า แต่ละงานเริ่มจากดูพื้นที่ใช้งานและโครงสร้างที่รองรับจุดยึด" />
      </div>
      {showcase ?? (
        <>
          <Suspense fallback={<ProjectProofFallback />}><RetractableAwningProjectShowcase /></Suspense>
          <RetractableAwningProducts />
        </>
      )}
      <div data-funnel-section="process"><ElectricAwningProcess title="ติดตั้งกันสาดพับได้ใน 3 ขั้นตอน" steps={steps} /></div>
      <AwningFaq product="กันสาดพับได้" items={faq} />
      <AwningFinal position={position} title="ประเมินราคากันสาดพับได้" />
    </main>
  );
}

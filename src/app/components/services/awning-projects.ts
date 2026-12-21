import type { Project } from '@/features/projects/types';
import { getProjectPath } from '@/lib/project-url';

export const featured = {
  sriwaree: { id: 'u12Uzh3H1wJeNoLwsMO3', title: 'บ้านพัก สราญสิริ ศรีวารี', cover: 'u12Uzh3H1wJeNoLwsMO3-image-1' },
  bakery: { id: 'KyeA2zp2JohVgZMD0WpA', title: 'หน้าร้านเบเกอรี · พระราม 2', cover: 'KyeA2zp2JohVgZMD0WpA-image-3' },
  office: { id: 'ANocfCe2kmiS4wdtv5Sm', title: 'ทางเข้าสำนักงาน · สายไหม', cover: 'ANocfCe2kmiS4wdtv5Sm-image-3' },
  garden: { id: 'a49d6fd4-5885-4117-8752-5c732904cb02', title: 'บ้านพัก เขาย้อย เพชรบุรี', cover: '1795856048215-0' },
  coffee: { id: '0xsjRpgMF3TUL2uBcpum', title: 'หน้าร้านกาแฟ · มวลชน', cover: '1760377513595-0' },
  temple: { id: 'YsvKbIiaQVDi2SEhoFx3', title: 'วัดท่าพระ', cover: 'YsvKbIiaQVDi2SEhoFx3-image-3' },
  prawet: { id: 'XY5U8EZNDjSabhZN2jBM', title: 'บ้านพัก เขตประเวศ', cover: 'XY5U8EZNDjSabhZN2jBM-image-1' },
  cafe: { id: 'LRE2Xzf2H6faOfoMgC8N', title: 'คาเฟ่ สมุทรปราการ', cover: 'LRE2Xzf2H6faOfoMgC8N-image-1' },
  kiosk: { id: '9cOoM17u6XoB4eJIQi6O', title: 'เคาน์เตอร์ Black Duck · กรุงเทพฯ', cover: '9cOoM17u6XoB4eJIQi6O-image-3' },
  hotel: { id: 'O4X2bTHjDrQx4cXmU9bT', title: 'ทางเข้าโรงแรม · ลาดกระบัง', cover: 'O4X2bTHjDrQx4cXmU9bT-image-1' },
  terrace: { id: 'LQfEBn95phGTTk9y7dsx', title: 'ลานหน้าบ้าน · กรุงเทพฯ', cover: '1759941542649-1' },
};

const electricOrder = [featured.sriwaree, featured.bakery, featured.office, featured.garden, featured.coffee, featured.temple];
const foldingOrder = [featured.prawet, featured.cafe, featured.kiosk, featured.hotel, featured.terrace, featured.coffee];

function categoryFor(category: string, electric: boolean) {
  if (category === 'บ้านพักอาศัย') return 'บ้านพัก';
  if (category === 'ร้านอาหารและคาเฟ่') return electric ? 'ร้านและคาเฟ่' : 'คาเฟ่';
  if (category === 'ร้านค้า') return electric ? 'ร้านและคาเฟ่' : 'ร้านค้า';
  if (category === 'สำนักงาน' || category === 'โรงแรม') return category;
  return 'อื่น ๆ';
}

export function selectAwningProjects(published: Project[], electric: boolean) {
  const order = electric ? electricOrder : foldingOrder;
  return order.flatMap(item => {
    const project = published.find(candidate => candidate.id === item.id);
    if (!project || !getProjectPath(project) || project.isPublished === false) return [];
    // The cafe's description and structured drive disagree. The garden width is rounded in the feed.
    const drive = project.id === featured.cafe.id ? undefined : project.type;
    if (electric && drive !== 'มอเตอร์ไฟฟ้า' && drive !== 'สองระบบ (มือหมุน + มอเตอร์ไฟฟ้า)') return [];
    const photos = project.images.filter(photo => photo.original_size).sort((a, b) => a.order_index - b.order_index);
    const after = photos.filter(photo => photo.type === 'after');
    const cover = after.find(photo => photo.id === item.cover) ?? after[0];
    if (!cover) return [];
    const images = [cover, ...photos.filter(photo => photo !== cover)];
    const width = project.id === featured.garden.id ? undefined : project.width;
    const size = width && project.extension ? `${width} × ${project.extension} ม.` :
      project.extension ? `ยื่น ${project.extension} ม.` : width ? `กว้าง ${width} ม.` : '';
    const system = drive === 'ระบบมือหมุน' ? 'มือหมุน' : drive === 'มอเตอร์ไฟฟ้า' ? drive : drive ? 'ไฟฟ้า + มือหมุน' : '';
    const edge = project.fabric_edge?.replace('ตัดเรียบ', 'ตรง').replace(' + พิมพ์ Logo', ' พิมพ์โลโก้');
    return [{
      id: project.id, images, size, edge,
      category: categoryFor(project.category, electric),
      title: item.title,
      dimensions: [size, system].filter(Boolean).join(' · '),
      details: [project.canvas_material, project.arms_count && `${project.arms_count} แขนพับ`, edge && `ชาย${edge}`].filter(Boolean).join(' · '),
    }];
  });
}

import Image from 'next/image';
import styles from './AwningServicePage.module.css';

const models = [
  {
    name: 'Classic White', contain: true, color: 'ขาว', frame: 'โครงเปิด',
    src: '/images/landing/retractable-awning/classic-white.webp',
    alt: 'แขนพับและชุดยึดสีขาวของกันสาดผ้าลายทางแดง',
  },
  {
    name: 'Modern Black', contain: true, color: 'ดำ', frame: 'โครงเปิด',
    src: '/images/landing/retractable-awning/modern-black.webp',
    alt: 'ตัวอย่างโครงเปิดสีดำกับชายผ้าสีเทา',
    reference: 'YCM-A001',
  },
  {
    name: 'Graphite Grey', color: 'เทา', frame: 'โครงเปิด',
    src: '/images/landing/retractable-awning/graphite-grey.webp',
    alt: 'กันสาดโครงสีเทากางผ้าใบสีม่วงเหนือหน้าต่าง',
  },
  {
    name: 'Full Cassette', color: 'ขาว / เทา / ดำ ตามรุ่น', frame: 'กล่องเต็ม',
    src: '/images/landing/retractable-awning/full-cassette-extended.webp',
    alt: 'กันสาดกล่องเต็มขณะกางเหนือระเบียงบ้าน',
  },
];

export function Collections({ title }: { title: string }) {
  return <section id="awning-products" className={styles.models}>
    <h2>รุ่นและสเปก{title}</h2>
    <div>{models.map(({ name, frame, color, src, alt, reference, contain }) => <div key={name} data-model={name}>
      <div className={styles.modelImage}>
        <Image fill src={src} sizes="(max-width:730px) 94vw, 450px" alt={alt}
          className={contain ? 'object-contain' : 'object-cover'} />
      </div>
      <h3>{name}</h3>
      <dl>
        <dt>โครง</dt><dd>{frame}</dd>
        <dt>สีโครง</dt><dd>{color}</dd>
        <dt>{reference ? 'สเปกอ้างอิง' : 'แขนพับ'}</dt><dd>{reference && reference + ' · '}แขนโซ่</dd>
      </dl>
    </div>)}</div>
  </section>;
}

export function Measure() {
  return <svg viewBox="0 0 640 312" role="img" aria-label="วัดหน้ากว้างตามผนัง ระยะยื่นออกจากผนัง และความสูงจากพื้นถึงแนวติดตั้ง">
    <rect width="640" height="312" fill="var(--color-site-wall)" />
    <path d="M100 65H430V238H100Z" fill="var(--color-site-canvas)" opacity=".35" />
    <path d="M100 238H430L560 300H230Z" fill="var(--color-site-canvas)" opacity=".55" />
    <path d="M140 119H330V238H140Z M235 119V238" stroke="var(--color-site-surface)" strokeWidth="5" fill="var(--color-site-mist)" />
    <path d="M100 82H430L550 148H220Z" fill="var(--color-site-success)" />
    {Array.from({length: 6}, (_,i) => <path key={i} d="M115 82h25l120 66h-25Z" transform={`translate(${i*54})`} fill="var(--color-site-surface)" opacity=".26" />)}
    <path d="M220 148H550v13H220Z" fill="var(--color-site-evergreen)" />
    <path d="M100 39v12m0-6H430m0-6v12M64 82h12m-6 0V238m-6 0h12M457 69l-6 12m3-6 120 66m-3 6 6-12" stroke="var(--color-site-danger)" strokeWidth="2" />
    <g fill="var(--color-site-danger)" fontSize="24" fontWeight="bold" textAnchor="middle">
      <text x="265" y="32">หน้ากว้าง</text>
      <text transform="translate(53 160) rotate(-90)">ความสูง</text>
      <text transform="translate(525 95) rotate(29)">ระยะยื่น</text>
    </g>
  </svg>;
}

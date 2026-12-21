import { Suspense } from 'react';
import { PublicContainer } from '@/components/ui/public';
import { listPublishedProjects } from '@/features/projects/server/repository';
import type { getOrganicServicePage } from '@/lib/service-pages';
import { ElectricAwningLanding, electricContent } from '../google-ads/ElectricAwningAdsLanding';
import { RetractableAwningLanding, retractableContent } from '../google-ads/RetractableAwningAdsLanding';
import { buildServiceSchema } from './ServiceLandingPage';

import { ProjectProofFallback } from '../google-ads/ElectricAwningProjectProof';
import { Projects } from './AwningProjects';
import { Collections } from './AwningIllustrations';
import { selectAwningProjects } from './awning-projects';
import styles from './AwningServicePage.module.css';

type Page = ReturnType<typeof getOrganicServicePage>;

async function InstallationGrid({ page }: { page: Page }) {
  const works = selectAwningProjects(await listPublishedProjects(), page.electric);
  return <Projects works={works} keyword={page.primaryKeyword} />;
}

export default function AwningLandingPage({ page }: { page: Page }) {
  const Landing = page.electric ? ElectricAwningLanding : RetractableAwningLanding;
  const content = page.electric ? electricContent : retractableContent;
  const schema = buildServiceSchema({
    ...page,
    serviceName: 'รับติดตั้ง' + page.title,
    intro: content.hero.copy,
    faqs: [...content.faq],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Landing
        position={page.primaryKeyword}
        showcase={
          <PublicContainer width="wide" className={styles.page + ' ' + styles.showcase}>
            <div id="awning-projects">
              <Suspense fallback={<ProjectProofFallback />}>
                <InstallationGrid page={page} />
              </Suspense>
            </div>
            <Collections title={page.title} />
          </PublicContainer>
        }
      />
    </>
  );
}

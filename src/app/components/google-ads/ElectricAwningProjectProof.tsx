/**
 * Project proof sections of the electric awning ad landing pages.
 *
 * They read published projects from D1, so each renders inside its own Suspense
 * boundary: the hero and the rest of the page stream at once instead of waiting
 * for the query (which delayed LCP and shifted the footer).
 */
import Image from 'next/image';
import { Images, MapPin, Power, Ruler, Stack } from '@phosphor-icons/react/dist/ssr';
import { AdsSectionHeading } from '@/app/components/google-ads/AdsLandingPrimitives';
import { ProjectShowcaseSection } from '@/app/components/projects/ProjectShowcase';
import { getPublishedProjectById, listPublishedProjects } from '@/features/projects/server/repository';
import { getProjectProof } from '@/lib/project-proof';
import { getProjectPath } from '@/lib/project-url';

const selectedProjects = [
  { id: 'u12Uzh3H1wJeNoLwsMO3', imageIndex: 1 },
  { id: 'KyeA2zp2JohVgZMD0WpA', imageIndex: 2 },
  { id: 'ANocfCe2kmiS4wdtv5Sm', imageIndex: 0 },
] as const;

const GOOGLE_ADS_PROJECT_COUNT = 10;

async function googleAdsProjects() {
  const published = await listPublishedProjects();
  const eligible = published.filter((project) => {
    const { serviceType } = getProjectProof(project);
    return project.images.length && getProjectPath(project) &&
      (serviceType === 'กันสาดพับไฟฟ้า' || serviceType === 'กันสาดพับเก็บได้สองระบบ');
  });
  const featuredIds = new Set<string>(selectedProjects.map(({ id }) => id));
  const featured = selectedProjects.flatMap(({ id }) => eligible.filter((project) => project.id === id));
  return [...featured, ...eligible.filter(({ id }) => !featuredIds.has(id))].slice(0, GOOGLE_ADS_PROJECT_COUNT);
}

async function selectedProjectProofs() {
  const found = await Promise.all(selectedProjects.map(async ({ id, imageIndex }) => {
    const project = await getPublishedProjectById(id);
    if (!project?.images.length) return [];
    const chosenImage = project.images[imageIndex] ?? project.images[0];
    return [{ project, proof: getProjectProof(project), chosenImage }];
  }));
  return found.flat();
}

/** Google Ads landing gallery: featured projects first, then other electric awning work. */
export async function GoogleAdsProjectShowcase({ position, limit }: { position: string; limit?: number }) {
  const showcaseProjects = await googleAdsProjects();
  return (
    <div data-funnel-section="portfolio">
      <ProjectShowcaseSection
        id="awning-projects"
        title="ตัวอย่างงานติดตั้งกันสาดไฟฟ้า"
        projects={showcaseProjects.slice(0, limit)}
        morePosition={`${position}_project_gallery_more`}
        containerWidth="wide"
        previewPhotos
      />
    </div>
  );
}

/** ChatGPT Ads landing: three selected projects with their proof details. */
export async function ChatgptProjectProofs() {
  const projects = await selectedProjectProofs();
  return (
    <section data-funnel-section="portfolio" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center [&>div]:mx-auto [&_svg]:mx-auto">
          <AdsSectionHeading
            tone="monochrome"
            eyebrow=""
            title="กันสาดไฟฟ้าสำหรับ บ้าน คาเฟ่ และสำนักงาน"
            icon={Images}
            copy=""
          />
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {projects.map(({ project, proof, chosenImage }) => (
            <article key={project.id} className="min-w-0 border-b border-neutral-300 pb-6 text-left">
              <Image
                src={chosenImage?.original_size || project.featured_image || project.images[0].original_size}
                alt={chosenImage?.alt_text || project.images[0]?.alt_text || `ผลงานกันสาดไฟฟ้า ${proof.category}`}
                width={900}
                height={675}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="pt-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-neutral-900">{proof.category}</p>
                  <p className="text-xs text-neutral-600">{project.year}</p>
                </div>
                <h3 className="mt-3 text-xl font-bold text-neutral-900">
                  {project.location || `${proof.category} · ${proof.serviceArea}`}
                </h3>
                <dl className="mt-5 grid gap-3 text-sm">
                  <div className="flex gap-3">
                    <Power aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-600" />
                    <div><dt className="sr-only">ระบบ</dt><dd>{proof.type}</dd></div>
                  </div>
                  <div className="flex gap-3">
                    <Ruler aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-600" />
                    <div><dt className="sr-only">ขนาด</dt><dd>{proof.dimensions}</dd></div>
                  </div>
                  <div className="flex gap-3">
                    <Stack aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-600" />
                    <div>
                      <dt className="sr-only">วัสดุและโครงสร้าง</dt>
                      <dd>
                        {proof.material}
                        {project.arms_count ? ` · ${project.arms_count} แขนพับ` : ''}
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-600" />
                    <div><dt className="sr-only">พื้นที่</dt><dd>{proof.serviceArea}</dd></div>
                  </div>
                </dl>
                <p className="mt-5 border-t border-neutral-300 pt-5 text-sm leading-7 text-neutral-600">{proof.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Reserved space while the project query streams in; the section sits far below the fold. */
export function ProjectProofFallback() {
  return <div data-funnel-section="portfolio" aria-busy="true" className="min-h-screen bg-white" />;
}

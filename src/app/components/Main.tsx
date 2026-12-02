import HeroSection from "./section/HeroSection";
import TrustedBy from "./section/TrustedBy";
import WhyUs from "./section/WhyUs";
import HowItWorks from "./section/HowItWorks";
import EndSection from "./section/EndSection";
import FinalCTASection from '@/components/site/FinalCTASection';
import Whyus2 from "./section/WhyUs2";
import DamageWarningSection from "./section/DamageWarningSection";
import type { Project } from '@/features/projects/types';
import { ProjectShowcaseSection } from "./projects/ProjectShowcase";
import LineContactButton from "@/features/line-contact/LineContactButton";

type Props = {
  keyword: string;
  projects: Project[];
};
const Main = (props: Props) => {
  const { keyword, projects } = props;

  // The latest projects, one per row; the rest are on /projects.
  const HOME_PROJECTS = 6;
  const shownProjects = projects.slice(0, HOME_PROJECTS);
  const hasMore = projects.length > HOME_PROJECTS;

  return (
    <>
      <HeroSection keyword="กันสาดไฟฟ้า" />

      <div className="border-y border-site-border bg-white py-6">
        <TrustedBy animated />
      </div>

      <section className="bg-white py-12 md:py-16">
        <WhyUs keyword={keyword} />
      </section>

      <ProjectShowcaseSection
        projects={shownProjects}
        title={`ตัวอย่างงานติดตั้ง${keyword}`}
        morePosition={hasMore ? 'homepage_project_gallery_more' : undefined}
      />

      <DamageWarningSection />

      <section className="bg-site-background py-12 md:py-16">
        <Whyus2 keyword={keyword} />
      </section>

      <section className="flex w-full flex-col items-center gap-6 bg-white py-12 md:py-16">
        <HowItWorks keyword={keyword} />
        <div className="flex w-full items-center justify-center px-4">
          <LineContactButton analyticsPosition="bottom" />
        </div>
      </section>

      <FinalCTASection compactLineButton />
      <EndSection />
    </>
  );
};

export default Main;

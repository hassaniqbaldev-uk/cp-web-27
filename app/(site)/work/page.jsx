import Footer from "@/components/layout/Footer";
import WorkHero from "@/components/sections/WorkHero";
import WorkProjects from "@/components/sections/WorkProjects";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/work");

const Work = () => {
  return (
    <>
      {/* One black backdrop so the hero glows can run on behind the projects. */}
      <div className="bg-black">
        <WorkHero />
        <WorkProjects />
      </div>

      <Footer />
    </>
  );
};

export default Work;

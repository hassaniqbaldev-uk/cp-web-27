import Footer from "@/components/layout/Footer";
import DriveUkBrand from "@/components/sections/DriveUkBrand";
import DriveUkCta from "@/components/sections/DriveUkCta";
import DriveUkFeature from "@/components/sections/DriveUkFeature";
import DriveUkHero from "@/components/sections/DriveUkHero";
import DriveUkMoreWork from "@/components/sections/DriveUkMoreWork";
import DriveUkPages from "@/components/sections/DriveUkPages";
import DriveUkProblem from "@/components/sections/DriveUkProblem";
import DriveUkResults from "@/components/sections/DriveUkResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/drive-uk");

const DriveUk = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/drive-uk")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#131C45]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <DriveUkHero />
        <DriveUkProblem />
        <DriveUkBrand />
        <DriveUkPages />
        <DriveUkFeature />
        <DriveUkResults />
        <DriveUkCta />
      </HorizontalScroll>

      <DriveUkMoreWork />

      <Footer />
    </>
  );
};

export default DriveUk;

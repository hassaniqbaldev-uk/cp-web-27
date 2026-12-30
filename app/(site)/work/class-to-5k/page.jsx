import Footer from "@/components/layout/Footer";
import ClassTo5kBrand from "@/components/sections/ClassTo5kBrand";
import ClassTo5kCta from "@/components/sections/ClassTo5kCta";
import ClassTo5kFeature from "@/components/sections/ClassTo5kFeature";
import ClassTo5kHero from "@/components/sections/ClassTo5kHero";
import ClassTo5kMoreWork from "@/components/sections/ClassTo5kMoreWork";
import ClassTo5kPages from "@/components/sections/ClassTo5kPages";
import ClassTo5kProblem from "@/components/sections/ClassTo5kProblem";
import ClassTo5kResults from "@/components/sections/ClassTo5kResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/class-to-5k");

const ClassTo5k = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/class-to-5k")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#FFF8E9]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <ClassTo5kHero />
        <ClassTo5kProblem />
        <ClassTo5kBrand />
        <ClassTo5kPages />
        <ClassTo5kFeature />
        <ClassTo5kResults />
        <ClassTo5kCta />
      </HorizontalScroll>

      <ClassTo5kMoreWork />

      <Footer />
    </>
  );
};

export default ClassTo5k;

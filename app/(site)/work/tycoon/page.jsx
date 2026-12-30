import Footer from "@/components/layout/Footer";
import TycoonBrand from "@/components/sections/TycoonBrand";
import TycoonCta from "@/components/sections/TycoonCta";
import TycoonFeature from "@/components/sections/TycoonFeature";
import TycoonHero from "@/components/sections/TycoonHero";
import TycoonMoreWork from "@/components/sections/TycoonMoreWork";
import TycoonPages from "@/components/sections/TycoonPages";
import TycoonProblem from "@/components/sections/TycoonProblem";
import TycoonResults from "@/components/sections/TycoonResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/tycoon");

const Tycoon = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/tycoon")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#361246]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <TycoonHero />
        <TycoonProblem />
        <TycoonBrand />
        <TycoonPages />
        <TycoonFeature />
        <TycoonResults />
        <TycoonCta />
      </HorizontalScroll>

      <TycoonMoreWork />

      <Footer />
    </>
  );
};

export default Tycoon;

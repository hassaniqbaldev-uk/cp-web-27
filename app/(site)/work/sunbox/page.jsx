import Footer from "@/components/layout/Footer";
import SunboxBrand from "@/components/sections/SunboxBrand";
import SunboxCta from "@/components/sections/SunboxCta";
import SunboxFeature from "@/components/sections/SunboxFeature";
import SunboxHero from "@/components/sections/SunboxHero";
import SunboxMoreWork from "@/components/sections/SunboxMoreWork";
import SunboxPages from "@/components/sections/SunboxPages";
import SunboxProblem from "@/components/sections/SunboxProblem";
import SunboxResults from "@/components/sections/SunboxResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/sunbox");

const Sunbox = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/sunbox")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#021D32]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <SunboxHero />
        <SunboxProblem />
        <SunboxBrand />
        <SunboxPages />
        <SunboxFeature />
        <SunboxResults />
        <SunboxCta />
      </HorizontalScroll>

      <SunboxMoreWork />

      <Footer />
    </>
  );
};

export default Sunbox;

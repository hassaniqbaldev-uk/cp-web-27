import Footer from "@/components/layout/Footer";
import AmnisBrand from "@/components/sections/AmnisBrand";
import AmnisCta from "@/components/sections/AmnisCta";
import AmnisFeature from "@/components/sections/AmnisFeature";
import AmnisHero from "@/components/sections/AmnisHero";
import AmnisMoreWork from "@/components/sections/AmnisMoreWork";
import AmnisPages from "@/components/sections/AmnisPages";
import AmnisProblem from "@/components/sections/AmnisProblem";
import AmnisResults from "@/components/sections/AmnisResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/amnis");

const Amnis = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/amnis")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#52366D]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <AmnisHero />
        <AmnisProblem />
        <AmnisBrand />
        <AmnisPages />
        <AmnisFeature />
        <AmnisResults />
        <AmnisCta />
      </HorizontalScroll>

      <AmnisMoreWork />

      <Footer />
    </>
  );
};

export default Amnis;

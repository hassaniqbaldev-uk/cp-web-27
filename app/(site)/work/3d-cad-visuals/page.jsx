import Footer from "@/components/layout/Footer";
import CadVisualsBrand from "@/components/sections/CadVisualsBrand";
import CadVisualsCta from "@/components/sections/CadVisualsCta";
import CadVisualsFeature from "@/components/sections/CadVisualsFeature";
import CadVisualsHero from "@/components/sections/CadVisualsHero";
import CadVisualsMoreWork from "@/components/sections/CadVisualsMoreWork";
import CadVisualsPages from "@/components/sections/CadVisualsPages";
import CadVisualsProblem from "@/components/sections/CadVisualsProblem";
import CadVisualsResults from "@/components/sections/CadVisualsResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/3d-cad-visuals");

const CadVisuals = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/3d-cad-visuals")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#0C0045]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <CadVisualsHero />
        <CadVisualsProblem />
        <CadVisualsBrand />
        <CadVisualsPages />
        <CadVisualsFeature />
        <CadVisualsResults />
        <CadVisualsCta />
      </HorizontalScroll>

      <CadVisualsMoreWork />

      <Footer />
    </>
  );
};

export default CadVisuals;

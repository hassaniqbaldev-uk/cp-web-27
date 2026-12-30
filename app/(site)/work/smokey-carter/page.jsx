import Footer from "@/components/layout/Footer";
import SmokeyCarterBrand from "@/components/sections/SmokeyCarterBrand";
import SmokeyCarterCta from "@/components/sections/SmokeyCarterCta";
import SmokeyCarterFeature from "@/components/sections/SmokeyCarterFeature";
import SmokeyCarterHero from "@/components/sections/SmokeyCarterHero";
import SmokeyCarterMoreWork from "@/components/sections/SmokeyCarterMoreWork";
import SmokeyCarterPages from "@/components/sections/SmokeyCarterPages";
import SmokeyCarterProblem from "@/components/sections/SmokeyCarterProblem";
import SmokeyCarterResults from "@/components/sections/SmokeyCarterResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/smokey-carter");

const SmokeyCarter = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/smokey-carter")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#232323]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <SmokeyCarterHero />
        <SmokeyCarterProblem />
        <SmokeyCarterBrand />
        <SmokeyCarterPages />
        <SmokeyCarterFeature />
        <SmokeyCarterResults />
        <SmokeyCarterCta />
      </HorizontalScroll>

      <SmokeyCarterMoreWork />

      <Footer />
    </>
  );
};

export default SmokeyCarter;

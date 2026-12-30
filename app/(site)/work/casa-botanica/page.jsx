import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";
import Footer from "@/components/layout/Footer";
import CasaBotanicaCta from "@/components/sections/CasaBotanicaCta";
import CasaBotanicaMoreWork from "@/components/sections/CasaBotanicaMoreWork";
import CasaBotanicaHero from "@/components/sections/CasaBotanicaHero";
import CasaBotanicaPages from "@/components/sections/CasaBotanicaPages";
import CasaBotanicaResults from "@/components/sections/CasaBotanicaResults";
import CasaBotanicaTestimonial from "@/components/sections/CasaBotanicaTestimonial";
import CasaBotanicaBrand from "@/components/sections/CasaBotanicaBrand";
import CasaBotanicaTemplate from "@/components/sections/CasaBotanicaTemplate";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";

export const metadata = pageMetadata("/work/casa-botanica");

const CasaBotanica = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/casa-botanica")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#022B32]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <CasaBotanicaHero />
        <CasaBotanicaTemplate />
        <CasaBotanicaBrand />
        <CasaBotanicaPages />
        <CasaBotanicaResults />
        <CasaBotanicaTestimonial />
        <CasaBotanicaCta />
      </HorizontalScroll>

      <CasaBotanicaMoreWork />

      <Footer />
    </>
  );
};

export default CasaBotanica;

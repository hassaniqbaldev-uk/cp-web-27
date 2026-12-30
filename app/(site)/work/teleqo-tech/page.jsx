import Footer from "@/components/layout/Footer";
import TeleqoTechCta from "@/components/sections/TeleqoTechCta";
import TeleqoTechMoreWork from "@/components/sections/TeleqoTechMoreWork";
import TeleqoTechHero from "@/components/sections/TeleqoTechHero";
import TeleqoTechPages from "@/components/sections/TeleqoTechPages";
import TeleqoTechResults from "@/components/sections/TeleqoTechResults";
import TeleqoTechTestimonial from "@/components/sections/TeleqoTechTestimonial";
import TeleqoTechBrand from "@/components/sections/TeleqoTechBrand";
import TeleqoTechProblem from "@/components/sections/TeleqoTechProblem";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/teleqo-tech");

const TeleqoTech = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/teleqo-tech")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#0B1A21]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <TeleqoTechHero />
        <TeleqoTechProblem />
        <TeleqoTechBrand />
        <TeleqoTechPages />
        <TeleqoTechResults />
        <TeleqoTechTestimonial />
        <TeleqoTechCta />
      </HorizontalScroll>

      <TeleqoTechMoreWork />

      <Footer />
    </>
  );
};

export default TeleqoTech;

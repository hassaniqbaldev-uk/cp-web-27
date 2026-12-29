import { paidMediaFormServices } from "@/config/common";
import Footer from "@/components/layout/Footer";
import ServiceFooterCta from "@/components/layout/ServiceFooterCta";
import PlanetGloopBrand from "@/components/sections/PlanetGloopBrand";
import PlanetGloopCta from "@/components/sections/PlanetGloopCta";
import PlanetGloopFeature from "@/components/sections/PlanetGloopFeature";
import PlanetGloopHero from "@/components/sections/PlanetGloopHero";
import PlanetGloopMoreWork from "@/components/sections/PlanetGloopMoreWork";
import PlanetGloopPages from "@/components/sections/PlanetGloopPages";
import PlanetGloopProblem from "@/components/sections/PlanetGloopProblem";
import PlanetGloopResults from "@/components/sections/PlanetGloopResults";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/planet-gloop");

const PlanetGloop = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/planet-gloop")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#2C0147]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <PlanetGloopHero />
        <PlanetGloopProblem />
        <PlanetGloopBrand />
        <PlanetGloopPages />
        <PlanetGloopFeature />
        <PlanetGloopResults />
        <PlanetGloopCta />
      </HorizontalScroll>

      <PlanetGloopMoreWork />

      {/* Same footer CTA as the Work page. */}
      <Footer
        cta={
          <ServiceFooterCta
            title={
              <>
                <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                  Not sure
                </span>{" "}
                <br className="max-xl:hidden" />
                where your <br />
                ad budget is <br className="max-xl:hidden" />
                going?
              </>
            }
            subtitle="Send us the accounts and the pages. We’ll show you what’s working, what’s wasting money and which channel to put more into."
            quote="Spending on Google and Meta but not sure which brings enquiries."
            phoneTitleClassName="max-sm:text-[32px] max-sm:leading-[34px]"
            submitLabel="Send my ad details"
            services={paidMediaFormServices}
          />
        }
      />
    </>
  );
};

export default PlanetGloop;

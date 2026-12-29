import { paidMediaFormServices } from "@/config/common";
import Footer from "@/components/layout/Footer";
import ServiceFooterCta from "@/components/layout/ServiceFooterCta";
import IvyDukeCta from "@/components/sections/IvyDukeCta";
import IvyDukeMoreWork from "@/components/sections/IvyDukeMoreWork";
import IvyDukeHero from "@/components/sections/IvyDukeHero";
import IvyDukePages from "@/components/sections/IvyDukePages";
import IvyDukeResults from "@/components/sections/IvyDukeResults";
import IvyDukeCheckout from "@/components/sections/IvyDukeCheckout";
import IvyDukeWork from "@/components/sections/IvyDukeWork";
import IvyDukeProblem from "@/components/sections/IvyDukeProblem";
import HorizontalScroll from "@/components/ui/HorizontalScroll";
import ScrollToTopOnLoad from "@/components/ui/ScrollToTopOnLoad";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, caseStudySchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/work/ivy-duke");

const IvyDuke = () => {
  return (
    <>
      <JsonLd data={caseStudySchema("/work/ivy-duke")} />

      <ScrollToTopOnLoad />

      {/* 120px between panels; the end padding stops the last card centred. */}
      <HorizontalScroll
        className="bg-[#2F3320]"
        trackClassName="gap-[120px] pr-[calc((100vw/var(--panels-zoom,1)-1203px)/2)] max-xl:gap-[100px] max-xl:pt-[150px] max-xl:pr-0 max-xl:pb-[120px] max-sm:gap-[80px] max-sm:pt-[130px] max-sm:pb-[80px]"
      >
        <IvyDukeHero />
        <IvyDukeProblem />
        <IvyDukeWork />
        <IvyDukePages />
        <IvyDukeResults />
        <IvyDukeCheckout />
        <IvyDukeCta />
      </HorizontalScroll>

      <IvyDukeMoreWork />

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

export default IvyDuke;

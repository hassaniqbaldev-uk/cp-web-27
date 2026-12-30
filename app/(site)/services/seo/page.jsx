import {
  seoCaseStudies,
  seoFaqs,
  seoFormServices,
  seoPricingPlans,
} from "@/config/common";
import ServiceFooterCta from "@/components/layout/ServiceFooterCta";
import Footer from "@/components/layout/Footer";
import Faqs from "@/components/sections/Faqs";
import SeoCheck from "@/components/sections/SeoCheck";
import SeoHero from "@/components/sections/SeoHero";
import SeoMonthly from "@/components/sections/SeoMonthly";
import SeoNeeds from "@/components/sections/SeoNeeds";
import SeoProcess from "@/components/sections/SeoProcess";
import ServiceCaseStudies from "@/components/sections/ServiceCaseStudies";
import ServicePricing from "@/components/sections/ServicePricing";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, servicePageSchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/services/seo");

const Seo = () => {
  return (
    <>
      <JsonLd data={servicePageSchema("/services/seo")} />

      <SeoHero />

      <SeoNeeds />

      <SeoMonthly />

      <ServiceCaseStudies
        id="seo-case-studies"
        title={
          <>
            Results, including rebuilds <br className="max-xl:hidden" />
            <span className="text-black/50">where rankings were kept</span>
          </>
        }
        items={seoCaseStudies}
        outlinedDots
      />

      <SeoProcess />

      <SeoCheck />

      <ServicePricing
        id="seo-pricing"
        title={
          <>
            How much does <br />
            <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
              SEO cost?
            </span>
          </>
        }
        subtitle="SEO audit from £750. Monthly SEO from £500. Migration SEO from £1,000. Measured against a baseline we agree at the start."
        plans={seoPricingPlans}
        note={
          <>
            Small SEO agencies typically charge £1,000 to £2,500 a month. Ours
            start from £500, <br className="max-xl:hidden" />
            on a rolling monthly contract.
          </>
        }
      />

      <Faqs
        id="seo-faqs"
        title={
          <>
            SEO <span className="text-black/50">FAQs</span>
          </>
        }
        items={seoFaqs}
      />

      <Footer
        cta={
          <ServiceFooterCta
            title={
              <>
                Not being <br className="sm:max-xl:hidden" />
                found for the{" "}
                <span className="block w-fit bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent max-xl:mx-auto">
                  searches <br className="max-xl:hidden" />
                  that matter?
                </span>
              </>
            }
            subtitle="Send the URL and the three searches you want to be found for. We’ll tell you where you stand and what would move it."
            quote="We used to rank for our main service and now we don’t"
            submitLabel="Send my SEO details"
            services={seoFormServices}
            phoneTitleClassName="max-sm:text-[32px] max-sm:leading-[34px]"
          />
        }
      />
    </>
  );
};

export default Seo;

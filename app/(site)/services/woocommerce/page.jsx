import {
  woocommerceCaseStudies,
  woocommerceFaqs,
  woocommerceFormServices,
  woocommercePricingDetails,
  woocommercePricingPlans,
} from "@/config/common";
import ServiceFooterCta from "@/components/layout/ServiceFooterCta";
import Footer from "@/components/layout/Footer";
import Faqs from "@/components/sections/Faqs";
import ServiceCaseStudies from "@/components/sections/ServiceCaseStudies";
import ServicePricing from "@/components/sections/ServicePricing";
import WoocommerceBuilt from "@/components/sections/WoocommerceBuilt";
import WoocommerceCheck from "@/components/sections/WoocommerceCheck";
import WoocommerceFit from "@/components/sections/WoocommerceFit";
import WoocommerceHero from "@/components/sections/WoocommerceHero";
import WoocommerceIncluded from "@/components/sections/WoocommerceIncluded";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, servicePageSchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/services/woocommerce");

const Woocommerce = () => {
  return (
    <>
      <JsonLd data={servicePageSchema("/services/woocommerce")} />

      <WoocommerceHero />

      <WoocommerceBuilt />

      <WoocommerceFit />

      <WoocommerceCheck />

      <WoocommerceIncluded />

      <ServiceCaseStudies
        id="woocommerce-case-studies"
        title={
          <>
            <span className="text-blue">WooCommerce</span> <br />
            stores we’ve built
          </>
        }
        items={woocommerceCaseStudies}
        outlinedDots
      />

      <ServicePricing
        id="woocommerce-pricing"
        title={
          <>
            How much does a <br />
            <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent max-xl:inline-block max-xl:text-balance">
              WooCommerce store cost?
            </span>
          </>
        }
        subtitle="WooCommerce stores from £3,500. Migrations from Shopify, Magento and Squarespace available."
        plans={woocommercePricingPlans}
        details={woocommercePricingDetails}
        note="Agency-built online stores typically cost £5,000 to £15,000. Ours start from £3,500."
      />

      <Faqs
        id="woocommerce-faqs"
        title={
          <>
            Woo <br className="sm:max-xl:hidden" />
            Commerce <br className="max-xl:hidden" />
            <span className="text-black/50">FAQs</span>
          </>
        }
        items={woocommerceFaqs}
      />

      <Footer
        cta={
          <ServiceFooterCta
            title={
              <>
                A product <br className="max-xl:hidden" />
                that doesn’t <br />
                <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                  fit a standard
                </span>{" "}
                <br className="lg:max-xl:hidden" />
                <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                  catalogue?
                </span>
              </>
            }
            subtitle="Send us the store URL and the product that’s hardest to sell online."
            quote="Made-to-measure products with prices that change by size."
            submitLabel="Send my store details"
            services={woocommerceFormServices}
            phoneTitleClassName="max-sm:text-[32px] max-sm:leading-[34px]"
          />
        }
      />
    </>
  );
};

export default Woocommerce;

import { servicesFaqs } from "@/config/common";
import Footer from "@/components/layout/Footer";
import Faqs from "@/components/sections/Faqs";
import ServicesGroups from "@/components/sections/ServicesGroups";
import ServicesHero from "@/components/sections/ServicesHero";
import Testimonials from "@/components/sections/Testimonials";
import Work from "@/components/sections/Work";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd, servicePageSchema } from "@/lib/seo/jsonLd";

export const metadata = pageMetadata("/services");

const Services = () => {
  return (
    <>
      <JsonLd data={servicePageSchema("/services")} />

      <ServicesHero />
      <ServicesGroups />
      <Work />

      {/* Placeholder: drafted banner copy, to be replaced. */}
      <Testimonials
        id="services-testimonials"
        bannerText={
          <>
            Not sure which service you need? <br className="max-xl:hidden" />
            Tell us what you’re trying to do and we’ll point you the right way.
          </>
        }
        bannerCtaLabel="Tell us about it"
        bannerHref="/contact"
      />

      <Faqs id="services-faqs" items={servicesFaqs} />

      <Footer />
    </>
  );
};

export default Services;

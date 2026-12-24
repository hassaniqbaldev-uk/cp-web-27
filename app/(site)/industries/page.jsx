import { industriesFaqs } from "@/config/common";
import Footer from "@/components/layout/Footer";
import Faqs from "@/components/sections/Faqs";
import IndustriesHero from "@/components/sections/IndustriesHero";
import IndustriesSectors from "@/components/sections/IndustriesSectors";
import Testimonials from "@/components/sections/Testimonials";
import Work from "@/components/sections/Work";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/industries");

const Industries = () => {
  return (
    <>
      <IndustriesHero />
      <IndustriesSectors />
      <Work />

      <Testimonials
        id="industries-testimonials"
        bannerText={
          <>
            Don’t see your sector? We probably still know it.{" "}
            <br className="max-xl:hidden" />
            Tell us what you do and we’ll show you similar work.
          </>
        }
        bannerCtaLabel="Tell us about it"
        bannerHref="/contact"
      />

      <Faqs id="industries-faqs" items={industriesFaqs} />

      <Footer />
    </>
  );
};

export default Industries;

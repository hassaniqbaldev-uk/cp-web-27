import Footer from "@/components/layout/Footer";
import Brands from "@/components/sections/Brands";
import TestimonialsGrid from "@/components/sections/TestimonialsGrid";
import TestimonialsHero from "@/components/sections/TestimonialsHero";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/testimonials");

const TestimonialsPage = () => {
  return (
    <>
      <TestimonialsHero />
      <Brands className="pb-[80px] max-sm:pb-[60px]" />
      <TestimonialsGrid />
      <Footer />
    </>
  );
};

export default TestimonialsPage;

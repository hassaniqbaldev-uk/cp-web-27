import About from "@/components/sections/About";
import Brands from "@/components/sections/Brands";
import CaseStudy from "@/components/sections/CaseStudy";
import Faqs from "@/components/sections/Faqs";
import Hero from "@/components/sections/Hero";
import HowWeWork from "@/components/sections/HowWeWork";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WhoWeHelp from "@/components/sections/WhoWeHelp";
import Work from "@/components/sections/Work";
import Footer from "@/components/layout/Footer";

// Placeholder: drafted from the hero copy until the final SEO copy arrives.
// absolute skips the root layout's "%s | Agency Name" title template.
export const metadata = {
  title: {
    absolute: "Web Design Agency for Growth-Focused Brands | Free Audit",
  },
  description:
    "Elevate your brand with CreativePixels. We craft high-converting websites powerful growth systems for ambitious businesses. Claim your free strategy call now.",
};

const Home = () => {
  return (
    <>
      <Hero />
      <Brands />
      <Services />
      <CaseStudy />
      <HowWeWork />
      <Process />
      <WhoWeHelp />
      <About />
      <Work />
      <Testimonials />
      <Faqs />
      <Footer />
    </>
  );
};

export default Home;

import { pageMetadata } from "@/lib/seo/metadata";
import CallHero from "@/components/sections/CallHero";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export const metadata = pageMetadata("/call");

const Call = () => {
  return (
    <>
      <CallHero />
      <Contact />
      {/* This page already has the enquiry form, so no footer form. */}
      <Footer cta={null} />
    </>
  );
};

export default Call;

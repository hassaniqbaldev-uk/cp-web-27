import { pageMetadata } from "@/lib/seo/metadata";
import ContactHero from "@/components/sections/ContactHero";
import Footer from "@/components/layout/Footer";

export const metadata = pageMetadata("/contact");

const Contact = () => {
  return (
    <>
      <ContactHero />
      {/* This page already has the enquiry form, so no footer form. */}
      <Footer cta={null} />
    </>
  );
};

export default Contact;

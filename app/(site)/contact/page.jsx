import { pageMetadata } from "@/lib/seo/metadata";
import ContactHero from "@/components/sections/ContactHero";
import Footer from "@/components/layout/Footer";

export const metadata = pageMetadata("/contact");

const Contact = () => {
  return (
    <>
      <ContactHero />
      <Footer />
    </>
  );
};

export default Contact;

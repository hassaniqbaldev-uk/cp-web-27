import Footer from "@/components/layout/Footer";
import LegalGroups from "@/components/sections/LegalGroups";
import LegalHero from "@/components/sections/LegalHero";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/legal");

const Legal = () => {
  return (
    <>
      <LegalHero />
      <LegalGroups />

      <Footer />
    </>
  );
};

export default Legal;

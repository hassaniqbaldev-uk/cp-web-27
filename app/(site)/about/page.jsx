import AboutBehaviours from "@/components/sections/AboutBehaviours";
import AboutHero from "@/components/sections/AboutHero";
import AboutJourney from "@/components/sections/AboutJourney";
import AboutReach from "@/components/sections/AboutReach";
import AboutStory from "@/components/sections/AboutStory";
import WorkReviews from "@/components/sections/WorkReviews";
// Team section hidden for now (and the hero's "Meet the team" link with it).
// import AboutTeam from "@/components/sections/AboutTeam";
import Brands from "@/components/sections/Brands";
import Footer from "@/components/layout/Footer";
import AboutFooterCta from "@/components/layout/AboutFooterCta";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/about");

const About = () => {
  return (
    <>
      <AboutHero />
      <Brands />
      <AboutStory />
      <AboutJourney />
      {/* <AboutTeam /> */}
      <AboutReach />
      <AboutBehaviours />
      <WorkReviews />
      <Footer cta={<AboutFooterCta />} />
    </>
  );
};

export default About;

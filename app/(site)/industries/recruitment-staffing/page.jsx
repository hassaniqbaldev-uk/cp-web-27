import { recruitmentFaqs, recruitmentProcessSteps } from "@/config/common";
import Footer from "@/components/layout/Footer";
import HomeFooterCta from "@/components/layout/HomeFooterCta";
import Faqs from "@/components/sections/Faqs";
import RecruitmentBuild from "@/components/sections/RecruitmentBuild";
import RecruitmentDivisions from "@/components/sections/RecruitmentDivisions";
import RecruitmentHero from "@/components/sections/RecruitmentHero";
import SeoProcess from "@/components/sections/SeoProcess";
import RecruitmentProblems from "@/components/sections/RecruitmentProblems";
import RecruitmentProof from "@/components/sections/RecruitmentProof";
import Testimonials from "@/components/sections/Testimonials";

const RecruitmentStaffing = () => {
  return (
    <>
      <RecruitmentHero />

      <RecruitmentProblems />

      <RecruitmentBuild />

      <RecruitmentProof />

      <SeoProcess
        id="recruitment-process"
        title={
          <>
            How a recruitment <br />
            <span className="text-orange">site project runs</span>
          </>
        }
        subtitle="Fixed price, agreed before we start. You get a timeline at kick-off and we stick to it."
        items={recruitmentProcessSteps}
      />

      <RecruitmentDivisions />

      <Testimonials
        id="recruitment-testimonials"
        bannerText={
          <>
            Losing candidates at the apply form?{" "}
            <br className="max-xl:hidden" />
            We&apos;ll show you where, for free.
          </>
        }
        bannerCtaLabel="Free audit"
        bannerHref="/website-review"
      />

      <Faqs id="recruitment-faqs" items={recruitmentFaqs} />

      <Footer
        cta={
          <HomeFooterCta
            title={
              <>
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  Planning a new
                </span>
                <br />
                recruitment website?
              </>
            }
          />
        }
      />
    </>
  );
};

export default RecruitmentStaffing;

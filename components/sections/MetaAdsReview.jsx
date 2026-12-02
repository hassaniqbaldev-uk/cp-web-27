import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const MetaAdsReview = () => {
  return (
    <>
      <Section id="meta-ads-review" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="relative flex min-h-[439px] items-center justify-between overflow-hidden rounded-[20px] bg-[linear-gradient(90deg,#0A0616_25%,#00338F_85%)] pr-[80px] pl-[70px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-xl:bg-[linear-gradient(180deg,#0A0616_25%,#00338F_85%)] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[45px] max-sm:gap-[30px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[30px]">
            <Starfield className="absolute top-[-60px] right-[30px] z-0 h-[240px] w-[560px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:right-[-20px] max-sm:w-[360px]" />

            <Starfield className="absolute right-[30px] bottom-[-60px] z-0 h-[240px] w-[560px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:right-[-20px] max-sm:w-[360px]" />

            <div className="relative z-10 flex flex-col items-start max-xl:items-center max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    Where are you losing the <br className="max-xl:hidden" />
                    lead?
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
                subtitle="Send us the ad, the landing page, and what happens after someone fills in the form. We’ll identify which part of the journey is costing you leads."
                subtitleClassName="mt-[20px] max-w-[515px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[35px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[24px] max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  Get a free ads review
                </Button>
              </div>
            </div>

            <Image
              src="/images/services/target-meta-ads-review.png"
              alt="Target, rising bars and an upward arrow"
              width={454}
              height={309}
              className="relative z-10 mb-[20px] h-auto w-[454px] shrink-0 max-xl:mb-0 max-xl:self-center max-sm:w-full max-sm:max-w-[320px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default MetaAdsReview;

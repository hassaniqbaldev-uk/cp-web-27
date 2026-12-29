import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const WebflowReview = () => {
  return (
    <>
      <Section id="webflow-review" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="relative flex min-h-[430px] items-center justify-between overflow-hidden rounded-[30px] bg-black pr-[69px] pl-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[40px] max-sm:gap-[30px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[24px]">
            <Starfield className="absolute top-1/2 right-[-110px] z-0 h-[480px] w-[260px] -translate-y-1/2 mask-[radial-gradient(ellipse_at_center,#000_35%,transparent_75%)] max-xl:top-auto max-xl:right-[-60px] max-xl:bottom-[-120px] max-xl:translate-y-0" />

            <div className="relative z-10 flex flex-col items-start max-xl:items-center max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    When Webflow is the right choice,{" "}
                    <br className="max-xl:hidden" />
                    and when it isn’t
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
                subtitle={
                  <>
                    Send us your current website and tell us{" "}
                    <br className="max-xl:hidden" />
                    who manages it. We’ll let you know if{" "}
                    <br className="max-xl:hidden" />
                    Webflow is the right fit.
                  </>
                }
                subtitleClassName="mt-[20px] text-[22px] leading-[33px] tracking-[-0.02em] whitespace-nowrap text-white max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance max-xl:whitespace-normal max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href="/website-review"
                  className="mt-[40px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[24px] max-sm:px-[20px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  Get a free website review
                </Button>
              </div>
            </div>

            <Image
              src="/images/services/browser-webflow-review.png"
              alt="Webflow site in a browser with a website check beside it"
              width={607}
              height={327}
              className="relative z-10 h-auto w-[607px] max-w-full shrink-0 max-xl:self-center max-sm:w-full"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WebflowReview;

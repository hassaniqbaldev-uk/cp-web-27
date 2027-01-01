import { reviewPoints } from "@/config/common";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";
import WebsiteReviewForm from "../ui/WebsiteReviewForm";

const WebsiteReviewHero = () => {
  return (
    <>
      <Section
        id="website-review-hero"
        className="relative overflow-hidden bg-black pt-[160px] pb-[100px] max-xl:pt-[150px] max-sm:pt-[130px] max-sm:pb-[70px]"
      >
        <Starfield className="absolute top-0 right-[-50px] z-0 h-full w-[260px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:hidden" />

        <Container className="relative z-10 flex items-start justify-between gap-[45px] max-xl:flex-col max-xl:items-stretch max-xl:gap-[50px] max-xl:px-[40px] max-sm:gap-[40px] max-sm:px-[20px]">
          <div className="w-[523px] max-xl:w-full">
            <SectionHeading
              as="h1"
              className="max-xl:text-center"
              label="Website review"
              title={
                <>
                  Want more enquiries?{" "}
                  <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                    Find out why.
                  </span>
                </>
              }
              subtitle="Send us your URL. We will review the page experience, conversion friction and search foundations, then give you a short list of the things we would prioritise first."
              labelClassName="text-[22px] font-medium tracking-[-0.02em] text-white uppercase max-sm:text-[16px]"
              titleClassName="text-[85px] mt-[10px] leading-[80px] font-extrabold tracking-[-0.07em] text-white max-sm:text-[40px] max-sm:leading-[42px]"
              subtitleClassName="text-[18px] text-grey mt-[20px] leading-[28px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[620px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            <div className="relative mt-[65px] max-xl:mx-auto max-xl:max-w-[640px] max-sm:mt-[40px]">
              <ul className="grid grid-cols-2 gap-[30px] max-sm:gap-[24px]">
                {reviewPoints.map(
                  ({ id, title, subtitle, swatchClassName }) => (
                    <li key={id}>
                      <p className="flex items-center gap-[10px]">
                        <span
                          className={`size-[8px] shrink-0 ${swatchClassName}`}
                        />

                        <span className="text-[22px] font-bold tracking-[-0.02em] text-white max-sm:text-[17px] max-sm:leading-[22px]">
                          {title}
                        </span>
                      </p>

                      <p className="text-grey mt-[10px] text-[14px] leading-[20px] tracking-[-0.02em]">
                        {subtitle}
                      </p>
                    </li>
                  ),
                )}
              </ul>

              <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/20" />

              <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20" />
            </div>
          </div>

          <div className="w-[600px] shrink-0 rounded-[20px] bg-white p-[45px] max-xl:w-full max-sm:px-[20px]">
            <WebsiteReviewForm />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WebsiteReviewHero;

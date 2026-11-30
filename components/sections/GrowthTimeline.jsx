import { growthTimeline } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const GrowthTimeline = () => {
  return (
    <>
      <Section
        id="growth-timeline"
        className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-web-design-case-studies.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                What <span className="text-blue">12 months</span> on a <br />
                plan looks like
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[32px] max-sm:leading-[34px] max-sm:text-balance"
          />

          <div className="mt-[60px] flex items-stretch justify-between max-sm:mt-[30px] max-sm:flex-col max-sm:gap-[30px]">
            {/* The line and the steps share one grid cell. On phones each row is
                reversed, so the line and dots run down the left. */}
            <div className="grid">
              <span className="bg-blue col-start-1 row-start-1 ml-[598px] w-[4px] rounded-full shadow-[4px_4px_12px_0px_#3078FF40] max-sm:ml-[15px]" />

              <ol className="relative col-start-1 row-start-1 flex flex-col gap-[20px] max-sm:gap-[14px]">
                {growthTimeline.map(({ id, label, text }) => (
                  <li
                    key={id}
                    className="flex items-center max-sm:flex-row-reverse"
                  >
                    <div className="flex h-[148px] w-[487px] flex-col items-center justify-center gap-[18px] rounded-[20px] bg-white px-[30px] text-center max-sm:h-auto max-sm:w-auto max-sm:min-w-0 max-sm:flex-1 max-sm:items-start max-sm:gap-[10px] max-sm:rounded-[16px] max-sm:p-[18px] max-sm:text-left">
                      <span className="border-blue text-blue flex h-[35px] w-[184px] items-center justify-center rounded-full border text-[18px] tracking-[-0.02em] max-sm:h-[30px] max-sm:w-auto max-sm:px-[14px] max-sm:text-[15px]">
                        {label}
                      </span>

                      <p className="text-[18px] leading-[24px] tracking-[-0.02em] text-black max-sm:text-[15px] max-sm:leading-[21px]">
                        {text}
                      </p>
                    </div>

                    <span className="h-[46px] w-[41px] bg-white [clip-path:polygon(0_0,100%_50%,0_100%)] max-sm:h-[26px] max-sm:w-[14px] max-sm:shrink-0 max-sm:-scale-x-100" />

                    <span className="ml-[49px] flex size-[46px] shrink-0 items-center justify-center rounded-full bg-white max-sm:mr-[12px] max-sm:ml-0 max-sm:size-[34px]">
                      <span className="bg-blue size-[26px] rounded-full max-sm:size-[18px]" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <Image
              src="/images/services/ayoa-growth-timeline.png"
              alt="Ayoa website design"
              width={512}
              height={820}
              className="h-[820px] w-[512px] shrink-0 rounded-[30px] object-cover max-sm:h-[420px] max-sm:w-full max-sm:rounded-[20px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default GrowthTimeline;

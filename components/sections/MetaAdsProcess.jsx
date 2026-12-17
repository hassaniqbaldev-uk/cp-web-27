import { metaAdsProcess } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Phones stack the number above its card, with the arrow pointing down.
const steps = metaAdsProcess.map(({ id, title, description }, index) => {
  // All steps start black; the hovered step's number turns blue.
  const colour =
    "bg-black transition-colors duration-500 ease-out group-hover/step:bg-blue";

  return (
    <div
      key={id}
      className="group/step flex items-center max-sm:h-full max-sm:flex-col"
    >
      <span
        className={`flex size-[138px] shrink-0 items-center justify-center rounded-full text-[65px] leading-[65px] font-bold tracking-[-0.06em] text-white max-sm:size-[80px] max-sm:text-[36px] max-sm:leading-[36px] ${colour}`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <span
        className={`ml-[-2px] h-[22px] w-[18px] shrink-0 [clip-path:polygon(0_0,100%_50%,0_100%)] max-sm:mt-[-2px] max-sm:ml-0 max-sm:h-[14px] max-sm:w-[18px] max-sm:[clip-path:polygon(0_0,100%_0,50%_100%)] ${colour}`}
      />

      <div className="ml-[28px] flex min-h-[203px] flex-1 flex-col justify-center rounded-[20px] bg-white py-[25px] pr-[25px] pl-[38px] max-sm:mt-[16px] max-sm:ml-0 max-sm:min-h-0 max-sm:w-full max-sm:justify-start max-sm:p-[24px] max-sm:text-center">
        <h3 className="text-[25px] leading-[30px] font-bold tracking-[-0.06em] text-black max-sm:text-[22px] max-sm:leading-[26px]">
          {title}
        </h3>

        <p className="text-text-body mt-[10px] text-[16px] leading-[24px] tracking-[-0.02em]">
          {description}
        </p>
      </div>
    </div>
  );
});

const MetaAdsProcess = () => {
  return (
    <>
      <Section
        id="meta-ads-process"
        className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-web-design-case-studies.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                Offer, creative, <br />
                <span className="text-black/50">landing page, follow-up.</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[30px] max-sm:leading-[32px]"
          />

          <ol className="mt-[60px] grid grid-cols-2 gap-[34px] max-xl:mt-[50px] max-xl:gap-[20px] max-lg:grid-cols-1 max-sm:hidden">
            {steps.map((step) => (
              <li key={step.key}>{step}</li>
            ))}
          </ol>

          {/* Phones: one step at a time. */}
          <PhoneSlider className="mt-[30px] hidden max-sm:block">
            {steps}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default MetaAdsProcess;

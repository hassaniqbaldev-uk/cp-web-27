import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WebflowChoice = () => {
  return (
    <>
      <Section id="webflow-choice" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex min-h-[443px] items-center justify-between overflow-hidden rounded-[20px] bg-[linear-gradient(90deg,var(--color-blue)_30%,#94B9FF_75%)] pl-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-xl:bg-[linear-gradient(180deg,var(--color-blue)_50%,#94B9FF_90%)] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[30px] max-sm:gap-[30px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[20px]">
            <SectionHeading
              className="max-xl:text-center"
              title={
                <>
                  Webflow is the right tool <br className="max-xl:hidden" />
                  when the marketing team <br className="max-xl:hidden" />
                  wants to own the site.
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
              subtitle="It gives designers and marketers a visual editor that does not break the design, with hosting, SSL and performance handled. It is less suited to complex product logic, large stores or heavy custom functionality, where WordPress or a custom build fits better. We will say which before you commit."
              subtitleClassName="mt-[20px] max-w-[492px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            {/* Runs off the right edge of the panel, fading as it goes. Tablets and
                phones sit it under the text. */}
            <Image
              src="/images/services/laptop-webflow-choice.png"
              alt="Cortax website on a laptop"
              width={585}
              height={444}
              className="h-auto w-[585px] shrink-0 mask-[linear-gradient(to_right,#000_70%,transparent_100%)] max-xl:-mr-[40px] max-xl:self-end max-sm:mr-[-16px] max-sm:w-[calc(100%+16px)] max-sm:max-w-none max-sm:self-auto"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WebflowChoice;

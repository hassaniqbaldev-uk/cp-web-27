import { legalHero } from "@/config/legal";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const { titleHighlight, title, subtitle } = legalHero;

// Legal hub hero: same backdrop and type as the Services listing hero,
// centred.
const LegalHero = () => {
  return (
    <>
      <Section
        id="legal-hero"
        className="relative overflow-hidden bg-black pt-[212px] pb-[136px] max-xl:pt-[150px] max-xl:pb-[100px] max-sm:pt-[130px] max-sm:pb-[70px]"
      >
        <Image
          src="/images/common/gradient-bg-hero.png"
          alt=""
          fill
          priority
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            as="h1"
            className="mx-auto max-w-[800px] text-center"
            title={
              <>
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  {titleHighlight}
                </span>
                <br />
                {title}
              </>
            }
            titleClassName="text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-white max-sm:text-[40px] max-sm:leading-[42px]"
            subtitle={subtitle}
            subtitleClassName="mx-auto mt-[29px] max-w-[640px] text-[18px] leading-[28px] tracking-[-0.02em] text-balance text-white max-sm:mt-[20px] max-sm:text-[16px] max-sm:leading-[24px]"
          />
        </Container>
      </Section>
    </>
  );
};

export default LegalHero;

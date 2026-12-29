import { googleAdsFit } from "@/config/common";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Tablets and phones top-pad each card so the number circle isn't clipped by
// the slider.
const cards = googleAdsFit.map(({ id, title, description, cta }, index) => (
  <div key={id} className="max-xl:pt-[20px]">
    <div className="bg-grey/60 flex aspect-square flex-col items-center rounded-full pb-[52px] text-center max-xl:mx-auto max-xl:max-w-[380px] max-lg:pb-[40px] max-sm:max-w-[335px]">
      <span className="border-grey/60 mt-[-20px] flex size-[99px] shrink-0 items-center justify-center rounded-full border-2 bg-white text-[45px] leading-[45px] font-bold tracking-[-0.06em] text-black max-lg:size-[80px] max-lg:text-[36px] max-lg:leading-[36px]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="mt-[19px] text-[25px] leading-[30px] font-bold tracking-[-0.06em] text-black max-lg:mt-[14px] max-lg:text-[22px] max-lg:leading-[26px]">
        {title}
      </h3>

      <p className="text-text-body mt-[12px] max-w-[264px] text-[16px] leading-[21px] tracking-[-0.02em] max-lg:mt-[8px] max-lg:max-w-[250px] max-lg:text-[15px] max-lg:leading-[20px]">
        {description}
      </p>

      <div className="mt-auto flex">
        <Button
          href={cta.href}
          className="rounded-full bg-black px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-lg:px-[24px] max-lg:py-[12px] max-lg:text-[15px]"
        >
          {cta.label}
        </Button>
      </div>
    </div>
  </div>
));

const GoogleAdsFit = () => {
  return (
    <>
      <Section id="google-ads-fit" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title="Google Ads works when people already search for you."
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
          />

          {/* The number circles poke out above the cards. */}
          <ul className="mt-[92px] grid grid-cols-3 gap-[30px] max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key}>{card}</li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default GoogleAdsFit;

import { aiNeeds } from "@/config/common";
import ColorIcon from "../ui/ColorIcon";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const AiNeeds = () => {
  // All cards start grey and level; the hovered one turns blue and lifts
  // 60px (desktop only, so the tablet/phone slider never clips it).
  const cards = aiNeeds.map(({ id, icon, title, description, cta }) => (
    <div
      key={id}
      className="group/card bg-grey/60 hover:bg-blue active:bg-blue mt-[60px] flex min-h-[376px] w-[380px] flex-col items-start rounded-[20px] p-[30px] text-black transition-[background-color,color,translate] duration-500 ease-out hover:text-white active:text-white max-xl:mt-0 max-xl:h-full max-xl:min-h-0 max-xl:w-full max-sm:p-[22px] xl:hover:-translate-y-[60px]"
    >
      <span className="flex size-[76px] shrink-0 items-center justify-center rounded-full bg-white max-sm:size-[60px]">
        <ColorIcon
          soft
          src={icon}
          className="size-[44px] text-black max-sm:size-[34px]"
        />
      </span>

      <h3 className="mt-[35px] text-[25px] leading-[30px] font-bold tracking-[-0.06em] max-sm:mt-[20px] max-sm:text-[22px] max-sm:leading-[26px]">
        {title}
      </h3>

      <p className="text-text-body mt-[15px] mb-[25px] text-[18px] leading-[24px] tracking-[-0.02em] transition-colors duration-500 ease-out group-hover/card:text-white max-sm:mt-[10px] max-sm:mb-[20px] max-sm:text-[16px] max-sm:leading-[22px]">
        {description}
      </p>

      <div className="mt-auto flex w-full">
        <Button
          href={cta.href}
          className="w-full rounded-full bg-black px-[10px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white uppercase group-hover/card:bg-white group-hover/card:text-black max-sm:py-[12px] max-sm:text-[15px]"
        >
          {cta.label}
        </Button>
      </div>
    </div>
  ));

  return (
    <>
      <Section id="ai-needs" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                One workflow, an AI agent <br className="max-xl:hidden" />
                <span className="text-black/50">or your systems joined up</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[34px] max-sm:leading-[36px]"
          />

          <ul className="mt-[55px] flex items-start justify-between max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key}>{card}</li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {cards}
          </PhoneSlider>

          <div className="mt-[45px] flex justify-center max-sm:mt-[30px]">
            <Button
              href="/services/custom-app-development"
              className="rounded-full border border-black px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px]"
            >
              See custom software
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default AiNeeds;

import { croNeeds } from "@/config/common";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ColorIcon from "../ui/ColorIcon";

const cards = croNeeds.map(({ id, icon, title, description, className }) => (
  <div
    key={id}
    className={`group bg-grey/60 hover:bg-dark-pink active:bg-dark-pink flex min-h-[347px] w-[380px] flex-col items-start rounded-[20px] p-[45px] text-black transition-colors duration-300 ease-out hover:text-white active:text-white ${className} max-xl:mt-0! max-xl:h-full max-xl:min-h-0 max-xl:w-full max-sm:p-[26px]`}
  >
    <ColorIcon
      soft
      src={icon}
      className="size-[50px] text-black transition-colors duration-300 ease-out group-hover:text-white group-active:text-white max-sm:size-[40px]"
    />

    <h3 className="mt-[50px] text-[35px] leading-[35px] font-bold tracking-[-0.07em] whitespace-pre-line max-sm:mt-[30px] max-sm:text-[28px] max-sm:leading-[30px]">
      {title}
    </h3>

    <p className="text-text-body mt-[20px] text-[18px] leading-[23px] tracking-[-0.02em] transition-colors duration-300 ease-out group-hover:text-white group-active:text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[22px]">
      {description}
    </p>
  </div>
));

const CroNeeds = () => {
  return (
    <>
      <Section id="cro-needs" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                Start with a review, <br className="max-xl:hidden" />a checkout
                fix <span className="text-black/50">or monthly CRO</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[32px] max-sm:leading-[34px]"
            subtitle={
              <>
                Everyone has an opinion on why a page doesn’t convert. We’d
                rather watch the recordings, read the{" "}
                <br className="max-xl:hidden" />
                form drop-off and use the page on a phone first.
              </>
            }
            subtitleClassName="text-text-body mt-[25px] text-[22px] leading-[33px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[760px] max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          <ul className="mt-[60px] flex items-start justify-between max-xl:hidden">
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

export default CroNeeds;

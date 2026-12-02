import { paidMediaChannels } from "@/config/common";
import { FaMeta } from "react-icons/fa6";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import GoogleAdsLogo from "../ui/GoogleAdsLogo";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const MetaLogo = () => (
  <FaMeta size={80} role="img" aria-label="Meta" className="text-[#0081FB]" />
);

const logos = { google: GoogleAdsLogo, meta: MetaLogo };

const cards = paidMediaChannels.map(
  ({ id, logos: names, title, description, cta }) => (
    <div
      key={id}
      className="bg-grey/50 flex min-h-[547px] flex-col items-center rounded-[20px] px-[40px] py-[50px] text-center max-xl:h-full max-xl:min-h-[500px] max-lg:px-[24px] max-sm:min-h-0 max-sm:px-[22px] max-sm:py-[36px]"
    >
      <div className="flex gap-[12px] max-sm:gap-[10px]">
        {names.map((name) => {
          const Logo = logos[name];

          return (
            <span
              key={name}
              className="flex size-[134px] items-center justify-center rounded-[20px] bg-white max-lg:size-[100px] max-lg:[&>*]:size-[60px]"
            >
              <Logo />
            </span>
          );
        })}
      </div>

      <h3 className="mt-[38px] text-[45px] leading-[50px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-sm:mt-[26px] max-sm:text-[32px] max-sm:leading-[36px]">
        {title}
      </h3>

      <p className="text-text-body mt-[20px] max-w-[281px] text-[18px] leading-[28px] tracking-[-0.02em] max-sm:mt-[12px] max-sm:text-[16px] max-sm:leading-[24px]">
        {description}
      </p>

      <div className="mt-auto flex pt-[30px] max-sm:pt-[24px]">
        <Button
          href={cta.href}
          className="rounded-full bg-black px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white uppercase max-sm:px-[22px] max-sm:py-[12px] max-sm:text-[15px]"
        >
          {cta.label}
        </Button>
      </div>
    </div>
  ),
);

const PaidMediaChannels = () => {
  return (
    <>
      <Section id="paid-media-channels" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                <span className="text-dark-pink">Google,</span>{" "}
                <span className="text-blue">Meta</span> or Both?
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[32px] max-sm:leading-[34px]"
          />

          <ul className="mt-[65px] grid grid-cols-3 gap-[30px] max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key} className="flex flex-col">
                {card}
              </li>
            ))}
          </ul>

          {/* Tablets: two channels at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default PaidMediaChannels;

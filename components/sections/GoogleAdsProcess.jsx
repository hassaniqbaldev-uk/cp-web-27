import { googleAdsProcess } from "@/config/common";
import Image from "next/image";
import ColorIcon from "../ui/ColorIcon";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const cards = googleAdsProcess.map(({ id, icon, title, description }) => (
  <div
    key={id}
    className="flex min-h-[349px] flex-col items-start rounded-[20px] bg-white p-[30px] max-xl:h-full max-xl:min-h-[300px] max-sm:min-h-0 max-sm:p-[24px]"
  >
    <ColorIcon
      src={icon}
      className="text-blue size-[60px] max-sm:size-[48px]"
    />

    <h3 className="mt-[40px] text-[25px] leading-[33px] font-bold tracking-[-0.06em] whitespace-pre-line text-black max-sm:mt-[24px] max-sm:text-[24px] max-sm:leading-[30px]">
      {title}
    </h3>

    <p className="text-text-body mt-[14px] text-[16px] leading-[24px] tracking-[-0.02em] max-sm:mt-[10px]">
      {description}
    </p>
  </div>
));

const GoogleAdsProcess = () => {
  return (
    <>
      <Section
        id="google-ads-process"
        className="bg-orange/10 relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-ai-automate.png"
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
                Keywords, ads, landing page, <br className="max-xl:hidden" />
                <span className="text-black/50">conversion tracking.</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]"
          />

          <ul className="mt-[70px] grid grid-cols-4 gap-[13px] max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key} className="flex flex-col">
                {card}
              </li>
            ))}
          </ul>

          {/* Tablets: two steps at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default GoogleAdsProcess;

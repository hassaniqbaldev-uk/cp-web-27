import { wordpressFit } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ColorIcon from "../ui/ColorIcon";

const cards = wordpressFit.map(
  ({ id, icon, title, points, note, cta, featured }) => (
    <div
      key={id}
      className={`flex h-full min-h-[555px] flex-col items-start rounded-[20px] p-[45px] shadow-[0px_4px_74px_0px_#00000014] max-xl:min-h-0 max-xl:shadow-none max-sm:p-[24px] ${
        featured ? "bg-orange text-white" : "bg-white text-black"
      }`}
    >
      <ColorIcon
        soft
        src={icon}
        className="ml-[-4px] size-[56px] max-sm:size-[44px]"
      />

      <h3 className="mt-[45px] text-[35px] leading-[42px] font-bold tracking-[-0.06em] max-sm:mt-[24px] max-sm:text-[26px] max-sm:leading-[30px]">
        {title}
      </h3>

      <ul
        className={`mt-[12px] list-disc pl-[33px] text-[22px] leading-[41px] tracking-[-0.02em] max-sm:pl-[20px] max-sm:text-[16px] max-sm:leading-[26px] ${
          featured ? "" : "text-text-body"
        }`}
      >
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      {note && (
        <p className="text-text-body mt-[15px] text-[16px] leading-[24px] tracking-[-0.02em] max-sm:text-[15px] max-sm:leading-[22px]">
          {note}
        </p>
      )}

      <div className="mt-auto flex w-full pt-[40px] max-sm:pt-[28px]">
        <Button
          href={cta.href}
          className={`w-full rounded-full px-[20px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] uppercase max-sm:py-[12px] max-sm:text-[15px] ${
            featured ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          {cta.label}
        </Button>
      </div>
    </div>
  ),
);

const WordpressFit = () => {
  return (
    <>
      <Section
        id="wordpress-fit"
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
                Wordpress is a good fit, <br />
                <span className="text-black/50">and when it’s not</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[30px] max-sm:leading-[32px]"
          />

          <ul className="mt-[70px] grid grid-cols-2 gap-[30px] max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key}>{card}</li>
            ))}
          </ul>

          {/* Tablets and phones: one card at a time. */}
          <PhoneSlider
            tabletPerView={1}
            className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]"
          >
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default WordpressFit;

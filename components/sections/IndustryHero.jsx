import Image from "next/image";
import { SHOW_CLUTCH } from "@/config/common";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { BOOK_CALL_HREF } from "@/lib/cal";

// Desktop spreads these across one row; tablets and phones scroll them in a drag marquee.
const renderFeatures = (items) =>
  items.map(({ id, icon, title, description }) => (
    <div key={id} className="flex items-center gap-[20px] max-sm:gap-[14px]">
      <span className="flex size-[102px] shrink-0 items-center justify-center rounded-full bg-white/25 max-sm:size-[70px]">
        <Image
          src={icon}
          width={44}
          height={44}
          alt=""
          draggable={false}
          className="size-[44px] shrink-0 max-sm:size-[30px]"
        />
      </span>

      <div>
        <p className="text-[35px] leading-[46px] font-bold tracking-[-0.07em] whitespace-nowrap text-white max-sm:text-[24px] max-sm:leading-[30px]">
          {title}
        </p>

        <p className="mt-[10px] text-[18px] leading-[23px] tracking-[-0.02em] whitespace-nowrap text-white max-sm:mt-[4px] max-sm:text-[15px] max-sm:leading-[20px]">
          {description}
        </p>
      </div>
    </div>
  ));

const IndustryHero = ({ hero, features: featureItems }) => {
  const features = renderFeatures(featureItems);
  const { gradient, rest, subtitle, image, card } = hero;

  return (
    <>
      <Section
        id="industry-hero"
        className="relative overflow-hidden bg-black pt-[182px] pb-[60px] max-xl:pt-[150px] max-sm:pt-[130px] max-sm:pb-[40px]"
      >
        <Image
          src="/images/common/gradient-bg-hero.png"
          alt=""
          fill
          priority
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex items-start justify-between gap-[40px] max-xl:flex-col max-xl:items-stretch max-xl:gap-[60px] max-sm:gap-[40px]">
            <div className="flex w-[600px] flex-col items-start max-xl:w-full max-xl:items-center max-xl:text-center">
              <SectionHeading
                as="h1"
                title={
                  <>
                    <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                      {gradient}
                    </span>{" "}
                    {rest}
                  </>
                }
                titleClassName="max-w-[560px] text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-white [&_.bg-clip-text]:-mb-[0.15em] [&_.bg-clip-text]:pb-[0.15em] max-sm:text-[40px] max-sm:leading-[42px]"
                subtitle={subtitle}
                subtitleClassName="mt-[25px] max-w-[457px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:mt-[20px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <Button
                href={BOOK_CALL_HREF}
                className="mt-[45px] rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[30px] max-sm:px-[22px] max-sm:py-[12px] max-sm:text-[15px]"
              >
                Book a 15-min call
              </Button>

              {SHOW_CLUTCH && (
                <p className="mt-[20px] text-[16px] leading-[21px] font-medium whitespace-pre text-white max-sm:text-[14px]">
                  <span className="text-[#f0ad19]">★★★★★</span>
                  {"  "}4.9/5 from 120+ clients on Clutch
                </p>
              )}
            </div>

            {/* Same floating glass cards as the Meta ads hero. Phones scale the
              whole group down and shrink the cards from their outer corners. */}
            <div className="relative h-[467px] w-[617px] shrink-0 max-xl:mx-auto max-sm:aspect-[617/467] max-sm:h-auto max-sm:w-full">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                priority
                className="pointer-events-none absolute top-0 left-[78px] h-full w-[438px] max-w-none object-contain max-sm:left-[12.6%] max-sm:w-[71%]"
              />

              <div className="gradient-border absolute top-[17px] left-[415px] z-10 flex w-[202px] flex-col items-center rounded-[15px] bg-white/15 px-[10px] py-[26px] text-center backdrop-blur-[20px] [--gradient-border-image:linear-gradient(148.35deg,rgba(255,255,255,0)_11.97%,rgba(255,255,255,0.5)_39.82%,rgba(255,255,255,0)_59.85%)] [--gradient-border-width:1.24px] max-sm:top-[2%] max-sm:right-[-8px] max-sm:left-auto max-sm:origin-top-right max-sm:scale-[0.62]">
                <span className="text-[20px] leading-[26px] font-bold tracking-[-0.07em] whitespace-nowrap text-white">
                  Working with <br />
                  businesses in the <br />
                  <span className="text-[#00c8ff]">
                    UK, US and <br />
                    Australia
                  </span>
                </span>
              </div>

              <div className="gradient-border absolute top-[281px] left-0 z-10 flex w-[202px] flex-col items-center rounded-[15px] bg-white/15 px-[10px] py-[26px] text-center backdrop-blur-[20px] [--gradient-border-image:linear-gradient(148.35deg,rgba(255,255,255,0)_11.97%,rgba(255,255,255,0.5)_39.82%,rgba(255,255,255,0)_59.85%)] [--gradient-border-width:1.24px] max-sm:top-[58%] max-sm:left-[-8px] max-sm:origin-top-left max-sm:scale-[0.62]">
                <span className="text-[20px] leading-[26px] font-bold tracking-[-0.07em] text-balance text-white">
                  {card.before}
                  <span className="text-orange">{card.highlight}</span>
                  {card.after}
                </span>

                <span className="mt-[11px] text-[12px] leading-[16px] tracking-[-0.02em] text-white">
                  {card.note}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-[110px] max-xl:mt-[70px] max-sm:mt-[50px]">
            <ul className="flex items-center justify-between max-xl:hidden">
              {features.map((feature) => (
                <li key={feature.key}>{feature}</li>
              ))}
            </ul>

            <DragMarquee
              pauseOnHover
              className="hidden max-xl:-mx-[40px] max-xl:block max-sm:-mx-[20px]"
              trackClassName="flex w-max items-center"
              slideClassName="shrink-0 pr-[60px] max-sm:pr-[40px]"
            >
              {features}
            </DragMarquee>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default IndustryHero;

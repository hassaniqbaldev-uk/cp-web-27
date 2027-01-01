import { woocommerceIncluded, smokeyCarterHero } from "@/config/common";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import CircularTextButton from "../ui/CircularTextButton";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const cards = woocommerceIncluded.map(
  ({ id, icon, iconClassName, title, description }) => (
    <div
      key={id}
      className="flex h-full min-h-[184px] items-start gap-[18px] rounded-[20px] bg-white px-[30px] py-[38px] max-xl:min-h-0 max-xl:flex-col max-xl:gap-[24px] max-xl:p-[35px] max-sm:gap-[18px] max-sm:p-[24px]"
    >
      <span
        className={`flex size-[62px] shrink-0 items-center justify-center rounded-full text-white max-sm:size-[54px] ${iconClassName}`}
      >
        <Image
          src={icon}
          alt=""
          width={60}
          height={60}
          draggable={false}
          className="size-[36px] shrink-0 object-contain max-sm:size-[32px]"
        />
      </span>

      <div>
        <h3 className="text-[35px] leading-[42px] font-bold tracking-[-0.06em] text-black max-sm:text-[24px] max-sm:leading-[28px]">
          {title}
        </h3>

        <p className="text-text-body mt-[12px] max-w-[430px] text-[18px] leading-[24px] tracking-[-0.02em] max-sm:mt-[8px] max-sm:text-[16px] max-sm:leading-[22px]">
          {description}
        </p>
      </div>
    </div>
  ),
);

const WoocommerceIncluded = () => {
  return (
    <>
      <Section
        id="woocommerce-included"
        className="relative overflow-hidden bg-black bg-[radial-gradient(60%_45%_at_60%_72%,#4A4A4A_0%,rgba(74,74,74,0)_100%)] pt-[120px] max-sm:pt-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                What’s included in a <br />
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  WooCommerce build
                </span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-sm:text-[30px] max-sm:leading-[32px]"
          />

          <ul className="mt-[75px] grid grid-cols-2 gap-x-[30px] gap-y-[45px] max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key}>{card}</li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. White dots on the dark background. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px] [&_.swiper-pagination-bullet]:bg-white!">
            {cards}
          </PhoneSlider>
        </Container>

        <div className="relative mt-[90px] flex justify-center max-xl:mt-[60px] max-sm:mt-[40px]">
          <Image
            src="/images/home/smokey-carter-who-we-help-img.png"
            alt="Smokey Carter website on a laptop"
            width={1920}
            height={722}
            className="h-auto w-[1920px] max-w-none shrink-0 max-xl:hidden"
          />

          <Image
            src="/images/home/smokey-carter-who-we-help-img-mobile.png"
            alt="Smokey Carter website on a laptop"
            width={780}
            height={553}
            className="hidden h-auto w-full max-xl:block"
          />

          <div className="absolute top-[85px] left-1/2 ml-[395px] max-xl:top-[0px] max-xl:right-[40px] max-xl:left-auto max-xl:ml-0 max-lg:right-[24px] max-sm:top-[-24px] max-sm:right-[20px]">
            <CircularTextButton
              href={smokeyCarterHero.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit The Smokey Carter live site"
              image="/images/services/circular-text-live-site-ui-ux-process.png"
              imageWidth={130}
              imageHeight={130}
              className="size-[130px] max-lg:size-[110px] max-sm:size-[70px]"
              ringClassName="h-auto w-full"
            >
              <ArrowUpRight
                size={30}
                strokeWidth={2.5}
                className="text-white max-sm:size-[20px]"
              />
            </CircularTextButton>
          </div>
        </div>
      </Section>
    </>
  );
};

export default WoocommerceIncluded;

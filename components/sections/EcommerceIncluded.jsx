import { ecommerceIncluded } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const cards = ecommerceIncluded.map(({ id, icon, title, description }) => (
  <div
    key={id}
    className="flex min-h-[366px] w-full flex-col items-start rounded-[20px] bg-white p-[36px] max-xl:h-full max-xl:min-h-0 max-sm:p-[24px]"
  >
    <span className="bg-dark-pink flex size-[99px] shrink-0 items-center justify-center rounded-full text-white max-sm:size-[64px]">
      <Image
        src={icon}
        alt=""
        width={60}
        height={60}
        draggable={false}
        className="size-[58px] shrink-0 object-contain max-sm:size-[38px]"
      />
    </span>

    <h3 className="mt-[45px] text-[25px] leading-[30px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-lg:whitespace-normal max-sm:mt-[24px] max-sm:text-[22px] max-sm:leading-[26px]">
      {title}
    </h3>

    <p className="text-text-body mt-[18px] text-[20px] leading-[33px] tracking-[-0.02em] max-sm:mt-[10px] max-sm:text-[16px] max-sm:leading-[24px]">
      {description}
    </p>
  </div>
));

const EcommerceIncluded = () => {
  return (
    <>
      {/* The laptop pokes out above, so only the sparkles are clipped. On tablets
          and phones it sits under the heading instead. */}
      <Section
        id="ecommerce-included"
        className="relative bg-[#0D0B10] bg-[radial-gradient(90%_70%_at_50%_100%,#77757A_0%,rgba(119,117,122,0)_100%)] pt-[130px] pb-[200px] max-xl:py-[120px] max-sm:py-[80px]"
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Starfield className="absolute bottom-[-50px] left-1/2 h-[242px] w-[1170px] -translate-x-1/2 mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:w-[500px]" />
        </div>

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex items-start justify-between max-xl:flex-col max-xl:items-center max-xl:gap-[50px] max-sm:items-stretch max-sm:gap-[30px]">
            <SectionHeading
              className="max-xl:text-center"
              title={
                <>
                  What’s included in <br />
                  <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                    every store build
                  </span>
                </>
              }
              titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-sm:text-[32px] max-sm:leading-[34px]"
            />

            <Image
              src="/images/services/laptop-ecommerce-included.png"
              alt="Ivy & Duke online store on a laptop"
              width={569}
              height={342}
              className="mt-[-195px] h-auto w-[569px] shrink-0 max-xl:mt-0 max-sm:w-full"
            />
          </div>

          <ul className="mt-[63px] grid grid-cols-3 gap-[30px] max-xl:hidden">
            {cards.map((card) => (
              <li key={card.key} className="flex">
                {card}
              </li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. White dots on the dark background. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px] [&_.swiper-pagination-bullet]:bg-white!">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default EcommerceIncluded;

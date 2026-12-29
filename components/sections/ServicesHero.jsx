import Image from "next/image";
import { SHOW_CLUTCH } from "@/config/common";
import Button from "../ui/Button";
import ParticleLogo from "../ui/ParticleLogo";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { BOOK_CALL_HREF } from "@/lib/cal";

const ServicesHero = () => {
  return (
    <>
      <Section
        id="services-hero"
        className="relative overflow-hidden bg-black pt-[212px] pb-[136px] max-xl:pt-[150px] max-xl:pb-[100px] max-sm:pt-[130px] max-sm:pb-[70px]"
      >
        <Image
          src="/images/common/gradient-bg-hero.png"
          alt=""
          fill
          priority
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 flex items-center justify-between gap-[40px] max-xl:flex-col max-xl:px-[40px] max-sm:px-[20px]">
          {/* Placeholder: drafted heading and intro, to be replaced. */}
          <div className="flex w-[460px] shrink-0 flex-col items-start max-xl:w-full max-xl:items-center max-xl:text-center">
            <SectionHeading
              as="h1"
              title={
                <>
                  <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                    Every service.
                  </span>
                  <br />
                  One team.
                </>
              }
              titleClassName="text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-white max-sm:text-[40px] max-sm:leading-[42px]"
              subtitle="Websites, online stores, SEO, ads, branding and AI, planned and built by one senior team. Pick a service to see what's included and the work behind it."
              subtitleClassName="mt-[29px] max-w-[434px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:mt-[20px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            <div className="flex">
              <Button
                href={BOOK_CALL_HREF}
                className="mt-[40px] rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[30px] max-sm:px-[22px] max-sm:py-[12px] max-sm:text-[15px]"
              >
                Book a 15-min call
              </Button>
            </div>

            {SHOW_CLUTCH && (
              <p className="mt-[30px] text-[16px] font-medium whitespace-pre text-white max-sm:mt-[24px] max-sm:text-[14px]">
                <span className="text-[#f0ad19]">★★★★★</span>
                {"  "}4.9/5 from 120+ clients on Clutch
              </p>
            )}
          </div>

          {/* Stacked layers in the same interactive particles as the
              industries hero briefcase. */}
          <ParticleLogo
            svgSrc="/images/common/layers-particle.svg"
            className="my-[-80px] aspect-square w-[540px] max-xl:my-0 max-xl:w-[min(480px,100%)] max-sm:w-full"
          />
        </Container>
      </Section>
    </>
  );
};

export default ServicesHero;

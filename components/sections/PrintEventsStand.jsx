import { printEventsStand } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const PrintEventsStand = () => {
  return (
    <>
      <Section
        id="print-events-stand"
        className="relative overflow-hidden bg-[#0A0616] pt-[120px] pb-[95px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-web-design-platforms.png"
          alt=""
          width={1920}
          height={663}
          className="pointer-events-none absolute bottom-0 left-1/2 z-0 -translate-x-1/2 max-sm:w-[1200px] max-sm:max-w-none"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                A stand that looks like <br className="max-xl:hidden" />
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  the website.
                </span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
            subtitle={
              <>
                Exhibitions are where people meet the brand in person, usually
                next to competitors. We design the whole set as{" "}
                <br className="max-xl:hidden" />
                one piece: backdrop, banners, literature, badges and the
                follow-up email people receive when they get home.
              </>
            }
            subtitleClassName="mt-[25px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[760px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          <dl className="mt-[95px] flex flex-col gap-[2px] max-xl:mt-[60px] max-lg:gap-[14px] max-sm:mt-[40px] max-sm:gap-[12px]">
            {printEventsStand.map(({ id, title, description }) => (
              <div
                key={id}
                className="flex h-[102px] max-xl:h-auto max-xl:min-h-[90px] max-lg:flex-col max-lg:gap-[2px]"
              >
                <dt className="flex w-[505px] shrink-0 items-center rounded-full bg-[#262626] px-[41px] text-[25px] leading-[30px] font-bold tracking-[-0.06em] text-white max-xl:w-[340px] max-xl:px-[32px] max-lg:w-full max-lg:rounded-[16px] max-lg:px-[24px] max-lg:py-[16px] max-sm:px-[20px] max-sm:py-[14px] max-sm:text-[20px] max-sm:leading-[24px]">
                  {title}
                </dt>

                <dd className="flex flex-1 items-center rounded-full bg-[#363636] px-[41px] text-[16px] leading-[24px] tracking-[-0.02em] text-white max-xl:px-[32px] max-xl:py-[14px] max-lg:rounded-[16px] max-lg:px-[24px] max-lg:py-[16px] max-sm:px-[20px] max-sm:py-[14px] max-sm:text-[15px] max-sm:leading-[22px]">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
    </>
  );
};

export default PrintEventsStand;

import { printEventsProcess } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const steps = printEventsProcess.map(
  ({
    id,
    title,
    description,
    image,
    imageAlt,
    width,
    height,
    imageFirst,
    className,
  }) => (
    <div
      key={id}
      className={`flex rounded-[20px] bg-white pr-[25px] pl-[50px] ${
        imageFirst
          ? "min-h-[412px] flex-col-reverse justify-end gap-[36px] pt-[37px] pb-[45px]"
          : "min-h-[464px] flex-col justify-between gap-[30px] pt-[50px] pb-[49px]"
      } ${className} max-xl:h-full max-xl:min-h-0 max-xl:w-full max-xl:flex-col max-xl:justify-start max-xl:gap-[30px] max-xl:px-[30px] max-xl:py-[36px] max-sm:gap-[24px] max-sm:px-[22px] max-sm:py-[28px]`}
    >
      <div>
        <h3 className="text-[45px] leading-[50px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-xl:text-[35px] max-xl:leading-[42px] max-xl:whitespace-normal max-sm:text-[26px] max-sm:leading-[30px]">
          {title}
        </h3>

        <p className="text-text-body mt-[20px] max-w-[590px] text-[18px] leading-[28px] tracking-[-0.02em] max-sm:mt-[10px] max-sm:text-[16px] max-sm:leading-[24px]">
          {description}
        </p>
      </div>

      <div
        className={`flex items-center max-xl:h-[160px] max-sm:h-[120px] ${
          imageFirst ? "h-[170px]" : "h-[190px]"
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          width={width}
          height={height}
          className="h-auto max-h-full object-contain object-center"
        />
      </div>
    </div>
  ),
);

const PrintEventsProcess = () => {
  return (
    <>
      <Section
        id="print-events-process"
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
            label="Process"
            labelClassName="text-[22px] leading-[28px] tracking-[-0.02em] text-black uppercase max-sm:text-[15px] max-sm:leading-[20px]"
            title={
              <>
                Brief to <span className="text-black/50">print-ready.</span>
              </>
            }
            titleClassName="mt-[10px] text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
          />

          {/* The narrow and wide cards swap sides on the second row. */}
          <ol className="mt-[60px] flex flex-wrap gap-x-[33px] gap-y-[41px] max-xl:hidden">
            {steps.map((step) => (
              <li key={step.key} className="contents">
                {step}
              </li>
            ))}
          </ol>

          {/* Tablets: two steps at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {steps}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default PrintEventsProcess;

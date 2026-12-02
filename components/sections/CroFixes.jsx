import { croFixes } from "@/config/common";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const CroFixes = () => {
  return (
    <>
      <Section
        id="cro-fixes"
        className="overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                What we look <span className="text-black/50">at and fix</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[30px] max-sm:leading-[32px]"
          />
        </Container>

        <DragMarquee
          pauseOnHover
          className="mt-[60px] max-sm:mt-[30px]"
          trackClassName="flex w-max items-stretch"
          slideClassName="flex shrink-0 pr-[30px] max-sm:pr-[16px]"
        >
          {croFixes.map(
            ({
              id,
              icon: Icon,
              iconClassName,
              title,
              description,
              className,
            }) => (
              <div
                key={id}
                className={`flex h-[286px] w-[589px] items-center justify-between gap-[25px] rounded-[30px] pr-[43px] pl-[50px] max-sm:h-auto max-sm:w-[270px] max-sm:flex-col-reverse max-sm:items-start max-sm:justify-end max-sm:gap-[22px] max-sm:rounded-[20px] max-sm:p-[24px] ${className}`}
              >
                <div className="w-[300px] max-sm:w-full">
                  <h3 className="text-[35px] leading-[42px] font-bold tracking-[-0.07em] whitespace-pre-line text-black max-sm:text-[26px] max-sm:leading-[30px]">
                    {title}
                  </h3>

                  <p className="text-text-body mt-[20px] text-[18px] leading-[28px] tracking-[-0.02em] max-sm:mt-[12px] max-sm:text-[15px] max-sm:leading-[22px]">
                    {description}
                  </p>
                </div>

                <span className="flex size-[172px] shrink-0 items-center justify-center rounded-full bg-white max-sm:size-[80px]">
                  <Icon
                    size={75}
                    className={`max-sm:size-[36px] ${iconClassName}`}
                  />
                </span>
              </div>
            ),
          )}
        </DragMarquee>
      </Section>
    </>
  );
};

export default CroFixes;

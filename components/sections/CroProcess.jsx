import { croProcess } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const CroProcess = () => {
  return (
    <>
      <Section
        id="cro-process"
        className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-web-design-case-studies.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none z-0 object-cover"
        />

        <Image
          src="/images/services/globe-cro-process.png"
          alt=""
          width={735}
          height={361}
          className="pointer-events-none absolute bottom-0 left-0 z-0 h-auto w-[735px] max-sm:w-[380px]"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex items-start justify-between max-xl:flex-col max-xl:items-stretch max-xl:gap-[50px] max-sm:gap-[35px]">
            <SectionHeading
              className="w-[480px] max-xl:w-full max-xl:text-center"
              title={
                <>
                  How we decide <br />
                  what to change
                </>
              }
              titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
              subtitle="Without testing for the sake of it. Every change is ranked before it’s made and measured after."
              subtitleClassName="text-text-body mt-[25px] max-w-[400px] text-[22px] leading-[33px] tracking-[-0.02em] max-xl:mx-auto max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            <ol className="flex flex-col gap-[9px] max-xl:self-center max-sm:gap-[12px] max-sm:self-stretch">
              {croProcess.map(({ id, title, description }, index) => {
                // All steps start black; the hovered row's number turns blue.
                const colour =
                  "bg-black transition-colors duration-500 ease-out group-hover/step:bg-blue";

                return (
                  <li key={id} className="group/step flex items-center">
                    <span
                      className={`flex size-[138px] shrink-0 items-center justify-center rounded-full text-[65px] leading-[65px] font-bold tracking-[-0.06em] text-white max-sm:size-[64px] max-sm:text-[28px] max-sm:leading-[30px] ${colour}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`ml-[-2px] h-[22px] w-[18px] shrink-0 [clip-path:polygon(0_0,100%_50%,0_100%)] max-sm:h-[14px] max-sm:w-[10px] ${colour}`}
                    />

                    <div className="ml-[28px] flex h-[138px] w-[422px] flex-col justify-center rounded-[20px] bg-white px-[40px] max-sm:ml-[12px] max-sm:h-auto max-sm:w-auto max-sm:min-w-0 max-sm:flex-1 max-sm:rounded-[16px] max-sm:p-[16px]">
                      <h3 className="text-[25px] leading-[30px] font-bold tracking-[-0.06em] text-black max-sm:text-[20px] max-sm:leading-[24px]">
                        {title}
                      </h3>

                      <p className="text-text-body mt-[10px] text-[16px] leading-[24px] tracking-[-0.02em] max-sm:mt-[6px] max-sm:text-[15px] max-sm:leading-[20px]">
                        {description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default CroProcess;

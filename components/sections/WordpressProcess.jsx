import { wordpressProcess } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const WordpressProcess = () => {
  return (
    <>
      <Section id="wordpress-process" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="relative min-h-[880px] overflow-hidden rounded-[30px] bg-[radial-gradient(46%_52%_at_50%_90%,rgba(47,121,255,0.75)_0%,rgba(47,121,255,0.5)_35%,rgba(47,121,255,0.14)_75%,rgba(47,121,255,0)_100%),linear-gradient(180deg,#EAF2FF_0%,#D3E3FF_100%)] pt-[100px] pb-[118px] max-xl:min-h-0 max-xl:px-[40px] max-xl:pt-[80px] max-xl:pb-[80px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[40px]">
            <Starfield className="absolute bottom-[-20px] left-1/2 z-0 h-[222px] w-[1071px] -translate-x-1/2 mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-xl:w-[800px] max-sm:w-[500px]" />

            <SectionHeading
              className="relative z-10 text-center"
              title={
                <>
                  How we build your <br />
                  <span className="text-blue">Wordpress site</span>
                </>
              }
              titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[30px] max-sm:leading-[32px]"
            />

            {/* Logo, arc and steps share one grid cell so the numbers sit on the arc.
                Tablets and phones drop the arc and list the steps under the logo. */}
            <div className="relative z-10 mt-[66px] grid max-xl:mt-[50px] max-sm:mt-[30px]">
              <svg
                viewBox="0 0 456 260"
                width={456}
                height={260}
                fill="none"
                aria-hidden="true"
                className="col-start-1 row-start-1 mt-[122px] justify-self-center max-xl:hidden"
              >
                <defs>
                  <linearGradient
                    id="wordpress-process-arc"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop stopColor="var(--color-blue)" stopOpacity="0.35" />
                    <stop offset="1" stopColor="var(--color-blue)" />
                  </linearGradient>
                </defs>

                <path
                  d="M3.9 5A225 225 0 1 0 452.1 5"
                  stroke="url(#wordpress-process-arc)"
                  strokeWidth="5"
                />
              </svg>

              <Image
                src="/images/services/wordpress-icon-web-design-hero.png"
                alt=""
                width={298}
                height={298}
                className="col-start-1 row-start-1 mt-[-4px] size-[298px] justify-self-center rounded-full max-xl:mt-0 max-xl:size-[200px] max-sm:size-[130px]"
              />

              <ol className="col-start-1 row-start-1 grid grid-cols-2 gap-y-[98px] max-xl:row-start-2 max-xl:mt-[50px] max-xl:grid-cols-1 max-xl:gap-y-[20px] max-sm:mt-[30px] max-sm:gap-y-[12px]">
                {wordpressProcess.map(
                  (
                    {
                      id,
                      title,
                      description,
                      className,
                      cardClassName,
                      numberClassName,
                    },
                    index,
                  ) => (
                    <li
                      key={id}
                      className={`flex items-start ${className} max-xl:col-start-auto max-xl:row-start-auto max-xl:flex-row-reverse max-xl:items-center max-xl:gap-[20px] max-xl:p-0 max-sm:gap-[12px]`}
                    >
                      <div
                        className={`flex min-h-[184px] flex-col items-center justify-center rounded-[20px] bg-white px-[28px] py-[25px] text-center ${cardClassName} max-xl:min-h-0 max-xl:w-auto max-xl:min-w-0 max-xl:flex-1 max-xl:items-start max-xl:text-left max-sm:rounded-[16px] max-sm:px-[16px] max-sm:py-[14px]`}
                      >
                        <h3 className="text-[20px] leading-[23px] font-bold tracking-[-0.05em] whitespace-pre-line text-black max-xl:whitespace-normal max-sm:text-[18px] max-sm:leading-[22px]">
                          {title}
                        </h3>

                        <p className="text-text-body mt-[14px] text-[16px] leading-[21px] tracking-[-0.02em] max-xl:mt-[8px] max-sm:mt-[6px] max-sm:text-[15px] max-sm:leading-[20px]">
                          {description}
                        </p>
                      </div>

                      <span
                        className={`bg-blue flex size-[85px] shrink-0 items-center justify-center rounded-full text-[35px] leading-[35px] font-bold tracking-[-0.06em] text-white ${numberClassName} max-xl:mt-0 max-sm:size-[52px] max-sm:text-[22px] max-sm:leading-[24px]`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WordpressProcess;

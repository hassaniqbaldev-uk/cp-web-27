import { growthChecks } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import GrowthCheckForm from "../ui/GrowthCheckForm";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const dashedLine = {
  stroke: "#ffffff",
  strokeWidth: 2,
  strokeDasharray: "5 4",
  fill: "none",
};

const GrowthCheck = () => {
  return (
    <>
      <Section
        id="growth-check"
        className="py-[120px] max-xl:pt-[40px] max-sm:pt-0 max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-blue relative overflow-hidden rounded-[30px] max-sm:rounded-[20px]">
            <Image
              src="/images/services/gradient-bg-ui-ux-flow.png"
              alt=""
              fill
              sizes="1200px"
              className="pointer-events-none z-0 object-cover"
            />

            <Starfield className="absolute top-[-70px] right-[40px] z-0 h-[240px] w-[660px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:right-0 max-sm:w-full" />

            <Starfield className="absolute right-[40px] bottom-[-70px] z-0 h-[240px] w-[660px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:right-0 max-sm:w-full" />

            <div className="relative z-10 flex min-h-[506px] items-center justify-between pr-[60px] pl-[67px] max-xl:min-h-0 max-xl:flex-col max-xl:items-center max-xl:gap-[45px] max-xl:px-[40px] max-xl:py-[60px] max-sm:items-stretch max-sm:gap-[35px] max-sm:px-[16px] max-sm:py-[40px]">
              <div className="w-[386px] max-xl:w-full max-xl:max-w-[480px]">
                <SectionHeading
                  className="max-xl:text-center"
                  title={
                    <>
                      Has your <br className="max-xl:hidden" />
                      website been <br className="max-xl:hidden" />
                      left untouched?
                    </>
                  }
                  titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
                  subtitle="Send us the URL. We’ll run a free health check and tell you what we’d tackle first, even if we didn’t build it."
                  subtitleClassName="mt-[15px] max-w-[345px] text-[16px] leading-[21px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:mt-[14px] max-sm:leading-[23px]"
                />

                <GrowthCheckForm />
              </div>

              {/* Lines, browser and labels share one grid cell. Below 1024 the lines
                  go and the labels sit in a 2 x 2 grid under the browser. */}
              <div className="grid h-[397px] w-[625px] max-lg:h-auto max-lg:w-full max-lg:max-w-[520px] max-lg:grid-cols-2 max-lg:gap-[10px] max-sm:max-w-none">
                <svg
                  viewBox="0 0 625 397"
                  aria-hidden="true"
                  className="col-start-1 row-start-1 h-[397px] w-[625px] max-lg:hidden"
                >
                  <path d="M79 118V272Q79 290 97 290H178" {...dashedLine} />
                  <path d="M447 107H525Q543 107 543 125V280" {...dashedLine} />
                </svg>

                <Image
                  src="/images/services/browser-safari-growth-check.png"
                  alt="Ndifo safari website shown in a browser"
                  width={269}
                  height={299}
                  className="col-start-1 row-start-1 mt-[49px] ml-[178px] h-[299px] w-[269px] object-contain max-lg:col-span-2 max-lg:mx-auto max-lg:mt-0 max-lg:mb-[10px] max-lg:h-auto max-sm:w-[230px]"
                />

                {growthChecks.map(({ id, className, items }) => (
                  <ul
                    key={id}
                    className={`col-start-1 row-start-1 flex w-[158px] flex-col gap-[8px] ${className} max-lg:col-start-auto max-lg:row-start-auto max-lg:m-0! max-lg:w-auto`}
                  >
                    {items.map(
                      ({ id: itemId, icon: Icon, iconClassName, title }) => (
                        <li
                          key={itemId}
                          className="flex h-[54px] items-center gap-[10px] rounded-[11.73px] bg-white px-[11px] max-sm:h-[52px] max-sm:gap-[8px] max-sm:rounded-[12px] max-sm:px-[8px]"
                        >
                          <span
                            className={`flex size-[34px] shrink-0 items-center justify-center rounded-full text-white ${iconClassName}`}
                          >
                            <Icon size={18} />
                          </span>

                          <span className="text-[11.73px] leading-[12.57px] font-medium tracking-[-0.03em] text-black max-sm:text-[13px] max-sm:leading-[15px]">
                            {title}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default GrowthCheck;

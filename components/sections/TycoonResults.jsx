import { tycoonResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  tycoonResults;

const TycoonResults = () => {
  return (
    <>
      <div
        id="tycoon-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 gap-[54.8px] rounded-[20px] bg-white p-[50px] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
          <Image
            src="/images/work/tycoon/results-scribble-2.svg"
            alt=""
            width={179.488}
            height={155.925}
            className="pointer-events-none absolute top-[-3.91px] left-[405.13px] z-10 h-[155.925px] w-[179.488px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/tycoon/results-scribble.svg"
            alt=""
            width={230.323}
            height={200.087}
            className="pointer-events-none absolute top-[560.68px] left-[1047.56px] z-10 h-[200.087px] w-[230.323px] max-w-none max-xl:hidden"
          />

          <div className="w-[414px] shrink-0 max-xl:w-full">
            <h2 className="max-w-[356px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title}
            </h2>

            {/* Every card is 139px tall in the design, so the text is
                centred inside. */}
            <ul className="mt-[43px] flex flex-col gap-[20px] max-sm:mt-[30px]">
              {stats.map(({ id, value, label }) => (
                <li
                  key={id}
                  className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#834FB4] px-[30px] max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
                >
                  <p className="text-[35px] leading-[normal] font-bold tracking-[-0.07em] text-white max-sm:text-[28px]">
                    {value}
                  </p>

                  <p className="text-[18px] leading-[normal] tracking-[-0.02em] text-white">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-[634px] shrink-0 flex-col items-center max-xl:w-full">
            {/* The laptop rises a little above its purple card. */}
            <div className="relative w-full">
              <Image
                src="/images/work/tycoon/results-bg.svg"
                alt=""
                width={634.332}
                height={445.466}
                className="h-auto w-full"
              />

              <Image
                src={image}
                alt={imageAlt}
                width={581.887}
                height={460.104}
                sizes="(max-width: 1279px) 92vw, 582px"
                className="absolute top-[-3.29%] left-[8.26%] h-auto w-[91.73%]"
              />
            </div>

            <p className="mt-[32px] max-w-[530px] text-center text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
              {caption}
            </p>

            <div className="mt-[24px] flex">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-black px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-white uppercase"
              >
                {ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TycoonResults;

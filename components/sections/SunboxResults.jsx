import { sunboxResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  sunboxResults;

const SunboxResults = () => {
  return (
    <>
      <div
        id="sunbox-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The cloud and sparkle hang off the card's corners. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative flex h-full gap-[54.8px] rounded-[20px] bg-white p-[50px] max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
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
                    className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#D05C34] px-[30px] max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
                  >
                    <p className="text-[35px] leading-[1.3] font-bold tracking-[-0.03em] text-white max-sm:text-[28px]">
                      {value}
                    </p>

                    <p className="mt-[10px] text-[18px] leading-[1.3] tracking-[-0.02em] text-white">
                      {label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-[634px] shrink-0 flex-col items-center max-xl:w-full">
              <Image
                src={image}
                alt={imageAlt}
                width={634.33}
                height={445.47}
                sizes="(max-width: 1279px) 100vw, 635px"
                className="h-auto w-full"
              />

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

          <Image
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={236.66}
            height={125.44}
            className="pointer-events-none absolute top-[50px] left-[1045.09px] h-[125.44px] w-[236.66px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/spark-lg.svg"
            alt=""
            width={57.204}
            height={58.828}
            className="pointer-events-none absolute top-[-48.19px] left-[-49.04px] h-[58.828px] w-[57.204px] max-w-none -scale-y-100 rotate-[167.53deg] max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SunboxResults;

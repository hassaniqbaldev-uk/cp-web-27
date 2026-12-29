import { planetGloopResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  planetGloopResults;

const PlanetGloopResults = () => {
  return (
    <>
      <div
        id="planet-gloop-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 gap-[54.8px] rounded-[20px] bg-white p-[50px] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
          <Image
            src="/images/work/planet-gloop/star-tilted.png"
            alt=""
            width={186.5}
            height={163}
            className="pointer-events-none absolute top-[-39.38px] left-[1074.56px] z-10 h-[163px] w-[186.5px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-green.svg"
            alt=""
            width={26.9486}
            height={29.3984}
            className="pointer-events-none absolute top-[-19.38px] left-[-36.44px] h-[29.3984px] w-[26.9486px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-small.svg"
            alt=""
            width={19.1445}
            height={20.8849}
            className="pointer-events-none absolute top-[679.62px] left-[1229.56px] h-[20.8849px] w-[19.1445px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-results.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[711.62px] left-[1196.56px] h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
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
                  className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#3BBA02] px-[30px] max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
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
            {/* The laptop rises a little above its green card, with soft
                planet rings and a splat behind it. */}
            <div className="relative w-full">
              <Image
                src="/images/work/planet-gloop/results-bg.svg"
                alt=""
                width={634.332}
                height={445.466}
                className="h-auto w-full"
              />

              <Image
                src="/images/work/planet-gloop/planet-glow.png"
                alt=""
                width={330.37}
                height={335.55}
                className="pointer-events-none absolute top-[4.73%] left-[46.26%] h-auto w-[52.08%] mix-blend-soft-light"
              />

              <Image
                src="/images/work/planet-gloop/splat-e.png"
                alt=""
                width={111.5}
                height={134.5}
                className="pointer-events-none absolute top-[55.59%] left-[7.06%] h-auto w-[17.58%]"
              />

              <Image
                src={image}
                alt={imageAlt}
                width={573.19}
                height={460.1}
                sizes="(max-width: 1279px) 92vw, 574px"
                className="absolute top-[-3.29%] left-[9.64%] h-auto w-[90.36%]"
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

export default PlanetGloopResults;

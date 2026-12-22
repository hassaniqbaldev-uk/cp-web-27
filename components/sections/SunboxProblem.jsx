import { sunboxProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = sunboxProblem;

const SunboxProblem = () => {
  return (
    <>
      <div
        id="sunbox-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The top sparkle pokes out of the card's corner, so it sits outside
            the clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(122.65deg,#fff_24.267%,#71b4c4_90.412%)] max-xl:flex max-xl:flex-col-reverse">
            {/* Soft clouds over the top of the card, fading in from the left. */}
            <Image
              src="/images/work/sunbox/problem-clouds.png"
              alt=""
              width={812.141}
              height={424.563}
              className="pointer-events-none absolute top-0 left-[390.09px] h-[424.563px] w-[812.141px] max-w-none rounded-[20px] [mask-image:linear-gradient(to_right,transparent,#000)] mix-blend-soft-light max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={675.5}
              height={722}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[722px] w-[675.5px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.5px] max-xl:self-end"
            />

            <Image
              src="/images/work/sunbox/spark.svg"
              alt=""
              width={46.76}
              height={48.043}
              className="pointer-events-none absolute top-[156.07px] left-[613.98px] h-[48.043px] w-[46.76px] max-w-none -scale-y-100 rotate-178 max-xl:hidden"
            />

            <div className="relative z-10 pt-[71px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[410px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[30px] max-w-[525px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[101px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18px] border-b border-[#70B4C4] py-[20px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.5px] size-[13px] shrink-0 rounded-full bg-[#70B4C4] max-sm:mt-[7px]" />

                    <span className="text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Image
            src="/images/work/sunbox/spark.svg"
            alt=""
            width={46.76}
            height={48.043}
            className="pointer-events-none absolute top-[-43.69px] left-[1198.75px] h-[48.043px] w-[46.76px] max-w-none rotate-2 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SunboxProblem;

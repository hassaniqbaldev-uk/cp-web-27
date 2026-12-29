import { planetGloopProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = planetGloopProblem;

const PlanetGloopProblem = () => {
  return (
    <>
      <div
        id="planet-gloop-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The splats peek out from behind the card, so they sit outside the
            clipped card and before it. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <Image
            src="/images/work/planet-gloop/splat-pink.png"
            alt=""
            width={97}
            height={182}
            className="pointer-events-none absolute top-[-12.58px] left-[-73.44px] h-[182px] w-[97px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/splat-problem.png"
            alt=""
            width={205}
            height={170}
            className="pointer-events-none absolute top-[623.42px] left-[1068.56px] h-[170px] w-[205px] max-w-none max-xl:hidden"
          />

          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(113.59deg,#fff_20.342%,#ce3aa4_79.061%)] max-xl:flex max-xl:flex-col-reverse">
            {/* A pink planet floating behind the pages. */}
            <Image
              src="/images/work/planet-gloop/planet.png"
              alt=""
              width={387}
              height={393}
              className="pointer-events-none absolute top-[1.89px] left-[535.02px] h-[393px] w-[387px] max-w-none max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.75}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[721.75px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            <div className="relative z-10 pt-[78.4px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[462px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[462px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:max-w-[525px] max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[113px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18px] border-b border-[#C4C4C4] py-[17.5px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.5px] size-[13px] shrink-0 rounded-full bg-[#CE3AA4] max-sm:mt-[7px]" />

                    <span className="text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Image
            src="/images/work/planet-gloop/star.png"
            alt=""
            width={160}
            height={107}
            className="pointer-events-none absolute top-[37.42px] left-[1114.56px] h-[107px] w-[160px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-pink.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[712.42px] left-[-38.44px] h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default PlanetGloopProblem;

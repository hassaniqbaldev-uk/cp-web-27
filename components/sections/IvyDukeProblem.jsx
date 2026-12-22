import { ivyDukeProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = ivyDukeProblem;

const IvyDukeProblem = () => {
  return (
    <>
      <div
        id="ivy-duke-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The vine and the dog bed hang over the card's edges, so they sit
            outside the clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(116.65deg,#fff_36.558%,#c9d0a6_72.364%)] max-xl:flex max-xl:flex-col-reverse">
            <Image
              src={image}
              alt={imageAlt}
              width={675.5}
              height={722}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[722px] w-[675.5px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.5px] max-xl:self-end"
            />

            {/* The faint dog silhouette sits over the mockups. */}
            <Image
              src="/images/work/ivy-duke/silhouette.png"
              alt=""
              width={271}
              height={329.17}
              className="pointer-events-none absolute top-[36.45px] left-[506.86px] h-[329.17px] w-[271px] max-w-none max-xl:hidden"
            />

            <div className="relative z-10 pt-[71px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[300px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[30px] max-w-[505px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[84px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18px] border-b border-[#C5CC9E] py-[20px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.5px] size-[13px] shrink-0 rounded-full bg-[#C5CC9E] max-sm:mt-[7px]" />

                    <span className="w-[504px] shrink-0 text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:w-auto max-xl:shrink max-sm:text-[18px]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Image
            src="/images/work/ivy-duke/vine-alt.png"
            alt=""
            width={141.59}
            height={102.554}
            className="pointer-events-none absolute top-[17.53px] left-[1092.62px] h-[102.554px] w-[141.59px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/ivy-duke/dog-bed.png"
            alt=""
            width={331.297}
            height={176.084}
            className="pointer-events-none absolute top-[576.15px] left-[916.55px] h-[176.084px] w-[331.297px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default IvyDukeProblem;

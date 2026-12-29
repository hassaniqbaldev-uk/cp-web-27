import { smokeyCarterProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = smokeyCarterProblem;

const SmokeyCarterProblem = () => {
  return (
    <>
      <div
        id="smokey-carter-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The faint flame sits behind the card's bottom-right corner, so it
            sits outside the clipped card and before it. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={205.223}
            height={227.672}
            className="pointer-events-none absolute top-[592.02px] left-[1145.95px] h-[227.672px] w-[205.223px] max-w-none opacity-10 max-xl:hidden"
          />

          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(116.1deg,#fff8d6_23.684%,#f15723_80.281%)] max-xl:flex max-xl:flex-col-reverse">
            {/* A faint flame behind the pages. */}
            <Image
              src="/images/work/smokey-carter/flame.png"
              alt=""
              width={292.262}
              height={324.232}
              className="pointer-events-none absolute top-[21.18px] left-[579.18px] h-[324.232px] w-[292.262px] max-w-none opacity-10 max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.75}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[721.75px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            <div className="relative z-10 pt-[62.4px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[402px] text-[55px] leading-[60px] font-extrabold tracking-[-0.04em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[469px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:max-w-[525px] max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[102.5px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18px] border-b border-[#F15723] py-[20px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.5px] size-[13px] shrink-0 rounded-full bg-[#F15723] max-sm:mt-[7px]" />

                    <span className="text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SmokeyCarterProblem;

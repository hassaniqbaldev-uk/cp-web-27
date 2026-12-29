import { amnisProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = amnisProblem;

// The first problem wraps at this width in the design.
const PROBLEM_WIDTHS = ["max-w-[463px]", "max-w-[430px]", ""];

const AmnisProblem = () => {
  return (
    <>
      <div
        id="amnis-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(119.42deg,#fff_20.568%,#fbbd10_101.19%)] max-xl:flex max-xl:flex-col-reverse">
            {/* A soft yellow ring behind the pages. */}
            <div className="pointer-events-none absolute top-[-43.62px] left-[469.59px] flex size-[623.68px] items-center justify-center max-xl:hidden">
              <Image
                src="/images/work/amnis/ring-problem.svg"
                alt=""
                width={441.008}
                height={441.008}
                className="h-[441.008px] w-[441.008px] max-w-none -scale-y-100 -rotate-45"
              />
            </div>

            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.75}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[721.75px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            <div className="relative z-10 pt-[72.4px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[462px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[462px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:max-w-[525px] max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[57.5px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem, index) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18.3px] border-b border-[#2C0147]/30 py-[18px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.7px] size-[13.3px] shrink-0 rounded-full bg-[#52366D] max-sm:mt-[7px]" />

                    <span
                      className={`text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px] ${PROBLEM_WIDTHS[index] ?? ""}`}
                    >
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

export default AmnisProblem;

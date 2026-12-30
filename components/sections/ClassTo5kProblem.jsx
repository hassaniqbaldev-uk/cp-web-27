import { classTo5kProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = classTo5kProblem;

// The last problem stays on one line; the others wrap at the list width.
const PROBLEM_WIDTHS = ["", "", "xl:whitespace-nowrap"];

const ClassTo5kProblem = () => {
  return (
    <>
      <div
        id="class-to-5k-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(128.03deg,#0D71D0_29.606%,#B8CEE3_84.558%)] max-xl:flex max-xl:flex-col-reverse">
            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.75}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.51px] right-0 h-[721.75px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            <div className="relative z-10 pt-[67.36px] pl-[70.56px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[378px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-white max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[458px] text-[22px] leading-[1.5] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[525px] max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[120.3px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem, index) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18.3px] border-b border-[#C4C4C4] py-[18.5px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.7px] size-[13.3px] shrink-0 rounded-full bg-white max-sm:mt-[7px]" />

                    <span
                      className={`text-[22px] leading-[1.5] tracking-[-0.02em] text-white max-sm:text-[18px] ${PROBLEM_WIDTHS[index] ?? ""}`}
                    >
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The backpack on the card's top-right corner and the planet on its
              bottom-right corner. */}
          <Image
            src="/images/work/class-to-5k/backpack.png"
            alt=""
            width={169.2}
            height={183.5}
            className="pointer-events-none absolute top-[-43.49px] left-[1078.76px] h-[183.5px] w-[169.2px] max-w-none max-xl:hidden"
          />
          <Image
            src="/images/work/class-to-5k/planet.png"
            alt=""
            width={107.9}
            height={80.3}
            className="pointer-events-none absolute top-[684.4px] left-[1149.2px] h-[80.3px] w-[107.9px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default ClassTo5kProblem;

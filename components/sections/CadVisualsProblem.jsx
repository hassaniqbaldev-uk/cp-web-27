import { cadVisualsProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = cadVisualsProblem;

// The first problem wraps at this width; the others stay on one line.
const PROBLEM_WIDTHS = [
  "max-w-[438px]",
  "xl:whitespace-nowrap",
  "xl:whitespace-nowrap",
];

const CadVisualsProblem = () => {
  return (
    <>
      <div
        id="cad-visuals-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(120.21deg,#fff_21.723%,#397cf9_79.627%)] max-xl:flex max-xl:flex-col-reverse">
            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.75}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[721.75px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            {/* A faded outline of the logo mark in the card's top-right corner. */}
            <Image
              src="/images/work/3d-cad-visuals/problem-mark-top.svg"
              alt=""
              width={141.594}
              height={171.937}
              className="pointer-events-none absolute top-[36.41px] right-0 h-[171.937px] w-[141.594px] max-w-none -scale-x-100 max-xl:hidden"
            />

            <div className="relative z-10 pt-[62.4px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[402px] text-[55px] leading-[60px] font-extrabold tracking-[-0.04em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[490px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:max-w-[525px] max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[101.9px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem, index) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18.3px] border-b border-[#397CF9] py-[20px] first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-[10.7px] size-[13.3px] shrink-0 rounded-full bg-[#397CF9] max-sm:mt-[7px]" />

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

          {/* A second faded logo outline below the card, past its right edge. */}
          <Image
            src="/images/work/3d-cad-visuals/problem-mark-bottom.svg"
            alt=""
            width={179.219}
            height={217.624}
            className="pointer-events-none absolute top-[585.53px] left-[1142.34px] h-[217.624px] w-[179.219px] max-w-none -scale-x-100 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default CadVisualsProblem;

import { driveUkProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = driveUkProblem;

const DriveUkProblem = () => {
  return (
    <>
      <div
        id="drive-uk-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          {/* A star behind the card's bottom-right corner. */}
          <Image
            src="/images/work/drive-uk/star-problem-1.svg"
            alt=""
            width={193.88}
            height={202.05}
            className="pointer-events-none absolute top-[627.82px] left-[1119.58px] h-[202.05px] w-[193.88px] max-w-none max-xl:hidden"
          />

          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(122.65deg,#fff_24.267%,#3246AD_90.412%)] max-xl:flex max-xl:flex-col-reverse">
            {/* Two stars on the card, behind the pages. */}
            <Image
              src="/images/work/drive-uk/star-problem-2.svg"
              alt=""
              width={187.19}
              height={193.39}
              className="pointer-events-none absolute top-[35.88px] left-[597.1px] h-[193.39px] w-[187.19px] max-w-none max-xl:hidden"
            />
            <Image
              src="/images/work/drive-uk/star-problem-3.svg"
              alt=""
              width={67.46}
              height={69.7}
              className="pointer-events-none absolute top-[314.6px] left-[648.04px] h-[69.7px] w-[67.46px] max-w-none max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.748}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.51px] right-0 h-[721.748px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            <div className="relative z-10 pt-[62.38px] pl-[58.95px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[402px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[525px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[102.5px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18.3px] border-b border-[#D52027] py-[20px] first:pt-0 last:border-b-0 last:pb-0 last:[&>span:last-child]:max-w-none"
                  >
                    <span className="mt-[10.7px] size-[13.3px] shrink-0 rounded-full bg-[#D52027] max-sm:mt-[7px]" />

                    <span className="max-w-[437px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[18px]">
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

export default DriveUkProblem;

import { tycoonProblem } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = tycoonProblem;

const TycoonProblem = () => {
  return (
    <>
      <div
        id="tycoon-problem"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The scribble pokes out past the card's top-right corner, so it sits
            outside the clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(115.7deg,#fff_20.425%,#b2ee7c_81.217%)] max-xl:flex max-xl:flex-col-reverse">
            {/* Faint diagonal lines behind the pages. */}
            <Image
              src="/images/work/tycoon/problem-lines.png"
              alt=""
              width={967.316}
              height={720.238}
              className="pointer-events-none absolute top-0 right-0 h-[720.238px] w-[967.316px] max-w-none max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={675.27}
              height={721.748}
              sizes="(max-width: 1279px) 100vw, 676px"
              className="absolute top-[-1.5px] right-0 h-[721.748px] w-[675.27px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675.27px] max-xl:self-end"
            />

            <div className="relative z-10 pt-[62px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[412px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <p className="mt-[29px] max-w-[525px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:text-center max-sm:text-[18px]">
                {description}
              </p>

              <ul className="mt-[69.5px] w-[519px] max-xl:mt-[51px] max-xl:w-full max-sm:mt-[30px]">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-[18px] border-b border-[#C4C4C4] py-[20px] first:pt-0 last:border-b-0 last:pb-0 last:[&>span:last-child]:max-w-none"
                  >
                    <span className="mt-[10.5px] size-[13px] shrink-0 rounded-full bg-[#B2EE7C] max-sm:mt-[7px]" />

                    <span className="max-w-[437px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[18px]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Image
            src="/images/work/tycoon/problem-scribble.svg"
            alt=""
            width={196.852}
            height={171.009}
            className="pointer-events-none absolute top-[-48.63px] left-[1062.08px] h-[171.009px] w-[196.852px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default TycoonProblem;

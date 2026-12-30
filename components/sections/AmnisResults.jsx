import { amnisResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  amnisResults;

// Per-card label widths and colours, so each line breaks as in the design.
const LABEL_CLASSNAMES = [
  "max-w-[350px] text-[#52366D]",
  "max-w-[302px] text-black",
  "text-black",
];

const AmnisResults = () => {
  return (
    <>
      <div
        id="amnis-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 gap-[54.8px] rounded-[20px] bg-white p-[50px] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
          <div className="w-[414px] shrink-0 max-xl:w-full">
            <h2 className="max-w-[356px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title}
            </h2>

            {/* Every card is 139px tall in the design, so the text is
                centred inside. */}
            <ul className="mt-[43px] flex flex-col gap-[20px] max-sm:mt-[30px]">
              {stats.map(({ id, value, label }, index) => (
                <li
                  key={id}
                  className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#FBBD10] px-[30px] max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
                >
                  <p className="text-[35px] leading-[normal] font-bold tracking-[-0.07em] text-[#52366D] max-sm:text-[28px]">
                    {value}
                  </p>

                  <p
                    className={`text-[18px] leading-[normal] tracking-[-0.02em] ${LABEL_CLASSNAMES[index] ?? "text-black"}`}
                  >
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-[634px] shrink-0 flex-col items-center max-xl:w-full">
            <div className="relative aspect-[634.332/445.466] w-full overflow-hidden rounded-[20px] bg-[url(/images/work/amnis/results-bg.svg)] bg-size-[100%_100%] bg-no-repeat">
              {/* A soft white ring behind the laptop. */}
              <div className="pointer-events-none absolute top-0 left-[41.9%] h-[36.58%] w-[51.38%]">
                <Image
                  src="/images/work/amnis/ring-results.svg"
                  alt=""
                  width={401.898}
                  height={200.949}
                  className="absolute top-0 left-[-11.66%] h-[123.32%] w-[123.32%] max-w-none"
                />
              </div>

              {/* Slightly wider than the box and pinned to the bottom, so the
                  ring runs into both bottom corners with no gaps. */}
              <Image
                src={image}
                alt={imageAlt}
                width={634.621}
                height={425.326}
                sizes="(max-width: 1279px) 108vw, 686px"
                className="absolute bottom-0 left-[-2.5%] h-auto w-[108%] max-w-none"
              />
            </div>

            <p className="mt-[31.7px] max-w-[530px] text-center text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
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

export default AmnisResults;

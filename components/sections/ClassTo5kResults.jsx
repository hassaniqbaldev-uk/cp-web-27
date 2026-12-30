import { classTo5kResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, titleHighlight, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  classTo5kResults;

const ClassTo5kResults = () => {
  return (
    <>
      <div
        id="class-to-5k-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 gap-[54.79px] rounded-[20px] bg-white p-[50px] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
          <div className="w-[414px] shrink-0 max-xl:w-full">
            <h2 className="max-w-[356px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-[#0A72CC] max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title} <span className="text-[#3A7E32]">{titleHighlight}</span>
            </h2>

            {/* Every card is 139px tall in the design, so the text is
                centred inside. */}
            <ul className="mt-[43px] flex flex-col gap-[20px] max-sm:mt-[30px]">
              {stats.map(({ id, value, label }) => (
                <li
                  key={id}
                  className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#0A72CC] px-[30px] text-white max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
                >
                  <p className="text-[35px] leading-[normal] font-bold tracking-[-0.07em] max-sm:text-[28px]">
                    {value}
                  </p>

                  <p className="text-[18px] leading-[normal] tracking-[-0.02em]">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-[634.332px] shrink-0 flex-col items-center max-xl:w-full">
            {/* The laptop render. */}
            <div className="relative aspect-[634.332/445.466] w-full overflow-hidden rounded-[15px]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1279px) 100vw, 635px"
                className="object-cover"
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

          {/* The cone on the card's top-right corner and the planet on the
              laptop's bottom-left corner. */}
          <Image
            src="/images/work/class-to-5k/cone.png"
            alt=""
            width={109.3}
            height={142.2}
            className="pointer-events-none absolute top-[-21.1px] left-[1093.8px] h-[142.2px] w-[109.3px] max-w-none max-xl:hidden"
          />
          <Image
            src="/images/work/class-to-5k/planet.png"
            alt=""
            width={89.1}
            height={66.3}
            className="pointer-events-none absolute top-[453.6px] left-[494.4px] h-[66.3px] w-[89.1px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default ClassTo5kResults;

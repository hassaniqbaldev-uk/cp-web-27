import { cadVisualsResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  cadVisualsResults;

const CadVisualsResults = () => {
  return (
    <>
      <div
        id="cad-visuals-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 gap-[54.79px] rounded-[20px] bg-white p-[50px] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
          <div className="w-[414px] shrink-0 max-xl:w-full">
            <h2 className="max-w-[356px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title}
            </h2>

            {/* Every card is 139px tall in the design, so the text is
                centred inside. */}
            <ul className="mt-[43px] flex flex-col gap-[20px] max-sm:mt-[30px]">
              {stats.map(({ id, value, label }) => (
                <li
                  key={id}
                  className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#00369A] px-[30px] text-white max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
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
            {/* The laptop render, with the outline logo mark already in it. */}
            <div className="relative aspect-[634.332/445.466] w-full overflow-hidden rounded-[15px]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1279px) 100vw, 635px"
                className="object-cover"
              />
            </div>

            <p className="mt-[31.7px] max-w-[458px] text-center text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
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

          {/* A faded outline of the logo mark at the panel's left edge. */}
          <Image
            src="/images/work/3d-cad-visuals/mark-left.svg"
            alt=""
            width={179.219}
            height={217.624}
            className="pointer-events-none absolute top-[560.01px] left-[-118.44px] h-[217.624px] w-[179.219px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default CadVisualsResults;

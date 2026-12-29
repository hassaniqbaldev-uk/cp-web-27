import { smokeyCarterResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  smokeyCarterResults;

const SmokeyCarterResults = () => {
  return (
    <>
      <div
        id="smokey-carter-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 gap-[54.8px] rounded-[20px] bg-white p-[50px] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={159.203}
            height={176.618}
            className="pointer-events-none absolute top-[-77.62px] left-[1173.3px] h-[176.618px] w-[159.203px] max-w-none opacity-10 max-xl:hidden"
          />

          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={160.87}
            height={178.468}
            className="pointer-events-none absolute top-[600.69px] left-[-97.23px] h-[178.468px] w-[160.87px] max-w-none opacity-10 max-xl:hidden"
          />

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
                  className="flex h-[139px] flex-col justify-center rounded-[15px] bg-[#F15723] px-[30px] max-xl:h-auto max-xl:py-[30px] max-sm:p-[24px]"
                >
                  <p className="text-[35px] leading-[normal] font-bold tracking-[-0.04em] text-white max-sm:text-[28px]">
                    {value}
                  </p>

                  <p className="max-w-[341px] text-[18px] leading-[normal] tracking-[-0.02em] text-white">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-[634px] shrink-0 flex-col items-center max-xl:w-full">
            <Image
              src={image}
              alt={imageAlt}
              width={634.332}
              height={445.466}
              sizes="(max-width: 1279px) 100vw, 635px"
              className="h-auto w-full"
            />

            <p className="mt-[32px] max-w-[422px] text-center text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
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

export default SmokeyCarterResults;

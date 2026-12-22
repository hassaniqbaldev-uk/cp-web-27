import { sunboxBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = sunboxBrand;

const SunboxBrand = () => {
  return (
    <>
      <div
        id="sunbox-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          <div className="pt-[33px] max-xl:flex max-xl:flex-col max-xl:items-center max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[415px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#71B4C5]">{titleHighlight}</span>
            </h2>

            <p className="mt-[30px] max-w-[455px] text-[35px] leading-[normal] font-medium tracking-[-0.06em] text-white max-sm:text-[24px] max-sm:leading-[1.3]">
              {description}
            </p>
          </div>

          <Image
            src={image}
            alt={imageAlt}
            width={688}
            height={679.5}
            sizes="(max-width: 1279px) 100vw, 688px"
            className="mt-[21.4px] h-[679.5px] w-[688px] max-w-none max-xl:mt-0 max-xl:h-auto max-xl:w-full max-xl:max-w-[688px] max-xl:self-center"
          />

          {/* The van and its shadow sit under the text, facing the cards. */}
          <Image
            src="/images/work/sunbox/van-shadow.svg"
            alt=""
            width={352.036}
            height={28.908}
            className="pointer-events-none absolute top-[682.94px] left-[21.01px] h-[28.908px] w-[352.036px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/van.png"
            alt=""
            width={397.124}
            height={219.529}
            className="pointer-events-none absolute top-[480.49px] left-[0.34px] h-[219.529px] w-[397.124px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={188.047}
            height={99.67}
            className="pointer-events-none absolute top-[-25.22px] left-[430.31px] h-[99.67px] w-[188.047px] max-w-none opacity-46 max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={194.977}
            height={103.343}
            className="pointer-events-none absolute top-[643.62px] left-[824.43px] h-[103.343px] w-[194.977px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/spark.svg"
            alt=""
            width={46.76}
            height={48.043}
            className="pointer-events-none absolute top-[-23.63px] left-[1192.86px] h-[48.043px] w-[46.76px] max-w-none rotate-2 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SunboxBrand;

import { asulaBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = asulaBrand;

const AsulaBrand = () => {
  return (
    <>
      <div
        id="asula-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          {/* A faint A mark behind the board's bottom-right corner. */}
          <Image
            src="/images/work/asula/a-mark.svg"
            alt=""
            width={358.582}
            height={327.426}
            className="pointer-events-none absolute top-[486.19px] left-[1098.14px] h-[327.426px] w-[358.582px] max-w-none max-xl:hidden"
          />

          {/* The heading sits at the top and the text lines up with the
              board's bottom edge. */}
          <div className="flex h-full flex-col justify-between pt-[34px] pb-[19.6px] max-xl:h-auto max-xl:items-center max-xl:gap-[30px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#3CE49D]">{titleHighlight}</span>
            </h2>

            <p className="max-w-[454px] text-[35px] leading-[50px] font-medium tracking-[-0.06em] text-white max-sm:text-[24px] max-sm:leading-[1.3]">
              {description}
            </p>
          </div>

          <Image
            src={image}
            alt={imageAlt}
            width={688}
            height={679.5}
            sizes="(max-width: 1279px) 100vw, 688px"
            className="relative mt-[21.4px] h-[679.5px] w-[688px] max-w-none max-xl:mt-0 max-xl:h-auto max-xl:w-full max-xl:max-w-[688px] max-xl:self-center"
          />
        </div>
      </div>
    </>
  );
};

export default AsulaBrand;

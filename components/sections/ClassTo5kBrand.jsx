import { classTo5kBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = classTo5kBrand;

const ClassTo5kBrand = () => {
  return (
    <>
      <div
        id="class-to-5k-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          <div className="relative pt-[34px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-[#0361BB] max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#3A7E32]">{titleHighlight}</span>
            </h2>

            <p className="mt-[214.6px] -ml-[1.67px] max-w-[416px] text-[35px] leading-[52px] font-medium tracking-[-0.06em] text-[#002F5D] max-xl:mx-auto max-xl:mt-[30px] max-xl:max-w-[520px] max-sm:text-[24px] max-sm:leading-[1.4]">
              {description}
            </p>
          </div>

          {/* The shoe and its dashed trail, between the heading and the board. */}
          <Image
            src="/images/work/class-to-5k/shoe-brand.png"
            alt=""
            width={203.602}
            height={181.018}
            className="pointer-events-none absolute top-[130.77px] left-[311.52px] h-[181.018px] w-[203.602px] max-w-none max-xl:hidden"
          />

          {/* The board: logo, type, palette and a page mockup. */}
          <div className="relative mt-[21.43px] w-[688px] max-xl:mt-0 max-xl:w-full max-xl:max-w-[688px] max-xl:self-center">
            <Image
              src={image}
              alt={imageAlt}
              width={688}
              height={679}
              sizes="(max-width: 1279px) 100vw, 688px"
              className="h-auto w-full"
            />
          </div>

          {/* The planet on the board's bottom-right corner. */}
          <Image
            src="/images/work/class-to-5k/planet.png"
            alt=""
            width={107.9}
            height={80.2}
            className="pointer-events-none absolute top-[657.7px] left-[1134.1px] h-[80.2px] w-[107.9px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default ClassTo5kBrand;

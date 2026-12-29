import { smokeyCarterBrand } from "@/config/common";
import Image from "next/image";

const {
  title,
  titleHighlight,
  description,
  image,
  imageAlt,
  products,
  productsAlt,
} = smokeyCarterBrand;

const SmokeyCarterBrand = () => {
  return (
    <>
      <div
        id="smokey-carter-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          {/* Faint flames behind the products and the palette. */}
          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={132.863}
            height={147.397}
            className="pointer-events-none absolute top-[431.06px] left-[328.28px] h-[147.397px] w-[132.863px] max-w-none opacity-10 max-xl:hidden"
          />

          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={177.145}
            height={196.522}
            className="pointer-events-none absolute top-[-82.05px] left-[1158.57px] h-[196.522px] w-[177.145px] max-w-none opacity-10 max-xl:hidden"
          />

          <div className="relative pt-[34px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[450px] text-[65px] leading-[70px] font-extrabold tracking-[-0.04em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#F15723]">{titleHighlight}</span>
            </h2>

            <p className="mt-[30px] max-w-[505px] text-[35px] leading-[50px] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-sm:text-[24px] max-sm:leading-[1.3]">
              {description}
            </p>
          </div>

          {/* The rubs and sauces sit on a board under the text, with a little
              shadow underneath. */}
          <Image
            src="/images/work/smokey-carter/brand-pepper.svg"
            alt=""
            width={52.958}
            height={27.9896}
            className="pointer-events-none absolute top-[634.68px] left-[275.05px] h-[27.9896px] w-[52.958px] max-w-none max-xl:hidden"
          />

          <Image
            src={products}
            alt={productsAlt}
            width={497.162}
            height={296.155}
            sizes="498px"
            className="absolute top-[448.52px] left-[-36.17px] h-[296.155px] w-[497.162px] max-w-none max-xl:hidden"
          />

          {/* The board: logo, type, palette and a page mockup. */}
          <div className="relative mt-[21.4px] w-[688px] max-xl:mt-0 max-xl:w-full max-xl:max-w-[688px] max-xl:self-center">
            <Image
              src={image}
              alt={imageAlt}
              width={688}
              height={679}
              sizes="(max-width: 1279px) 100vw, 688px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SmokeyCarterBrand;

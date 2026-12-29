import { tycoonBrand } from "@/config/common";
import Image from "next/image";

const {
  title,
  titleHighlight,
  description,
  image,
  imageAlt,
  logo,
  logoAlt,
  mockup,
  mockupAlt,
} = tycoonBrand;

const TycoonBrand = () => {
  return (
    <>
      <div
        id="tycoon-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          {/* The heading sits at the top and the text lines up with the
              board's bottom edge. */}
          <div className="flex h-full flex-col justify-between pt-[34px] pb-[5px] max-xl:h-auto max-xl:items-center max-xl:gap-[30px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#B2EE7B]">{titleHighlight}</span>
            </h2>

            <p className="max-w-[416px] text-[35px] leading-[52px] font-medium tracking-[-0.03em] text-white max-sm:text-[24px] max-sm:leading-[1.3]">
              {description}
            </p>
          </div>

          {/* The board, with the logo and the page mockup placed on top of
              their cards. */}
          <div className="relative mt-[21.4px] w-[688px] max-xl:mt-0 max-xl:w-full max-xl:max-w-[688px] max-xl:self-center">
            <Image
              src={image}
              alt={imageAlt}
              width={688}
              height={679.19}
              sizes="(max-width: 1279px) 100vw, 688px"
              className="h-auto w-full"
            />

            <Image
              src={logo}
              alt={logoAlt}
              width={232.16}
              height={52.881}
              className="absolute top-[13.51%] left-[10.67%] h-auto w-[33.74%]"
            />

            <Image
              src={mockup}
              alt={mockupAlt}
              width={276}
              height={276}
              sizes="(max-width: 1279px) 40vw, 276px"
              className="absolute top-[59.36%] left-[59.95%] h-auto w-[40.05%]"
            />
          </div>

          <Image
            src="/images/work/tycoon/brand-scribble.svg"
            alt=""
            width={175.363}
            height={152.342}
            className="pointer-events-none absolute top-[-44.01px] left-[419.18px] h-[152.342px] w-[175.363px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/tycoon/brand-scribble-2.svg"
            alt=""
            width={126.68}
            height={110.05}
            className="pointer-events-none absolute top-[632.95px] left-[913.56px] h-[110.05px] w-[126.68px] max-w-none -scale-x-100 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default TycoonBrand;

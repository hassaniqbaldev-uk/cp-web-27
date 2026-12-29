import { planetGloopBrand } from "@/config/common";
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
} = planetGloopBrand;

const PlanetGloopBrand = () => {
  return (
    <>
      <div
        id="planet-gloop-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          {/* The splats sit behind the board's cards. */}
          <Image
            src="/images/work/planet-gloop/splat-a.png"
            alt=""
            width={193}
            height={188}
            className="pointer-events-none absolute top-[584.62px] left-[418.56px] h-[188px] w-[193px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/splat-c.png"
            alt=""
            width={188}
            height={183.5}
            className="pointer-events-none absolute top-[-60.38px] left-[1102.56px] h-[183.5px] w-[188px] max-w-none max-xl:hidden"
          />

          {/* The heading sits at the top and the text lines up with the
              board's bottom edge. */}
          <div className="relative flex h-full flex-col justify-between pt-[34px] pb-[5px] max-xl:h-auto max-xl:items-center max-xl:gap-[30px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#7ED957]">{titleHighlight}</span>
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
              width={200.92}
              height={137.74}
              className="absolute top-[7.26%] left-[12.94%] h-auto w-[29.2%]"
            />

            <Image
              src={mockup}
              alt={mockupAlt}
              width={276}
              height={276}
              sizes="(max-width: 1279px) 40vw, 276px"
              className="absolute top-[59.36%] left-[59.88%] h-auto w-[40.05%]"
            />
          </div>

          <Image
            src="/images/work/planet-gloop/star.png"
            alt=""
            width={160}
            height={107}
            className="pointer-events-none absolute top-[216.62px] left-[-15.44px] h-[107px] w-[160px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-pink.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[693.62px] left-[1195.56px] h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default PlanetGloopBrand;

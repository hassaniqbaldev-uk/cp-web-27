import { driveUkBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt, car, carAlt } =
  driveUkBrand;

const DriveUkBrand = () => {
  return (
    <>
      <div
        id="drive-uk-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          {/* A star behind the board's bottom-left corner. */}
          <Image
            src="/images/work/drive-uk/star-brand-1.svg"
            alt=""
            width={160.69}
            height={165.66}
            className="pointer-events-none absolute top-[416.67px] left-[402.73px] h-[165.66px] w-[160.69px] max-w-none max-xl:hidden"
          />

          <div className="relative pt-[34.06px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#D52027]">{titleHighlight}</span>
            </h2>

            <p className="mt-[30px] max-w-[432px] text-[35px] leading-[50px] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-xl:max-w-[520px] max-sm:text-[24px] max-sm:leading-[1.4]">
              {description}
            </p>
          </div>

          {/* The board: logo, type, palette and a page mockup. */}
          <div className="relative mt-[21.42px] w-[688px] max-xl:mt-0 max-xl:w-full max-xl:max-w-[688px] max-xl:self-center">
            <Image
              src={image}
              alt={imageAlt}
              width={688}
              height={679.2}
              sizes="(max-width: 1279px) 100vw, 688px"
              className="h-auto w-full"
            />
          </div>

          {/* The car in the new livery, under the text. */}
          <Image
            src={car}
            alt={carAlt}
            width={573.86}
            height={201.33}
            sizes="(max-width: 1279px) 100vw, 574px"
            className="absolute top-[486.62px] left-[-67px] h-[201.33px] w-[573.86px] max-w-none max-xl:static max-xl:order-last max-xl:h-auto max-xl:w-full max-xl:max-w-[573.86px]"
          />
        </div>
      </div>
    </>
  );
};

export default DriveUkBrand;

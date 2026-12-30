import { cadVisualsBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = cadVisualsBrand;

const CadVisualsBrand = () => {
  return (
    <>
      <div
        id="cad-visuals-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          <div className="relative pt-[34px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#397CF9]">{titleHighlight}</span>
            </h2>

            <p className="mt-[30px] max-w-[445px] text-[35px] leading-[50px] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-xl:max-w-[520px] max-sm:text-[24px] max-sm:leading-[1.4]">
              {description}
            </p>
          </div>

          {/* The 3D logo mark under the text. */}
          <Image
            src="/images/work/3d-cad-visuals/logo-3d.png"
            alt=""
            width={175.223}
            height={180.167}
            className="pointer-events-none absolute top-[516.13px] left-[0.34px] h-[180.167px] w-[175.223px] max-w-none max-xl:hidden"
          />

          {/* A faded outline of the logo mark at the panel's right edge. */}
          <Image
            src="/images/work/3d-cad-visuals/mark-right.svg"
            alt=""
            width={179.219}
            height={217.624}
            className="pointer-events-none absolute top-[563.74px] left-[1142.34px] h-[217.624px] w-[179.219px] max-w-none -scale-x-100 max-xl:hidden"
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

export default CadVisualsBrand;

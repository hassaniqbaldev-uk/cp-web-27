import { amnisBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = amnisBrand;

const AmnisBrand = () => {
  return (
    <>
      <div
        id="amnis-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          {/* The heading sits at the top and the description near the bottom. */}
          <div className="relative pt-[34px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[414px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#FBBD10]">{titleHighlight}</span>
            </h2>

            <p className="mt-[228.5px] max-w-[416px] text-[35px] leading-[52px] font-medium tracking-[-0.03em] text-white max-xl:mx-auto max-xl:mt-[30px] max-xl:max-w-[520px] max-sm:text-[24px] max-sm:leading-[1.4]">
              {description}
            </p>
          </div>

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

export default AmnisBrand;

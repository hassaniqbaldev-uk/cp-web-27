import { casaBotanicaBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } =
  casaBotanicaBrand;

const CasaBotanicaBrand = () => {
  return (
    <>
      <div
        id="casa-botanica-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          <div className="flex h-full flex-col justify-between pt-[33px] pb-[35px] max-xl:h-auto max-xl:items-center max-xl:gap-[30px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[450px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#ffd693]">{titleHighlight}</span>
            </h2>

            <p className="max-w-[424px] text-[35px] leading-[1.3] font-medium tracking-[-0.06em] text-white max-sm:text-[24px]">
              {description}
            </p>
          </div>

          <Image
            src={image}
            alt={imageAlt}
            width={688}
            height={679}
            sizes="(max-width: 1279px) 100vw, 688px"
            className="mt-[21px] h-[679px] w-[688px] max-w-none max-xl:mt-0 max-xl:h-auto max-xl:w-full max-xl:max-w-[688px] max-xl:self-center"
          />
        </div>
      </div>
    </>
  );
};

export default CasaBotanicaBrand;

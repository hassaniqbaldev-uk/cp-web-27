import { cadVisualsCta } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import ScrollBackButton from "../ui/ScrollBackButton";

const {
  title,
  titleHighlight,
  description,
  ctaLabel,
  ctaHref,
  image,
  imageAlt,
  scrollBackLabel,
} = cadVisualsCta;

const CadVisualsCta = () => {
  return (
    <>
      <div
        id="cad-visuals-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          <div className="relative z-10 w-[493px] pt-[19.5px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="max-w-[493px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#397CF9]">{titleHighlight}</span>
            </h2>

            <p className="mt-[27.1px] max-w-[493px] text-[35px] leading-[normal] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-sm:text-[24px]">
              {description}
            </p>

            <div className="mt-[87px] flex max-xl:mt-[40px] max-xl:justify-center">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase"
              >
                {ctaLabel}
              </Button>
            </div>
          </div>

          <div className="absolute top-[512px] left-0 z-10 max-xl:hidden">
            <ScrollBackButton label={scrollBackLabel} />
          </div>

          {/* A grey placeholder shows until the image is added. */}
          <div
            role={image ? undefined : "img"}
            aria-label={image ? undefined : imageAlt}
            className="absolute top-0 right-0 h-full w-[624.27px] overflow-hidden rounded-[20px] bg-[#d9d9d9] max-xl:relative max-xl:inset-auto max-xl:mt-[90px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[70px]"
          >
            {image && (
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1279px) 100vw, 624px"
                className="object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CadVisualsCta;

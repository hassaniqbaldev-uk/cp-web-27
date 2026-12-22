import { casaBotanicaCta } from "@/config/common";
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
} = casaBotanicaCta;

const CasaBotanicaCta = () => {
  return (
    <>
      <div
        id="casa-botanica-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          <div className="relative z-10 w-[493px] pt-[20px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#ffd693]">{titleHighlight}</span>
            </h2>

            <p className="mt-[27px] text-[35px] leading-[normal] font-medium tracking-[-0.06em] text-white max-sm:text-[24px]">
              {description}
            </p>

            <div className="mt-[40px] -ml-[2px] flex max-xl:ml-0 max-xl:justify-center">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase"
              >
                {ctaLabel}
              </Button>
            </div>
          </div>

          <div className="absolute top-[494px] left-[-5px] z-10 max-xl:hidden">
            <ScrollBackButton label={scrollBackLabel} />
          </div>

          <Image
            src="/images/work/casa-botanica/villa-palm-leaf.png"
            alt=""
            width={318}
            height={318}
            className="pointer-events-none absolute top-[376px] left-[369px] h-[318px] w-[318px] max-w-none -scale-x-100 max-xl:hidden"
          />

          <div className="absolute top-0 right-0 h-full w-[624px] overflow-hidden rounded-[20px] bg-[#d9d9d9] max-xl:relative max-xl:inset-auto max-xl:mt-[50px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[40px]">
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

export default CasaBotanicaCta;

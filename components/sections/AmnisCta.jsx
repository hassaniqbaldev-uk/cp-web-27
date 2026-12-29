import { amnisCta } from "@/config/common";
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
} = amnisCta;

const AmnisCta = () => {
  return (
    <>
      <div
        id="amnis-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* A yellow ring behind the image's bottom-left corner. */}
          <div className="pointer-events-none absolute top-[399.06px] left-[401.68px] flex size-[321.18px] items-center justify-center max-xl:hidden">
            <Image
              src="/images/work/amnis/ring-cta.svg"
              alt=""
              width={321.18}
              height={321.18}
              className="h-[321.18px] w-[321.18px] max-w-none -scale-y-100 -rotate-90"
            />
          </div>

          <div className="relative z-10 -mt-[6px] w-[442px] max-xl:mt-0 max-xl:w-full max-xl:text-center">
            <h2 className="max-w-[346px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#FBBD10]">{titleHighlight}</span>
            </h2>

            <p className="mt-[30px] max-w-[442px] text-[35px] leading-[normal] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-sm:text-[24px]">
              {description}
            </p>

            <div className="mt-[36.3px] flex max-xl:mt-[40px] max-xl:justify-center">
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

          <div className="absolute top-0 right-0 h-full w-[624.27px] overflow-hidden rounded-[20px] max-xl:relative max-xl:inset-auto max-xl:mt-[90px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[70px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1279px) 100vw, 624px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AmnisCta;

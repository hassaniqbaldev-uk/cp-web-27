import { classTo5kCta } from "@/config/common";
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
} = classTo5kCta;

const ClassTo5kCta = () => {
  return (
    <>
      <div
        id="class-to-5k-cta"
        className="relative flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          <div className="relative z-10 w-[496px] pt-[19.5px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="max-w-[496px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-[#0A72CC] max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#3A7E32]">{titleHighlight}</span>
            </h2>

            <p className="mt-[50px] max-w-[451px] text-[35px] leading-[52px] font-medium tracking-[-0.06em] text-[#002F5D] max-xl:mx-auto max-sm:text-[24px] max-sm:leading-[1.4]">
              {description}
            </p>

            <div className="mt-[43px] flex max-xl:mt-[40px] max-xl:justify-center">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-[#0A72CC] px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-white uppercase"
              >
                {ctaLabel}
              </Button>
            </div>
          </div>

          <div className="absolute top-[511.9px] left-[-9.5px] z-10 max-xl:hidden">
            <ScrollBackButton
              label={scrollBackLabel}
              ringSrc="/icons/scroll-to-back-ring-blue.svg"
              arrowSrc="/icons/arrow-scroll-to-back-blue.svg"
              circleClassName="bg-[#0A72CC]/10 group-hover:bg-[#0A72CC]/20"
            />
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

          {/* The shoe and its dashed trail over the image's bottom-left
              corner, and the planet on its top-right corner. */}
          <Image
            src="/images/work/class-to-5k/shoe-cta.png"
            alt=""
            width={303.2}
            height={269.6}
            className="pointer-events-none absolute top-[401.8px] left-[275.6px] z-10 h-[269.6px] w-[303.2px] max-w-none max-xl:hidden"
          />
          <Image
            src="/images/work/class-to-5k/planet.png"
            alt=""
            width={134.8}
            height={100.2}
            className="pointer-events-none absolute top-[-23.7px] left-[1112.1px] z-10 h-[100.2px] w-[134.8px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default ClassTo5kCta;

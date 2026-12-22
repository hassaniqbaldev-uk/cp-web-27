import { sunboxCta } from "@/config/common";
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
} = sunboxCta;

const SunboxCta = () => {
  return (
    <>
      <div
        id="sunbox-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* The hero's teal glow, mirrored and pinned to the screen's bottom-right
              corner so it never stops in a hard line on wider or taller screens. */}
          <Image
            src="/images/work/sunbox/glow.png"
            alt=""
            width={1440}
            height={980}
            className="pointer-events-none absolute right-[calc((1203px-100vw/var(--panels-zoom,1))/2)] bottom-[calc(-93.62px-(100lvh/var(--panels-zoom,1)-980px)/2)] h-[980px] w-auto max-w-none -scale-x-100 max-xl:hidden"
          />

          <div className="relative z-10 w-[520px] pt-[20px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#70B4C4]">{titleHighlight}</span>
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

          {/* The laptop and tyre sit on the card's bottom edge. */}
          <div className="absolute top-0 right-0 h-full w-[624.27px] overflow-hidden rounded-[20px] bg-[url(/images/work/sunbox/cta-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:relative max-xl:inset-auto max-xl:mt-[90px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[70px]">
            <Image
              src={image}
              alt={imageAlt}
              width={623.55}
              height={623.03}
              sizes="(max-width: 1279px) 100vw, 624px"
              className="absolute top-[13.71%] left-[0.02%] h-auto w-[99.89%] max-w-none rounded-[20px]"
            />
          </div>

          <Image
            src="/images/work/sunbox/cta-van-shadow.svg"
            alt=""
            width={374.191}
            height={29.372}
            className="pointer-events-none absolute top-[713px] left-[276.6px] z-10 h-[29.372px] w-[374.191px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/van.png"
            alt=""
            width={406.86}
            height={224.89}
            className="pointer-events-none absolute top-[503.82px] left-[262.32px] z-10 h-[224.89px] w-[406.86px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={263}
            height={139.5}
            className="pointer-events-none absolute top-[-40.81px] left-[1031.83px] h-[139.5px] w-[263px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={225.6}
            height={119.6}
            className="pointer-events-none absolute top-[570.79px] left-[752.86px] h-[119.6px] w-[225.6px] max-w-none opacity-50 max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/spark-orange.svg"
            alt=""
            width={57.204}
            height={58.828}
            className="pointer-events-none absolute top-[77.61px] left-[619.66px] h-[58.828px] w-[57.204px] max-w-none -scale-x-100 max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/spark-lg.svg"
            alt=""
            width={57.204}
            height={58.828}
            className="pointer-events-none absolute top-[700.61px] left-[1198.63px] h-[58.828px] w-[57.204px] max-w-none -scale-y-100 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SunboxCta;

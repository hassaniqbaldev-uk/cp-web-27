import { tycoonCta } from "@/config/common";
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
} = tycoonCta;

const TycoonCta = () => {
  return (
    <>
      <div
        id="tycoon-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* The diagonal lines are pinned to the screen's bottom-right corner
              so they never stop in a hard line on wider or taller screens. */}
          <Image
            src="/images/work/tycoon/cta-lines.png"
            alt=""
            width={1218}
            height={980}
            className="pointer-events-none absolute right-[calc((1203px-100vw/var(--panels-zoom,1))/2)] bottom-[calc(-93.38px-(100lvh/var(--panels-zoom,1)-980px)/2)] h-[980px] w-auto max-w-none max-xl:hidden"
          />

          <div className="relative z-10 w-[442px] max-xl:w-full max-xl:text-center">
            <h2 className="max-w-[427px] text-[65px] leading-[67px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#B2EE7B]">{titleHighlight}</span>
            </h2>

            <p className="mt-[25px] max-w-[442px] text-[30px] leading-[normal] font-medium tracking-[-0.06em] text-white max-xl:max-w-none max-sm:text-[24px]">
              {description}
            </p>

            <div className="mt-[45px] flex max-xl:mt-[40px] max-xl:justify-center">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase"
              >
                {ctaLabel}
              </Button>
            </div>
          </div>

          <div className="absolute top-[516px] left-[4px] z-10 max-xl:hidden">
            <ScrollBackButton label={scrollBackLabel} />
          </div>

          <div className="absolute top-0 right-0 h-full w-[624.27px] overflow-hidden rounded-[20px] bg-[#D9D9D9] max-xl:relative max-xl:inset-auto max-xl:mt-[90px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[70px]">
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

          <Image
            src="/images/work/tycoon/cta-scribble.svg"
            alt=""
            width={336.23}
            height={292.092}
            className="pointer-events-none absolute top-[466.38px] left-[937.42px] z-10 h-[292.092px] w-[336.23px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default TycoonCta;

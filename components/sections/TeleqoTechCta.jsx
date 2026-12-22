import { teleqoTechCta } from "@/config/common";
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
} = teleqoTechCta;

const TeleqoTechCta = () => {
  return (
    <>
      <div
        id="teleqo-tech-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* The hero's glow, mirrored and pinned to the screen's bottom-right
              corner so it never stops in a hard line on wider or taller screens. */}
          <Image
            src="/images/work/teleqo-tech/hero-glow.png"
            alt=""
            width={1440}
            height={980}
            className="pointer-events-none absolute right-[calc((1203px-100vw/var(--panels-zoom,1))/2)] bottom-[calc(-93.62px-(100lvh/var(--panels-zoom,1)-980px)/2)] h-[980px] w-auto max-w-none -scale-x-100 max-xl:hidden"
          />

          <div className="relative z-10 w-[493px] pt-[20px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#A28458]">{titleHighlight}</span>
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

          {/* The T emblem overlaps the image's left edge. */}
          <Image
            src="/images/work/teleqo-tech/t-emblem-2x.png"
            alt=""
            width={244.473}
            height={286.832}
            className="pointer-events-none absolute z-10 max-w-none max-xl:hidden"
            style={{
              top: 364.62,
              left: 415.78,
              width: 244.473,
              height: 286.832,
            }}
          />
        </div>
      </div>
    </>
  );
};

export default TeleqoTechCta;

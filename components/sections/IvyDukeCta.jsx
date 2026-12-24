import { ivyDukeCta } from "@/config/common";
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
} = ivyDukeCta;

const IvyDukeCta = () => {
  return (
    <>
      <div
        id="ivy-duke-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* The hero's glow, mirrored and pinned to the screen's bottom-right
              corner so it never stops in a hard line on wider or taller screens. */}
          <Image
            src="/images/work/ivy-duke/hero-glow.png"
            alt=""
            width={1440}
            height={980}
            className="pointer-events-none absolute right-[calc((1203px-100vw/var(--panels-zoom,1))/2)] bottom-[calc(-93.62px-(100lvh/var(--panels-zoom,1)-980px)/2)] h-[980px] w-auto max-w-none -scale-x-100 max-xl:hidden"
          />

          <div className="relative z-10 w-[520px] pt-[20px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#C5CC9E]">{titleHighlight}</span>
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

          {/* The dog bed sits a little wider than the card, as in the design. */}
          <div className="absolute top-0 right-0 h-full w-[624px] rounded-[20px] bg-[linear-gradient(180deg,#fff_-29.17%,#889061_100%)] max-xl:relative max-xl:inset-auto max-xl:mt-[90px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[70px]">
            <Image
              src={image}
              alt={imageAlt}
              width={695.5}
              height={630.5}
              sizes="(max-width: 1279px) 112vw, 696px"
              className="absolute top-[11.785%] left-[-5.716%] h-auto w-[111.43%] max-w-none"
            />
          </div>

          <Image
            src="/images/work/ivy-duke/vine.png"
            alt=""
            width={132}
            height={87}
            className="pointer-events-none absolute top-[-40.4px] left-[1111.6px] h-[87px] w-[132px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/ivy-duke/vine.png"
            alt=""
            width={132}
            height={87}
            className="pointer-events-none absolute top-[627.6px] left-[457.6px] h-[87px] w-[132px] max-w-none -scale-y-100 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default IvyDukeCta;

import { driveUkCta } from "@/config/common";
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
} = driveUkCta;

const DriveUkCta = () => {
  return (
    <>
      <div
        id="drive-uk-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* The red glow is pinned to the screen's bottom-right corner so it
              never stops in a hard line on wider or taller screens. */}
          <Image
            src="/images/work/drive-uk/cta-glow.png"
            alt=""
            width={1440}
            height={980}
            className="pointer-events-none absolute right-[calc((1203px-100vw/var(--panels-zoom,1))/2)] bottom-[calc(-93.38px-(100lvh/var(--panels-zoom,1)-980px)/2)] h-[980px] w-auto max-w-none max-xl:hidden"
          />

          <div className="relative z-10 w-[516px] pt-[19.5px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
            <h2 className="max-w-[497px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#D41F26]">{titleHighlight}</span>
            </h2>

            <p className="mt-[27px] max-w-[516px] text-[35px] leading-[normal] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-sm:text-[24px]">
              {description}
            </p>

            <div className="mt-[47px] flex max-xl:mt-[40px] max-xl:justify-center">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase"
              >
                {ctaLabel}
              </Button>
            </div>
          </div>

          <div className="absolute top-[489.88px] left-[-9.45px] z-10 max-xl:hidden">
            <ScrollBackButton label={scrollBackLabel} />
          </div>

          {/* A star behind the image's bottom-left corner. */}
          <Image
            src="/images/work/drive-uk/star-cta-1.svg"
            alt=""
            width={248.68}
            height={255.18}
            className="pointer-events-none absolute top-[461.39px] left-[364.61px] h-[255.18px] w-[248.68px] max-w-none max-xl:hidden"
          />

          <div className="absolute top-0 right-0 h-full w-[624.27px] overflow-hidden rounded-[20px] bg-white max-xl:relative max-xl:inset-auto max-xl:mt-[90px] max-xl:aspect-[624/720] max-xl:h-auto max-xl:w-full max-sm:mt-[70px]">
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

export default DriveUkCta;

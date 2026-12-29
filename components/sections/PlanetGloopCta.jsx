import { planetGloopCta } from "@/config/common";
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
} = planetGloopCta;

const PlanetGloopCta = () => {
  return (
    <>
      <div
        id="planet-gloop-cta"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* A slime splat peeking out from behind the image's left edge. */}
          <Image
            src="/images/work/planet-gloop/splat-cta.png"
            alt=""
            width={249.5}
            height={301}
            className="pointer-events-none absolute top-[419.62px] left-[438.56px] h-[301px] w-[249.5px] max-w-none max-xl:hidden"
          />

          <div className="relative z-10 w-[461px] max-xl:w-full max-xl:text-center">
            <h2 className="max-w-[461px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#7ED957]">{titleHighlight}</span>
            </h2>

            <p className="mt-[22px] max-w-[442px] text-[35px] leading-[46px] font-medium tracking-[-0.06em] text-white max-xl:mx-auto max-sm:text-[24px] max-sm:leading-[1.3]">
              {description}
            </p>

            <div className="mt-[35px] flex max-xl:mt-[40px] max-xl:justify-center">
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
            src="/images/work/planet-gloop/star-tilted.png"
            alt=""
            width={140.45}
            height={122.67}
            className="pointer-events-none absolute top-[-29.38px] left-[484.56px] z-10 h-[122.67px] w-[140.45px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-small.svg"
            alt=""
            width={19.1445}
            height={20.8849}
            className="pointer-events-none absolute top-[324.62px] left-[535.56px] z-10 h-[20.8849px] w-[19.1445px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-results.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[356.62px] left-[501.56px] z-10 h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default PlanetGloopCta;

import { planetGloopFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = planetGloopFeature;

const PlanetGloopFeature = () => {
  return (
    <>
      <div
        id="planet-gloop-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The splat peeks out from behind the card's top-left corner, so it
            sits outside the clipped card and before it. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <Image
            src="/images/work/planet-gloop/splat-b.png"
            alt=""
            width={125}
            height={151}
            className="pointer-events-none absolute top-[-51.38px] left-[-62.44px] h-[151px] w-[125px] max-w-none max-xl:hidden"
          />

          <div className="relative h-full overflow-hidden rounded-[20px] bg-[url(/images/work/planet-gloop/feature-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:flex max-xl:flex-col max-xl:bg-[linear-gradient(153deg,#fff_25%,#ce3aa4_95%)]">
            {/* Soft planet rings behind the laptop. */}
            <Image
              src="/images/work/planet-gloop/planet-glow.png"
              alt=""
              width={537.73}
              height={546.16}
              className="pointer-events-none absolute top-[-32.18px] left-[322.45px] h-[546.16px] w-[537.73px] max-w-none mix-blend-soft-light max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={717.77}
              height={709.78}
              sizes="(max-width: 1279px) 100vw, 718px"
              className="absolute top-[10.46px] right-0 h-[709.78px] w-[717.77px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[718px] max-xl:self-end"
            />

            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[260px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin border fades out from the top-left corner, and
                  the name sits on the card's bottom edge. */}
              <figure className="mt-[46.5px] -ml-[2px] flex h-[418px] w-[439px] flex-col gap-[30px] rounded-[20px] bg-white bg-[url(/images/work/planet-gloop/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[329px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-[#021D32]">
                    <Image
                      src="/images/work/planet-gloop/logo.png"
                      alt=""
                      width={42.9}
                      height={29.41}
                    />
                  </div>

                  <div className="text-[18px] leading-[normal] tracking-[-0.02em] whitespace-nowrap text-black max-sm:whitespace-normal">
                    {name && <p className="text-[22px] font-bold">{name}</p>}
                    <p>{role}</p>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>

          <Image
            src="/images/work/planet-gloop/star.png"
            alt=""
            width={160}
            height={107}
            className="pointer-events-none absolute top-[41.62px] left-[1093.56px] h-[107px] w-[160px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-pink.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[137.62px] left-[1125.56px] h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/sparkle-pink.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[711.62px] left-[-38.44px] h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default PlanetGloopFeature;

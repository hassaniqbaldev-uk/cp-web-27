import { sunboxFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = sunboxFeature;

const SunboxFeature = () => {
  return (
    <>
      <div
        id="sunbox-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* Two clouds drift over the card's edges, so they sit outside the
            clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[url(/images/work/sunbox/feature-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:flex max-xl:flex-col max-xl:bg-[linear-gradient(146deg,#fff_20%,#71b4c4_95%)]">
            <Image
              src={image}
              alt={imageAlt}
              width={689.957}
              height={720.238}
              sizes="(max-width: 1279px) 100vw, 690px"
              className="absolute top-0 right-0 h-full w-[689.957px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[690px] max-xl:self-end"
            />

            {/* Soft clouds over the top of the laptop, fading in from the left. */}
            <Image
              src="/images/work/sunbox/feature-clouds.png"
              alt=""
              width={689.957}
              height={360.689}
              className="pointer-events-none absolute top-0 right-0 h-[360.689px] w-[689.957px] max-w-none rounded-[20px] [mask-image:linear-gradient(to_right,transparent,#000)] mix-blend-soft-light max-xl:hidden"
            />

            <Image
              src="/images/work/sunbox/cloud.png"
              alt=""
              width={177.987}
              height={94.338}
              className="pointer-events-none absolute top-[429.35px] left-[554.51px] h-[94.338px] w-[177.987px] max-w-none max-xl:hidden"
            />

            <Image
              src="/images/work/sunbox/spark-lg.svg"
              alt=""
              width={57.204}
              height={58.828}
              className="pointer-events-none absolute top-[89.59px] left-[526.22px] h-[58.828px] w-[57.204px] max-w-none -scale-y-100 rotate-178 max-xl:hidden"
            />

            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[345px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin teal border fades out from the top-left corner. */}
              <figure className="mt-[47px] -ml-[2px] h-[418px] w-[439px] rounded-[20px] bg-white bg-[url(/images/work/sunbox/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[316px] text-[25px] leading-[33px] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-[30px] flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-[#021D32]">
                    <Image
                      src="/images/work/sunbox/logo-small.png"
                      alt=""
                      width={68}
                      height={53}
                      className="h-[26px] w-auto"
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
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={258.491}
            height={137.008}
            className="pointer-events-none absolute top-[3.89px] left-[1024.17px] h-[137.008px] w-[258.491px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/sunbox/cloud.png"
            alt=""
            width={217.801}
            height={115.441}
            className="pointer-events-none absolute top-[652.96px] left-[-80.5px] h-[115.441px] w-[217.801px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SunboxFeature;

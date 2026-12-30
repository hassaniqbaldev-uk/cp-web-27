import { asulaFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = asulaFeature;

const AsulaFeature = () => {
  return (
    <>
      <div
        id="asula-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The faint A mark peeks out from behind the card's bottom-left
            corner, so it sits outside the clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <Image
            src="/images/work/asula/a-mark.svg"
            alt=""
            width={358.582}
            height={327.426}
            className="pointer-events-none absolute top-[486.19px] left-[-172.1px] h-[327.426px] w-[358.582px] max-w-none max-xl:hidden"
          />

          <div className="relative h-full overflow-hidden rounded-[20px] bg-[url(/images/work/asula/feature-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:flex max-xl:flex-col max-xl:bg-[linear-gradient(153deg,#fff_25%,#24af75_95%)]">
            {/* A brighter A mark, turned on its side, behind the laptop. */}
            <div className="pointer-events-none absolute top-[23.25px] left-[921.15px] flex h-[308.813px] w-[281.987px] items-center justify-center max-xl:hidden">
              <Image
                src="/images/work/asula/a-mark-bright.svg"
                alt=""
                width={308.813}
                height={281.985}
                className="h-[281.985px] w-[308.813px] max-w-none flex-none -rotate-90"
              />
            </div>

            <Image
              src={image}
              alt={imageAlt}
              width={689.957}
              height={720.238}
              sizes="(max-width: 1279px) 100vw, 690px"
              className="absolute top-0 right-0 h-full w-[689.957px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[690px] max-xl:self-end"
            />

            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[367px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin border fades out from the top-left corner, and
                  the name sits on the card's bottom edge. */}
              <figure className="mt-[46.5px] -ml-[2px] flex h-[418px] w-[439px] flex-col gap-[30px] rounded-[20px] bg-white bg-[url(/images/work/asula/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[316px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-[#021D32]">
                    <Image
                      src="/images/work/asula/logo-small.svg"
                      alt=""
                      width={30.696}
                      height={28.029}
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
        </div>
      </div>
    </>
  );
};

export default AsulaFeature;

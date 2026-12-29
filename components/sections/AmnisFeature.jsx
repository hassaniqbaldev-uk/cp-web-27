import { amnisFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = amnisFeature;

const AmnisFeature = () => {
  return (
    <>
      <div
        id="amnis-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[url(/images/work/amnis/feature-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:flex max-xl:flex-col max-xl:bg-[linear-gradient(150deg,#fff_10%,#683e91_100%)]">
            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[320px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin border fades out from the top-left corner, and
                  the name sits on the card's bottom edge. */}
              <figure className="mt-[46.5px] -ml-[2px] flex h-[418px] w-[439px] flex-col gap-[30px] rounded-[20px] bg-white bg-[url(/images/work/amnis/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[329px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="relative size-[58.34px] shrink-0 rounded-full bg-[#52366D]">
                    <Image
                      src="/images/work/amnis/avatar-logo.png"
                      alt=""
                      width={42.699}
                      height={12.383}
                      className="absolute top-[22.96px] left-[7.82px] h-[12.383px] w-[42.699px]"
                    />
                  </div>

                  <div className="text-[18px] leading-[normal] tracking-[-0.02em] whitespace-nowrap text-black max-sm:whitespace-normal">
                    <p className="text-[22px] font-bold">{name}</p>
                    <p>{role}</p>
                  </div>
                </figcaption>
              </figure>
            </div>

            {/* Soft white rings behind the laptop. */}
            <div className="pointer-events-none absolute top-0 left-[690.38px] h-[236.518px] w-[473.035px] max-xl:hidden">
              <Image
                src="/images/work/amnis/ring-feature-a.svg"
                alt=""
                width={549.035}
                height={274.518}
                className="absolute top-0 left-[-8.03%] h-[116.07%] w-[116.06%] max-w-none"
              />
            </div>

            <div className="pointer-events-none absolute top-[483.72px] left-[438.38px] h-[236.518px] w-[473.035px] -scale-y-100 max-xl:hidden">
              <Image
                src="/images/work/amnis/ring-feature-b.svg"
                alt=""
                width={549.035}
                height={274.518}
                className="absolute top-0 left-[-8.03%] h-[116.07%] w-[116.06%] max-w-none"
              />
            </div>

            <Image
              src={image}
              alt={imageAlt}
              width={696}
              height={720}
              sizes="(max-width: 1279px) 100vw, 697px"
              className="absolute top-0 right-0 h-full w-[696.27px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[696px] max-xl:self-end"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AmnisFeature;

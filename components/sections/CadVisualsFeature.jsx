import { cadVisualsFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = cadVisualsFeature;

const CadVisualsFeature = () => {
  return (
    <>
      <div
        id="cad-visuals-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(120.21deg,#fff_21.723%,#397cf9_79.627%)] max-xl:flex max-xl:flex-col">
            {/* A faded outline of the logo mark in the card's top-right corner. */}
            <Image
              src="/images/work/3d-cad-visuals/feature-mark-top.svg"
              alt=""
              width={181.414}
              height={220.29}
              className="pointer-events-none absolute top-[44.03px] right-0 h-[220.29px] w-[181.414px] max-w-none -scale-x-100 max-xl:hidden"
            />

            <div className="relative z-10 pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[350px] text-[55px] leading-[60px] font-extrabold tracking-[-0.04em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The 1px border fades from blue at the top-left to clear. */}
              <figure className="mt-[46.5px] -ml-[1.87px] w-[438.926px] rounded-[20px] bg-[linear-gradient(139deg,#397CF9_0%,#397CF900_83%)] p-px max-xl:mx-auto max-sm:mt-[30px] max-sm:w-full">
                <div className="flex h-[415.979px] flex-col rounded-[19px] bg-white px-[49px] pt-[49px] pb-[49px] max-xl:h-auto max-sm:px-[23px] max-sm:py-[39px]">
                  <blockquote className="max-w-[316px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                    {quote}
                  </blockquote>

                  <figcaption className="mt-auto max-xl:mt-[40px]">
                    <div className="h-px w-[340.336px] max-w-full bg-black/20" />

                    <div className="mt-[31.19px] flex items-center gap-[20px]">
                      <div className="relative size-[58.34px] shrink-0 rounded-full bg-[#397CF9]">
                        <Image
                          src="/images/work/3d-cad-visuals/avatar-mark.svg"
                          alt=""
                          width={26.18}
                          height={31.79}
                          className="absolute top-[13.27px] left-[19.03px] h-[31.79px] w-[26.18px] max-w-none"
                        />
                      </div>

                      <div className="text-[18px] leading-[normal] tracking-[-0.02em] text-black">
                        {name && (
                          <p className="text-[22px] font-bold">{name}</p>
                        )}
                        <p>{role}</p>
                      </div>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </div>

            <Image
              src={image}
              alt={imageAlt}
              width={690}
              height={720}
              sizes="(max-width: 1279px) 100vw, 690px"
              className="absolute top-0 right-0 h-[720.238px] w-[689.957px] max-w-none rounded-[20px] object-cover max-xl:static max-xl:order-last max-xl:mt-[20px] max-xl:aspect-[690/720] max-xl:h-auto max-xl:w-full max-xl:max-w-[690px] max-xl:self-end"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CadVisualsFeature;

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
            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[420px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <figure className="mt-[46.5px] -ml-[2px] flex h-[418px] w-[424px] flex-col gap-[30px] rounded-[20px] bg-white px-[50px] pt-[67px] pb-[50px] max-xl:mx-auto max-xl:h-auto max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[323px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-auto text-[18px] leading-[normal] tracking-[-0.02em] text-black">
                  <p className="font-bold">{name}</p>
                  <p className="mt-[3px]">{role}</p>
                </figcaption>
              </figure>
            </div>

            {/* A grey placeholder shows until the image is added. */}
            {image ? (
              <Image
                src={image}
                alt={imageAlt}
                width={675}
                height={677}
                sizes="(max-width: 1279px) 100vw, 676px"
                className="absolute top-[43.24px] right-0 h-[677px] w-[675.27px] max-w-none rounded-[20px] object-cover max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[675px] max-xl:self-end"
              />
            ) : (
              <div
                role="img"
                aria-label={imageAlt}
                className="absolute top-[43.24px] right-0 h-[677px] w-[675.27px] rounded-[20px] bg-[#d9d9d9] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:aspect-[675/677] max-xl:h-auto max-xl:w-full max-xl:max-w-[675px] max-xl:self-end"
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CadVisualsFeature;

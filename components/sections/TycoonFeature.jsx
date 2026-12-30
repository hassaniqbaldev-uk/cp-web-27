import { tycoonFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = tycoonFeature;

const TycoonFeature = () => {
  return (
    <>
      <div
        id="tycoon-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The scribble pokes out past the card's top-left corner, so it sits
            outside the clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[url(/images/work/tycoon/feature-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:flex max-xl:flex-col max-xl:bg-[linear-gradient(153deg,#fff_25%,#b2ee7c_95%)]">
            {/* Faint diagonal lines behind the laptop. */}
            <Image
              src="/images/work/tycoon/feature-lines.png"
              alt=""
              width={967.316}
              height={720.238}
              className="pointer-events-none absolute top-0 right-0 h-[720.238px] w-[967.316px] max-w-none max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={685.898}
              height={720.238}
              sizes="(max-width: 1279px) 100vw, 686px"
              className="absolute top-0 right-0 h-full w-[685.898px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[686px] max-xl:self-end"
            />

            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[220px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin border fades out from the top-left corner, and
                  the name sits on the card's bottom edge. */}
              <figure className="mt-[46.5px] -ml-[2px] flex h-[418px] w-[439px] flex-col gap-[30px] rounded-[20px] bg-white bg-[url(/images/work/tycoon/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[329px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-[#021D32]">
                    <Image
                      src="/images/work/tycoon/logo-small.png"
                      alt=""
                      width={36.792}
                      height={42.934}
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
            src="/images/work/tycoon/brand-scribble.svg"
            alt=""
            width={175.363}
            height={152.342}
            className="pointer-events-none absolute top-[-50.76px] left-[-92.56px] h-[152.342px] w-[175.363px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default TycoonFeature;

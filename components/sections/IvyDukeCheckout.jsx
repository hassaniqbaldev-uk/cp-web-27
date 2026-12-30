import { ivyDukeCheckout } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = ivyDukeCheckout;

const IvyDukeCheckout = () => {
  return (
    <>
      <div
        id="ivy-duke-checkout"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* The ivy sprigs hang over the card's corners, so they sit outside
            the clipped card. */}
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(118.9deg,#fff_16.5%,#889061_81.1%)] max-xl:flex max-xl:flex-col">
            {/* The faint dog silhouette sits behind the laptop. */}
            <Image
              src="/images/work/ivy-duke/checkout-silhouette.png"
              alt=""
              width={476.4}
              height={467.8}
              className="pointer-events-none absolute top-[52.6px] left-[424.6px] h-[467.8px] w-[476.4px] max-w-none max-xl:hidden"
            />

            <Image
              src={image}
              alt={imageAlt}
              width={726.5}
              height={769}
              sizes="(max-width: 1279px) 100vw, 727px"
              className="absolute right-0 bottom-0 h-[769px] w-[726.5px] max-w-none max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[726.5px] max-xl:self-end"
            />

            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[372px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-[#2f3320] max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin border fades out from the top-left corner. */}
              <figure className="mt-[47px] -ml-[2px] h-[418px] w-[439px] rounded-[20px] bg-white bg-[url(/images/work/teleqo-tech/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[342px] text-[25px] leading-[33px] font-medium tracking-[-0.03em] text-black max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-[37px] flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full bg-[#889061]">
                    <Image
                      src="/images/work/ivy-duke/emblem-white.png"
                      alt=""
                      width={118}
                      height={75}
                      className="h-[25px] w-auto"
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
            src="/images/work/ivy-duke/vine-light.png"
            alt=""
            width={116}
            height={77}
            className="pointer-events-none absolute top-[-25.4px] left-[1114.6px] h-[77px] w-[116px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/ivy-duke/vine.png"
            alt=""
            width={116}
            height={77}
            className="pointer-events-none absolute top-[665.6px] left-[-67.4px] h-[77px] w-[116px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default IvyDukeCheckout;

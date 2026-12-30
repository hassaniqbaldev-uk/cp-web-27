import { smokeyCarterFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = smokeyCarterFeature;

const SmokeyCarterFeature = () => {
  return (
    <>
      <div
        id="smokey-carter-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[url(/images/work/smokey-carter/feature-card.svg)] bg-size-[100%_100%] bg-no-repeat max-xl:flex max-xl:flex-col max-xl:bg-[linear-gradient(153deg,#fff8d6_25%,#f15723_95%)]">
            {/* A faint flame and star behind the laptop. */}
            <Image
              src="/images/work/smokey-carter/flame.png"
              alt=""
              width={200.856}
              height={222.828}
              className="pointer-events-none absolute top-[34.56px] left-[975.06px] h-[222.828px] w-[200.856px] max-w-none opacity-15 max-xl:hidden"
            />

            <div className="pointer-events-none absolute top-[56.43px] left-[684.14px] size-[63.467px] rotate-[-21.13deg] max-xl:hidden">
              <Image
                src="/images/work/smokey-carter/feature-star.svg"
                alt=""
                width={60.3604}
                height={57.4062}
                className="absolute top-0 left-[2.45%] h-[90.45%] w-[95.1%] max-w-none"
              />
            </div>

            <Image
              src={image}
              alt={imageAlt}
              width={690}
              height={720}
              sizes="(max-width: 1279px) 100vw, 690px"
              className="absolute top-0 right-0 h-full w-[689.957px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[690px] max-xl:self-end"
            />

            <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[260px] text-[55px] leading-[60px] font-extrabold tracking-[-0.04em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The card's thin border fades out from the top-left corner, and
                  the name sits on the card's bottom edge. */}
              <figure className="mt-[46.5px] -ml-[2px] flex h-[418px] w-[439px] flex-col gap-[30px] rounded-[20px] bg-white bg-[url(/images/work/smokey-carter/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
                <blockquote className="max-w-[329px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                  {quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                  <div className="relative size-[58.34px] shrink-0 rounded-full bg-[#F15723]">
                    <Image
                      src="/images/work/smokey-carter/flame.png"
                      alt=""
                      width={30.227}
                      height={33.533}
                      className="absolute top-[12.4px] left-[14.09px] h-[33.533px] w-[30.227px]"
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
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={160.87}
            height={178.468}
            className="pointer-events-none absolute top-[586.41px] left-[-95.77px] h-[178.468px] w-[160.87px] max-w-none opacity-10 max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SmokeyCarterFeature;

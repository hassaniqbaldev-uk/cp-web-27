import { teleqoTechTestimonial } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, avatar, image, imageAlt } =
  teleqoTechTestimonial;

const TeleqoTechTestimonial = () => {
  return (
    <>
      <div
        id="teleqo-tech-testimonial"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 overflow-hidden rounded-[20px] bg-[linear-gradient(118.5deg,#fff_1.3%,#a4742c_96%)] max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          {/* The T emblem sits behind the laptop. */}
          <Image
            src="/images/work/teleqo-tech/t-emblem-2x.png"
            alt=""
            width={178.035}
            height={208.882}
            className="pointer-events-none absolute top-[70px] left-[478.82px] h-[208.882px] w-[178.035px] max-w-none max-xl:hidden"
          />

          <Image
            src={image}
            alt={imageAlt}
            width={683.26}
            height={701.62}
            sizes="(max-width: 1279px) 100vw, 684px"
            className="absolute right-0 bottom-0 h-[701.62px] w-[683.26px] max-w-none max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[683.26px] max-xl:self-end"
          />

          <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
            <h2 className="max-w-[372px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-[#0b1a21] max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title}
            </h2>

            {/* The card's thin border fades out from the top-left corner. */}
            <figure className="mt-[47px] -ml-[2px] h-[418px] w-[439px] rounded-[20px] bg-white bg-[url(/images/work/teleqo-tech/testimonial-card.svg)] bg-size-[100%_100%] bg-no-repeat p-[50px] max-xl:mx-auto max-xl:h-auto max-xl:bg-none max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
              <blockquote className="max-w-[342px] text-[25px] leading-[38px] font-medium tracking-[-0.03em] text-black max-sm:text-[20px] max-sm:leading-[30px]">
                {quote}
              </blockquote>

              <figcaption className="mt-[37px] flex items-center gap-[20px] border-t border-black/20 pt-[32px]">
                <div className="relative size-[58px] shrink-0 overflow-hidden rounded-full bg-[#d9d9d9]">
                  {avatar && (
                    <Image
                      src={avatar}
                      alt={name || role}
                      fill
                      sizes="58px"
                      className="object-cover"
                    />
                  )}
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
    </>
  );
};

export default TeleqoTechTestimonial;

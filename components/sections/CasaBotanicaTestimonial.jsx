import { casaBotanicaTestimonial } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, avatar, image, imageAlt } =
  casaBotanicaTestimonial;

const CasaBotanicaTestimonial = () => {
  return (
    <>
      <div
        id="casa-botanica-testimonial"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 overflow-hidden rounded-[20px] bg-[linear-gradient(to_right,#fff0d7_-20.37%,#ffd693_78.56%)] max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col">
          <Image
            src="/images/work/casa-botanica/testimonial-palm-leaf.png"
            alt=""
            width={417}
            height={425}
            className="pointer-events-none absolute top-0 right-0 h-[425px] w-[417px] max-w-none max-xl:hidden"
          />

          <Image
            src={image}
            alt={imageAlt}
            width={676}
            height={677}
            className="absolute right-0 bottom-0 h-[677px] w-[676px] max-w-none max-xl:static max-xl:order-last max-xl:mt-[40px] max-xl:h-auto max-xl:w-full max-xl:max-w-[676px] max-xl:self-end"
          />

          {/* Mirrors the live site's weather widget; the blur sits behind it. */}
          <div className="absolute top-[57px] left-[461px] h-[97px] w-[247px] rounded-[14px] bg-black/15 backdrop-blur-[23px] max-xl:hidden">
            <Image
              src="/images/work/casa-botanica/testimonial-weather-badge.png"
              alt=""
              width={247}
              height={97}
              className="h-full w-full"
            />
          </div>

          <div className="relative pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
            <h2 className="max-w-[283px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title}
            </h2>

            <figure className="mt-[47px] -ml-[2px] h-[418px] w-[424px] rounded-[20px] bg-white px-[52px] pt-[50px] max-xl:mx-auto max-xl:h-auto max-xl:pb-[50px] max-sm:mt-[30px] max-sm:w-full max-sm:px-[24px] max-sm:py-[40px]">
              <Image
                src="/icons/quote-case-study.svg"
                alt=""
                width={52}
                height={46}
              />

              <blockquote className="mt-[31px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-sm:text-[20px]">
                {quote}
              </blockquote>

              <figcaption className="mt-[29px] flex items-center gap-[23px]">
                {/* No photo yet: the Casa Botanica logo on dark teal, as in Figma. */}
                <div className="relative flex size-[58px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#022B32]">
                  {avatar ? (
                    <Image
                      src={avatar}
                      alt={name}
                      fill
                      sizes="58px"
                      className="object-cover"
                    />
                  ) : (
                    <Image
                      src="/images/work/casa-botanica/logo-icon.svg"
                      alt=""
                      width={39}
                      height={40}
                      className="h-[29px] w-auto"
                    />
                  )}
                </div>

                <div className="text-[18px] leading-[normal] tracking-[-0.02em] whitespace-nowrap text-black max-sm:whitespace-normal">
                  <p className="font-bold">{name}</p>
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

export default CasaBotanicaTestimonial;

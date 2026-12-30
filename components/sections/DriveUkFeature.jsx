import { driveUkFeature } from "@/config/common";
import Image from "next/image";

const { title, quote, name, role, image, imageAlt } = driveUkFeature;

const DriveUkFeature = () => {
  return (
    <>
      <div
        id="drive-uk-feature"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative h-full overflow-hidden rounded-[20px] bg-[linear-gradient(116.31deg,#fff_26.05%,#D52027_99.14%)] max-xl:flex max-xl:flex-col">
            {/* Two stars on the card, behind the laptop. */}
            <Image
              src="/images/work/drive-uk/star-feature-2.svg"
              alt=""
              width={192.31}
              height={198.69}
              className="pointer-events-none absolute top-[67.65px] left-[984.84px] h-[198.69px] w-[192.31px] max-w-none max-xl:hidden"
            />
            <Image
              src="/images/work/drive-uk/star-feature-3.svg"
              alt=""
              width={58.34}
              height={60.27}
              className="pointer-events-none absolute top-[58.56px] left-[684.19px] h-[60.27px] w-[58.34px] max-w-none max-xl:hidden"
            />

            <div className="relative z-10 pt-[70px] pl-[60px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
              <h2 className="max-w-[286px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:max-w-none max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              {/* The 1px border fades from red at the top-left to clear. */}
              <figure className="mt-[46.52px] -ml-[1.87px] w-[438.926px] rounded-[20px] bg-[linear-gradient(139.14deg,#D52027_2%,#D5202700_84.85%)] p-px max-xl:mx-auto max-sm:mt-[30px] max-sm:w-full">
                <div className="flex h-[415.979px] flex-col rounded-[19px] bg-white pt-[49px] pr-[40px] pb-[49px] pl-[49px] max-xl:h-auto max-sm:px-[23px] max-sm:py-[39px]">
                  <blockquote className="max-w-[316px] text-[25px] leading-[normal] font-medium tracking-[-0.02em] text-black max-xl:max-w-none max-sm:text-[20px] max-sm:leading-[30px]">
                    {quote}
                  </blockquote>

                  <figcaption className="mt-auto max-xl:mt-[40px]">
                    <div className="h-px w-[340.336px] max-w-full bg-black/20" />

                    <div className="mt-[31.19px] flex items-center gap-[20px]">
                      <div className="flex size-[58.34px] shrink-0 items-center justify-center rounded-full bg-[#D52027]">
                        <Image
                          src="/images/work/drive-uk/avatar-d.svg"
                          alt=""
                          width={32.84}
                          height={25.74}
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
              className="absolute top-0 right-0 h-[720.238px] w-[689.957px] max-w-none rounded-[20px] max-xl:static max-xl:order-last max-xl:mt-[20px] max-xl:h-auto max-xl:w-full max-xl:max-w-[690px] max-xl:self-end"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DriveUkFeature;

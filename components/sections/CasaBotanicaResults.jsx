import { casaBotanicaResults } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";

const { title, stats, image, imageAlt, caption, ctaLabel, ctaHref } =
  casaBotanicaResults;

const CasaBotanicaResults = () => {
  return (
    <>
      <div
        id="casa-botanica-results"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="h-[720px] w-[1203px] shrink-0 max-xl:h-auto max-xl:w-full">
          <div className="relative flex h-full gap-[43px] rounded-[20px] bg-white p-[50px] max-xl:flex-col max-xl:gap-[50px] max-xl:p-[40px] max-sm:gap-[40px] max-sm:px-[24px] max-sm:py-[40px]">
            <div className="w-[414px] shrink-0 max-xl:w-full">
              <h2 className="max-w-[356px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
                {title}
              </h2>

              <ul className="mt-[43px] flex flex-col gap-[20px] max-sm:mt-[30px]">
                {stats.map(({ id, value, label }) => (
                  <li
                    key={id}
                    className="rounded-[15px] bg-[#fbebd1] p-[30px] max-sm:p-[24px]"
                  >
                    <p className="text-[35px] leading-[1.3] font-bold tracking-[-0.07em] text-black max-sm:text-[28px]">
                      {value}
                    </p>

                    <p className="mt-[10px] text-[18px] leading-[1.3] tracking-[-0.02em] text-black">
                      {label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-[646px] shrink-0 flex-col items-center max-xl:w-full">
              <div className="relative h-[445px] w-full overflow-hidden rounded-[20px] bg-[#d9d9d9] max-xl:aspect-[646/445] max-xl:h-auto">
                {image && (
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 1279px) 100vw, 646px"
                    className="object-cover"
                  />
                )}
              </div>

              <p className="mt-[32px] max-w-[530px] text-center text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-sm:text-[18px]">
                {caption}
              </p>

              <div className="mt-[24px] flex">
                <Button
                  href={ctaHref}
                  className="rounded-[60px] bg-black px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-white uppercase"
                >
                  {ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CasaBotanicaResults;

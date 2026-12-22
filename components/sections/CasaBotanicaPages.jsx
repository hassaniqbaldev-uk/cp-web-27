import { casaBotanicaPages } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, pages } = casaBotanicaPages;

const CasaBotanicaPages = () => {
  return (
    <>
      <div
        id="casa-botanica-pages"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="flex h-[720px] w-[1203px] shrink-0 flex-col items-center max-xl:h-auto max-xl:w-full">
          <h2 className="mt-[16px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] whitespace-nowrap text-white max-xl:mt-0 max-xl:text-center max-xl:text-balance max-xl:whitespace-normal max-sm:text-[36px] max-sm:leading-[38px]">
            {title} <span className="text-[#ffd693]">{titleHighlight}</span>
          </h2>

          <div className="relative mt-[44px] h-[575px] w-full overflow-hidden rounded-[20px] bg-[linear-gradient(to_bottom,#ffd693,#fff0d7_84.26%)] max-sm:mt-[30px] max-sm:h-[440px]">
            <ul className="no-scrollbar flex items-start gap-[25px] pt-[47px] pl-[46px] max-xl:h-full max-xl:overflow-x-auto max-xl:overflow-y-hidden max-xl:pr-[46px] max-sm:gap-[16px] max-sm:px-[24px] max-sm:pt-[30px]">
              {pages.map(({ id, image, imageAlt, height }) => (
                <li key={id} className="shrink-0">
                  <Image
                    src={image}
                    alt={imageAlt}
                    width={202}
                    height={height}
                    sizes="202px"
                    className="h-auto w-[202px] max-w-none max-sm:w-[160px]"
                  />
                </li>
              ))}
            </ul>

            <Image
              src="/images/work/casa-botanica/pages-fade.png"
              alt=""
              width={1024}
              height={80}
              className="pointer-events-none absolute bottom-0 left-[37px] h-[88px] w-[1137px] max-w-none max-xl:left-0 max-xl:w-full"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CasaBotanicaPages;

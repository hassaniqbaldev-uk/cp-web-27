import { ivyDukeWork } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = ivyDukeWork;

const IvyDukeWork = () => {
  return (
    <>
      <div
        id="ivy-duke-work"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          <div className="flex h-full flex-col justify-between pt-[33px] pb-[21px] max-xl:h-auto max-xl:items-center max-xl:gap-[30px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[320px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#C5CC9E]">{titleHighlight}</span>
            </h2>

            <p className="max-w-[411px] text-[35px] leading-[53px] font-medium tracking-[-0.06em] text-white max-sm:text-[24px] max-sm:leading-[1.3]">
              {description}
            </p>
          </div>

          <Image
            src={image}
            alt={imageAlt}
            width={691}
            height={679.5}
            sizes="(max-width: 1279px) 100vw, 691px"
            className="mt-[21.4px] h-[679.5px] w-[691px] max-w-none max-xl:mt-0 max-xl:h-auto max-xl:w-full max-xl:max-w-[691px] max-xl:self-center"
          />

          {/* Ivy sprigs on the logo card's top-left and the tile's bottom-right. */}
          <Image
            src="/images/work/ivy-duke/vine-alt.png"
            alt=""
            width={141.59}
            height={102.554}
            className="pointer-events-none absolute top-[-20.46px] left-[413.75px] h-[102.554px] w-[141.59px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/ivy-duke/vine.png"
            alt=""
            width={116}
            height={77}
            className="pointer-events-none absolute top-[674.6px] left-[1153.6px] h-[77px] w-[116px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default IvyDukeWork;

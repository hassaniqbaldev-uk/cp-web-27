import { ivyDukePages } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, pages } = ivyDukePages;

const IvyDukePages = () => {
  return (
    <>
      <div
        id="ivy-duke-pages"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 flex-col items-center max-xl:h-auto max-xl:w-full">
          <h2 className="mt-[16px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] whitespace-nowrap text-white max-xl:mt-0 max-xl:text-center max-xl:text-balance max-xl:whitespace-normal max-sm:text-[36px] max-sm:leading-[38px]">
            {title} <span className="text-[#C5CC9E]">{titleHighlight}</span>
          </h2>

          <div className="relative mt-[44px] h-[575px] w-full overflow-hidden rounded-[20px] max-sm:mt-[30px] max-sm:h-[440px]">
            <Image
              src="/images/work/ivy-duke/pages-bg.png"
              alt=""
              fill
              sizes="(max-width: 1279px) 100vw, 1203px"
              className="object-cover"
            />

            <ul className="no-scrollbar relative flex items-start gap-[25px] pt-[47px] pl-[46px] max-xl:h-full max-xl:overflow-x-auto max-xl:overflow-y-hidden max-xl:pr-[46px] max-sm:gap-[16px] max-sm:px-[24px] max-sm:pt-[30px]">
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

            {/* Fades the bottom of the pages into the card, edge to edge. */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-[136px] w-full bg-[linear-gradient(to_top,#C5CC9E,#C5CC9E00)]" />
          </div>

          <Image
            src="/images/work/ivy-duke/vine.png"
            alt=""
            width={116}
            height={77}
            className="pointer-events-none absolute top-[85.6px] left-[1117.6px] h-[77px] w-[116px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default IvyDukePages;

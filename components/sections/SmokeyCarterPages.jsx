import { smokeyCarterPages } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, pages } = smokeyCarterPages;

const SmokeyCarterPages = () => {
  return (
    <>
      <div
        id="smokey-carter-pages"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 flex-col items-center max-xl:h-auto max-xl:w-full">
          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={146.768}
            height={162.822}
            className="pointer-events-none absolute top-[-55.84px] left-[1198.69px] h-[162.822px] w-[146.768px] max-w-none opacity-10 max-xl:hidden"
          />

          <h2 className="relative mt-[15px] text-[65px] leading-[70px] font-extrabold tracking-[-0.04em] whitespace-nowrap text-white max-xl:mt-0 max-xl:text-center max-xl:text-balance max-xl:whitespace-normal max-sm:text-[36px] max-sm:leading-[38px]">
            {title}{" "}
            <span className="text-[#F15723] max-xl:whitespace-nowrap">
              {titleHighlight}
            </span>
          </h2>

          <div className="relative mt-[44px] h-[575px] w-full overflow-hidden rounded-[20px] max-sm:mt-[30px] max-sm:h-[440px]">
            <Image
              src="/images/work/smokey-carter/pages-bg.png"
              alt=""
              fill
              sizes="(max-width: 1279px) 100vw, 1203px"
              className="object-cover"
            />

            <ul className="no-scrollbar relative flex items-start gap-[25px] pt-[46px] pl-[46px] max-xl:h-full max-xl:overflow-x-auto max-xl:overflow-y-hidden max-xl:pr-[46px] max-sm:gap-[16px] max-sm:px-[24px] max-sm:pt-[30px]">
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
            <div className="pointer-events-none absolute bottom-0 left-0 h-[129px] w-full bg-[linear-gradient(to_top,#F15723,#F1572300)]" />
          </div>

          {/* A sauce bottle standing in front of the card's bottom-left corner. */}
          <Image
            src="/images/work/smokey-carter/pages-bottle.png"
            alt=""
            width={61.5}
            height={235.5}
            className="pointer-events-none absolute top-[522.4px] left-[-51.94px] h-[235.5px] w-[61.5px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default SmokeyCarterPages;

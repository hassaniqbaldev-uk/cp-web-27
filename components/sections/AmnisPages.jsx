import { amnisPages } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, pages } = amnisPages;

const AmnisPages = () => {
  return (
    <>
      <div
        id="amnis-pages"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 flex-col items-center max-xl:h-auto max-xl:w-full">
          <h2 className="relative mt-[15.2px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] whitespace-nowrap text-white max-xl:mt-0 max-xl:text-center max-xl:text-balance max-xl:whitespace-normal max-sm:text-[36px] max-sm:leading-[38px]">
            {title}{" "}
            <span className="text-[#FBBD10] max-xl:whitespace-nowrap">
              {titleHighlight}
            </span>
          </h2>

          <div className="relative mt-[44.4px] h-[575px] w-full overflow-hidden rounded-[20px] max-sm:mt-[30px] max-sm:h-[440px]">
            <Image
              src="/images/work/amnis/pages-bg.png"
              alt=""
              fill
              sizes="(max-width: 1279px) 100vw, 1203px"
              className="object-cover"
            />

            <ul className="no-scrollbar relative flex items-start gap-[25px] pt-[46.3px] pl-[46px] max-xl:h-full max-xl:overflow-x-auto max-xl:overflow-y-hidden max-xl:pr-[46px] max-sm:gap-[16px] max-sm:px-[24px] max-sm:pt-[30px]">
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
            <div className="pointer-events-none absolute bottom-0 left-0 h-[105.4px] w-full bg-[linear-gradient(to_top,#FBBD10_6.9%,#FBBD1000)]" />
          </div>

          {/* A yellow ring over the card's top-left corner. */}
          <div className="pointer-events-none absolute top-[0.65px] left-[-137.57px] flex size-[322.967px] items-center justify-center max-xl:hidden">
            <Image
              src="/images/work/amnis/ring-pages.svg"
              alt=""
              width={228.372}
              height={228.372}
              className="h-[228.372px] w-[228.372px] max-w-none -scale-y-100 -rotate-45"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AmnisPages;

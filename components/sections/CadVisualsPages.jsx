import { cadVisualsPages } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, pages } = cadVisualsPages;

const CadVisualsPages = () => {
  return (
    <>
      <div
        id="cad-visuals-pages"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 flex-col items-center max-xl:h-auto max-xl:w-full">
          <h2 className="relative mt-[15.2px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] whitespace-nowrap text-white max-xl:mt-0 max-xl:text-center max-xl:text-balance max-xl:whitespace-normal max-sm:text-[36px] max-sm:leading-[38px]">
            {title}{" "}
            <span className="text-[#397CF9] max-xl:whitespace-nowrap">
              {titleHighlight}
            </span>
          </h2>

          <div className="relative mt-[44.4px] h-[575px] w-full overflow-hidden rounded-[20px] bg-[linear-gradient(120.21deg,#fff_21.723%,#397cf9_79.627%)] max-sm:mt-[30px] max-sm:h-[440px]">
            <ul className="no-scrollbar relative flex items-start gap-[25px] pt-[46.3px] pl-[46px] max-xl:h-full max-xl:overflow-x-auto max-xl:overflow-y-hidden max-xl:pr-[46px] max-sm:gap-[16px] max-sm:px-[24px] max-sm:pt-[30px]">
              {pages.map(({ id, image, imageAlt, height }) => (
                <li key={id} className="shrink-0">
                  {/* A grey placeholder shows until the screenshot is added. */}
                  {image ? (
                    <Image
                      src={image}
                      alt={imageAlt}
                      width={202}
                      height={height}
                      sizes="202px"
                      className="h-auto w-[202px] max-w-none max-sm:w-[160px]"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={imageAlt}
                      style={{ aspectRatio: `202 / ${height}` }}
                      className="w-[202px] rounded-[10px] bg-[#d9d9d9] max-sm:w-[160px]"
                    />
                  )}
                </li>
              ))}
            </ul>

            {/* Fades the bottom of the pages into the card, edge to edge. */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-[105.4px] w-full bg-[linear-gradient(to_top,#397CF9_6.9%,#397CF900)]" />
          </div>
        </div>
      </div>
    </>
  );
};

export default CadVisualsPages;

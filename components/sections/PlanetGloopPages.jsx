import { planetGloopPages } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, pages } = planetGloopPages;

const PlanetGloopPages = () => {
  return (
    <>
      <div
        id="planet-gloop-pages"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative flex h-[720px] w-[1203px] shrink-0 flex-col items-center max-xl:h-auto max-xl:w-full">
          {/* The splats sit behind the card. */}
          <Image
            src="/images/work/planet-gloop/splat-d.png"
            alt=""
            width={175.5}
            height={171.5}
            className="pointer-events-none absolute top-[614.62px] left-[-84.44px] h-[171.5px] w-[175.5px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/splat-d.png"
            alt=""
            width={175.5}
            height={171.5}
            className="pointer-events-none absolute top-[50.62px] left-[1104.56px] h-[171.5px] w-[175.5px] max-w-none max-xl:hidden"
          />

          <Image
            src="/images/work/planet-gloop/star.png"
            alt=""
            width={160}
            height={107}
            className="pointer-events-none absolute top-[42.62px] left-[-15.44px] z-10 h-[107px] w-[160px] max-w-none max-xl:hidden"
          />

          <h2 className="relative mt-[15px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] whitespace-nowrap text-white max-xl:mt-0 max-xl:text-center max-xl:text-balance max-xl:whitespace-normal max-sm:text-[36px] max-sm:leading-[38px]">
            {title}{" "}
            <span className="text-[#3BBA02] max-xl:whitespace-nowrap">
              {titleHighlight}
            </span>
          </h2>

          <div className="relative mt-[44px] h-[575px] w-full overflow-hidden rounded-[20px] max-sm:mt-[30px] max-sm:h-[440px]">
            <Image
              src="/images/work/planet-gloop/pages-bg.png"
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
            <div className="pointer-events-none absolute bottom-0 left-0 h-[105px] w-full bg-[linear-gradient(to_top,#3BBA02,#3BBA0200)]" />
          </div>

          <Image
            src="/images/work/planet-gloop/sparkle-pages.svg"
            alt=""
            width={38.2834}
            height={41.7637}
            className="pointer-events-none absolute top-[697.62px] left-[1203.56px] h-[41.7637px] w-[38.2834px] max-w-none max-xl:hidden"
          />
        </div>
      </div>
    </>
  );
};

export default PlanetGloopPages;

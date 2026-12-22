import { teleqoTechBrand } from "@/config/common";
import Image from "next/image";

const { title, titleHighlight, description, image, imageAlt } = teleqoTechBrand;

const TeleqoTechBrand = () => {
  return (
    <>
      <div
        id="teleqo-tech-brand"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="flex h-[720px] w-[1203px] shrink-0 items-start justify-between max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-center max-xl:gap-[40px]">
          <div className="flex h-full flex-col justify-between pt-[33px] pb-[35px] max-xl:h-auto max-xl:items-center max-xl:gap-[30px] max-xl:p-0 max-xl:text-center">
            <h2 className="max-w-[410px] text-[65px] leading-[70px] font-extrabold tracking-[-0.07em] text-white max-xl:max-w-none max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
              {title} <span className="text-[#A28458]">{titleHighlight}</span>
            </h2>

            <p className="max-w-[411px] text-[35px] leading-[1.3] font-medium tracking-[-0.06em] text-white max-sm:text-[24px]">
              {description}
            </p>
          </div>

          <div className="@container relative mt-[21px] w-[688px] shrink-0 max-xl:mt-0 max-xl:w-full max-xl:max-w-[688px] max-xl:self-center">
            <Image
              src={image}
              alt={imageAlt}
              width={688}
              height={679}
              sizes="(max-width: 1279px) 100vw, 688px"
              className="block h-auto w-full"
            />

            {/* Bottom-right tile, rebuilt from the Figma layers so the
                angled mockup keeps its shadow and stays sharp. Sizes are in
                cqw (688px wide = 100cqw) so the tile scales with the image. */}
            <div
              aria-hidden="true"
              className="absolute top-[58.603cqw] left-[59.884cqw] h-[40.116cqw] w-[40.054cqw] overflow-hidden rounded-[2.907cqw] bg-[linear-gradient(109.02deg,#ffffff_-9.83%,#a4742c_93%)]"
            >
              <div className="absolute top-[4.173cqw] left-[3.66cqw] flex h-[50.666cqw] w-[75.724cqw] items-center justify-center">
                <div className="relative h-[67.433cqw] w-[23.677cqw] flex-none [transform:rotate(-33.79deg)_scaleY(0.92)_skewX(22.43deg)] overflow-hidden rounded-[1.017cqw] shadow-[-5.814cqw_6.395cqw_4.942cqw_0_#00000033]">
                  <Image
                    src="/images/work/teleqo-tech/brand-mockup.png"
                    alt=""
                    width={898}
                    height={4096}
                    sizes="326px"
                    className="absolute top-[-0.11%] left-[0.68%] h-[160.15%] w-full max-w-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeleqoTechBrand;

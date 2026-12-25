import { asulaHero } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import CaseStudyVideo from "../ui/CaseStudyVideo";

const {
  title,
  titleHighlight,
  description,
  ctaLabel,
  ctaHref,
  client,
  services,
  platform,
  video,
  poster,
  videoTitle,
} = asulaHero;

const META_LABEL_CLASSNAME =
  "text-[16px] leading-[21px] font-bold text-[#e4e4e480] uppercase";

const META_VALUE_CLASSNAME =
  "mt-[10px] text-[18px] leading-[23px] font-bold tracking-[-0.07em] text-white";

const AsulaHero = () => {
  return (
    <>
      <div
        id="asula-hero"
        className="relative flex h-full shrink-0 items-center gap-[109px] pt-[93px] pb-[22px] pl-[calc(max(120px,(100vw-1200px)/2)/var(--panels-zoom,1))] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-stretch max-xl:gap-[60px] max-xl:px-[40px] max-xl:py-0 max-sm:gap-[40px] max-sm:px-[20px]"
      >
        {/* On screens taller than the 980px panels, drop the glow to the screen
            bottom so it does not stop in a hard line above it. */}
        <Image
          src="/images/work/asula/glow.png"
          alt=""
          width={1440}
          height={980}
          priority
          className="pointer-events-none absolute bottom-0 left-0 h-full w-auto max-w-none max-xl:hidden xl:bottom-[calc((980px-100lvh/var(--panels-zoom,1))/2)]"
        />

        {/* The column sits a little lower than the video in the design. */}
        <div className="relative z-10 w-[596px] shrink-0 max-xl:w-full max-xl:text-center xl:mt-[22px]">
          <div className="flex max-xl:justify-center">
            <Image
              src="/images/work/asula/logo-hero.png"
              alt="Asula Geospatial"
              width={173}
              height={42}
            />
          </div>

          <h1 className="mt-[20px] text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[40px] max-sm:leading-[42px] xl:w-[447px]">
            <span className="text-[#3CE49D]">{titleHighlight}</span> {title}
          </h1>

          <p className="mt-[20px] max-w-[587px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:text-[16px] max-sm:leading-[26px]">
            {description}
          </p>

          <div className="mt-[38px] flex max-xl:justify-center">
            <Button
              href={ctaHref}
              className="rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase"
            >
              {ctaLabel}
            </Button>
          </div>

          <dl className="mt-[48px] grid grid-cols-[184px_283px_1fr] border-t border-white/40 pt-[38px] max-xl:grid-cols-3 max-sm:grid-cols-1 max-sm:gap-[24px]">
            <div>
              <dt className={META_LABEL_CLASSNAME}>Client</dt>
              <dd
                className={`${META_VALUE_CLASSNAME} max-w-[141px] max-xl:max-w-none`}
              >
                {client}
              </dd>
            </div>

            <div>
              <dt className={META_LABEL_CLASSNAME}>What we did</dt>
              <dd className={META_VALUE_CLASSNAME}>
                <ul className="flex flex-col gap-[3px] max-xl:items-center">
                  {services.map((service) => (
                    <li key={service} className="flex items-center gap-[8px]">
                      <span className="size-[7px] shrink-0 rounded-full bg-[#70B4C4]" />
                      {service}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>

            <div>
              <dt className={META_LABEL_CLASSNAME}>Platform</dt>
              <dd
                className={`${META_VALUE_CLASSNAME} max-w-[128px] max-xl:max-w-none`}
              >
                {platform}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative z-10 shrink-0 max-xl:w-full">
          {/* Two A marks sit behind the video: a tilted one poking out on the
              left, and one off the bottom-right corner. */}
          <div className="pointer-events-none absolute top-[-79.64px] left-[-275.28px] -z-10 flex h-[482.697px] w-[481.339px] items-center justify-center max-xl:hidden">
            <Image
              src="/images/work/asula/a-mark.svg"
              alt=""
              width={356.489}
              height={325.515}
              className="h-[325.515px] w-[356.489px] max-w-none flex-none rotate-[-46.78deg]"
            />
          </div>

          <Image
            src="/images/work/asula/a-mark.svg"
            alt=""
            width={356.489}
            height={325.515}
            className="pointer-events-none absolute top-[488.1px] left-[965.08px] -z-10 h-[325.515px] w-[356.489px] max-w-none max-xl:hidden"
          />

          <CaseStudyVideo
            src={video}
            poster={poster}
            title={videoTitle}
            className="h-[720px] w-[1203px] max-xl:aspect-[1203/720] max-xl:h-auto max-xl:w-full"
          />
        </div>
      </div>
    </>
  );
};

export default AsulaHero;

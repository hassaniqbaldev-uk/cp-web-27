import { amnisHero } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import CaseStudyVideo from "../ui/CaseStudyVideo";

const {
  titleHighlight,
  title,
  description,
  ctaLabel,
  ctaHref,
  client,
  services,
  platform,
  video,
  poster,
  videoTitle,
} = amnisHero;

const META_LABEL_CLASSNAME =
  "text-[16px] leading-[21px] font-bold text-[#e4e4e480] uppercase";

const META_VALUE_CLASSNAME =
  "mt-[10px] text-[18px] leading-[23px] font-bold tracking-[-0.07em] text-white";

const AmnisHero = () => {
  return (
    <>
      <div
        id="amnis-hero"
        className="relative flex h-full shrink-0 items-center gap-[73.5px] pt-[93px] pb-[22px] pl-[calc(max(120px,(100vw-1200px)/2)/var(--panels-zoom,1))] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-stretch max-xl:gap-[60px] max-xl:px-[40px] max-xl:py-0 max-sm:gap-[40px] max-sm:px-[20px]"
      >
        {/* On screens taller than the 980px panels, drop the glow to the screen
            bottom so it does not stop in a hard line above it. */}
        <Image
          src="/images/work/amnis/glow.png"
          alt=""
          width={1440}
          height={980}
          priority
          className="pointer-events-none absolute bottom-0 left-0 h-full w-auto max-w-none max-xl:hidden xl:bottom-[calc((980px-100lvh/var(--panels-zoom,1))/2)]"
        />

        <div className="relative z-10 w-[632px] shrink-0 pt-[38px] max-xl:w-full max-xl:pt-0 max-xl:text-center">
          <div className="flex max-xl:justify-center">
            <Image
              src="/images/work/amnis/logo.png"
              alt="Amnis"
              width={175.847}
              height={50.996}
            />
          </div>

          <h1 className="mt-[21.2px] max-w-[512px] text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-white max-xl:mx-auto max-xl:text-balance max-sm:text-[40px] max-sm:leading-[42px]">
            <span className="text-[#FBBD10]">{titleHighlight}</span> {title}
          </h1>

          <p className="mt-[30px] max-w-[590px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:text-[16px] max-sm:leading-[26px]">
            {description}
          </p>

          <div className="mt-[38.4px] flex max-xl:justify-center">
            <Button
              href={ctaHref}
              className="rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase"
            >
              {ctaLabel}
            </Button>
          </div>

          <dl className="mt-[90px] grid w-[596px] grid-cols-[190px_277px_1fr] border-t border-white/40 pt-[38px] *:-translate-x-[4.5px] max-xl:mt-[48px] max-xl:w-full max-xl:grid-cols-3 max-xl:*:translate-x-0 max-sm:grid-cols-1 max-sm:gap-[24px]">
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
                      <span className="size-[7px] shrink-0 rounded-full bg-[#FBBD10]" />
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
          {/* A yellow ring peeking out from behind the video's top-left corner. */}
          <div className="pointer-events-none absolute top-[-70.89px] left-[-178.34px] flex size-[355.854px] items-center justify-center max-xl:hidden">
            <Image
              src="/images/work/amnis/ring-hero.svg"
              alt=""
              width={251.627}
              height={251.627}
              className="h-[251.627px] w-[251.627px] max-w-none -scale-y-100 -rotate-45"
            />
          </div>

          <CaseStudyVideo
            src={video}
            poster={poster}
            title={videoTitle}
            className="relative h-[720px] w-[1203px] max-xl:aspect-[1203/720] max-xl:h-auto max-xl:w-full"
          />
        </div>
      </div>
    </>
  );
};

export default AmnisHero;

import { classTo5kHero } from "@/config/common";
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
} = classTo5kHero;

const META_LABEL_CLASSNAME =
  "text-[16px] leading-[21px] font-bold text-[#64646480] uppercase";

const META_VALUE_CLASSNAME =
  "mt-[10px] text-[18px] leading-[23px] font-bold tracking-[-0.07em] text-[#002F5D]";

const ClassTo5kHero = () => {
  return (
    <>
      <div
        id="class-to-5k-hero"
        className="relative flex h-full shrink-0 items-center gap-[109.4px] pt-[93px] pb-[22px] pl-[calc(max(120px,(100vw-1200px)/2)/var(--panels-zoom,1))] max-xl:h-auto max-xl:w-full max-xl:flex-col max-xl:items-stretch max-xl:gap-[60px] max-xl:px-[40px] max-xl:py-0 max-sm:gap-[40px] max-sm:px-[20px]"
      >
        {/* The column is as tall as the video so the logo can sit just above
            the video's top edge, as in the design. */}
        <div className="relative w-[596px] shrink-0 xl:h-[720px] max-xl:w-full max-xl:text-center">
          {/* The shoe and its dashed trail, and the stars near the video. */}
          <Image
            src="/images/work/class-to-5k/shoe-hero.png"
            alt=""
            width={195.68}
            height={173.977}
            className="pointer-events-none absolute top-[29.85px] left-[509.68px] h-[173.977px] w-[195.68px] max-w-none max-xl:hidden"
          />
          <Image
            src="/images/work/class-to-5k/stars.png"
            alt=""
            width={105.746}
            height={171.291}
            className="pointer-events-none absolute top-[438.15px] left-[599.61px] h-[171.291px] w-[105.746px] max-w-none max-xl:hidden"
          />

          <div className="relative z-10 xl:-mt-[26.76px]">
            <div className="flex max-xl:justify-center">
              <Image
                src="/images/work/class-to-5k/logo.png"
                alt="Class to 5K"
                width={192}
                height={91}
                priority
                className="h-[91.061px] w-[191.986px] max-w-none -translate-x-[3.99px] max-xl:translate-x-0"
              />
            </div>

            <h1 className="mt-[20.4px] max-w-[480px] text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-[#0361BB] max-xl:mx-auto max-xl:max-w-[560px] max-xl:text-balance max-sm:text-[40px] max-sm:leading-[42px]">
              {title}{" "}
              <span className="text-[#3A7E32] xl:whitespace-nowrap">
                {titleHighlight}
              </span>
            </h1>

            <p className="mt-[28.4px] max-w-[567px] text-[18px] leading-[28px] tracking-[-0.02em] text-[#002F5D] max-xl:mx-auto max-sm:text-[16px] max-sm:leading-[26px]">
              {description}
            </p>

            <div className="mt-[30.4px] flex max-xl:justify-center">
              <Button
                href={ctaHref}
                className="rounded-[60px] bg-[#0361BB] px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-white uppercase"
              >
                {ctaLabel}
              </Button>
            </div>

            <dl className="mt-[48px] grid w-[579px] grid-cols-[183.7px_283px_1fr] border-t border-black/30 pt-[38px] *:-translate-x-[4.5px] max-xl:w-full max-xl:grid-cols-3 max-xl:*:translate-x-0 max-sm:grid-cols-1 max-sm:gap-[24px]">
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
                        <span className="size-[7.3px] shrink-0 rounded-full bg-[#0361BB]" />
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
        </div>

        <div className="relative z-10 shrink-0 max-xl:w-full">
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

export default ClassTo5kHero;

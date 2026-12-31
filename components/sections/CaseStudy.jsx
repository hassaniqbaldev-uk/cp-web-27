import { caseStudyMetrics, caseStudyStats } from "@/config/common";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const MetricCard = ({
  label,
  labelClassName,
  value,
  valueClassName,
  description,
  className = "",
}) => (
  <div
    className={`bg-text-body flex h-full flex-col rounded-[20px] p-[30px] max-sm:p-[20px] ${className}`}
  >
    <div className="flex items-center justify-between gap-[20px]">
      <span
        className={`rounded-[60px] px-[20px] py-[8px] text-[16px] font-bold tracking-[-0.02em] text-white uppercase max-sm:px-[16px] max-sm:text-[14px] ${labelClassName}`}
      >
        {label}
      </span>

      <span
        className={`text-[45px] font-bold tracking-[-0.07em] max-sm:text-[36px] ${valueClassName}`}
      >
        {value}
      </span>
    </div>

    <p className="mt-[30px] text-[16px] leading-[22px] tracking-[-0.02em] text-white max-sm:mt-[20px]">
      {description}
    </p>
  </div>
);

// Arrow between two metric cards.
const MetricArrow = () => (
  <span className="bg-text-body relative left-[-1px] flex h-[40px] w-[25px] shrink-0 items-center [clip-path:polygon(0_0,100%_50%,0_100%)]">
    <ChevronRight size={14} strokeWidth={3} className="text-white" />
  </span>
);

// Home page Ivy & Duke case study. Other pages can swap the background, the
// image on the right and the stats (icon: an image path or an icon component).
const CaseStudy = ({
  className = "relative overflow-hidden bg-black pt-[80px] pb-[120px] max-sm:pt-[60px] max-sm:pb-[80px]",
  background = (
    <Image
      src="/images/home/gradient-bg-casestudy.png"
      alt=""
      fill
      priority
      className="pointer-events-none absolute top-0 left-0 z-0 h-[587px] w-full object-cover"
    />
  ),
  stats = caseStudyStats,
  media = (
    <Image
      src="/images/home/ivy-duke-bean-bag-casestudy.png"
      alt="Ivy & Duke website on a laptop"
      width={564}
      height={522}
      className="h-auto w-[564px] shrink-0 max-sm:w-full"
    />
  ),
}) => {
  return (
    <Section className={className}>
      {background}

      <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
        <div className="flex items-center justify-between gap-[17px] max-xl:flex-col max-xl:items-center max-xl:gap-[50px] max-sm:gap-[40px]">
          <div className="flex w-[600px] flex-col items-start max-xl:w-full max-xl:items-center max-xl:text-center">
            <SectionHeading
              title={
                <>
                  How Ivy & Duke grew revenue{" "}
                  <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                    16%
                  </span>{" "}
                  in a week
                </>
              }
              titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[32px] max-sm:leading-[34px]"
              subtitle="A family-run maker of handmade dog beds. 4 in 5 visitors shopped on a phone, but phones converted at about a third of the desktop rate."
              subtitleClassName="mt-[24px] max-w-[560px] max-xl:mx-auto text-[22px] leading-[28px] font-normal tracking-[-0.02em] text-white max-sm:mt-[16px] max-sm:text-[18px] max-sm:leading-[26px]"
            />

            <div className="mt-[40px] flex items-center gap-[17px] max-sm:mt-[30px] max-sm:w-full max-sm:flex-col max-sm:gap-[12px]">
              <Button
                href="/work/ivy-duke"
                className="rounded-[60px] bg-white px-[20px] py-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:w-full max-sm:py-[12px] max-sm:text-[16px]"
              >
                Read the full case study
              </Button>

              <Button
                href="/contact"
                className="hover:border-dark-pink rounded-[60px] border border-white px-[20px] py-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:w-full max-sm:py-[12px] max-sm:text-[16px]"
              >
                Get a review like this
              </Button>
            </div>
          </div>

          {media}
        </div>

        <ul className="my-[50px] flex items-stretch max-xl:hidden">
          {caseStudyMetrics.map(({ id, ...metric }, index) => (
            <li key={id} className="flex flex-1 items-center">
              <MetricCard {...metric} className="w-full" />

              {index < caseStudyMetrics.length - 1 && <MetricArrow />}
            </li>
          ))}
        </ul>

        {/* Tablets and phones: the cards run in a drag marquee, edge to edge,
            still joined by arrows. The last card gets an arrow-wide gap so the
            loop keeps the same spacing. */}
        <DragMarquee
          pauseOnHover
          className="my-[50px] hidden max-xl:-mx-[40px] max-xl:block max-sm:-mx-[20px] max-sm:mt-[40px] max-sm:mb-0"
          trackClassName="flex w-max items-stretch"
          slideClassName="flex shrink-0 items-center"
        >
          {caseStudyMetrics.map(({ id, ...metric }, index) => (
            <div key={id} className="flex h-full items-center">
              <MetricCard
                {...metric}
                className="w-[340px] select-none max-sm:w-[280px]"
              />

              {index < caseStudyMetrics.length - 1 ? (
                <MetricArrow />
              ) : (
                <span className="w-[24px] shrink-0" />
              )}
            </div>
          ))}
        </DragMarquee>

        <ul className="flex items-center justify-between gap-[40px] max-lg:flex-col max-lg:items-start max-lg:gap-[24px] max-sm:hidden">
          {stats.map(
            (
              {
                id,
                icon: Icon,
                iconAlt,
                width,
                height,
                iconBgClassName,
                iconClassName,
                value,
                description,
              },
              index,
            ) => (
              <li key={id} className="flex flex-1 items-center gap-[40px]">
                <div className="flex items-center gap-[20px]">
                  <span
                    className={`flex size-[60px] shrink-0 items-center justify-center rounded-full ${iconBgClassName}`}
                  >
                    {typeof Icon === "string" ? (
                      <Image
                        src={Icon}
                        alt={iconAlt}
                        width={width}
                        height={height}
                        className="shrink-0 object-contain"
                      />
                    ) : (
                      <Icon size={30} className={`shrink-0 ${iconClassName}`} />
                    )}
                  </span>

                  <div className="flex flex-col">
                    <span className="text-[30px] font-bold tracking-[-0.07em] whitespace-nowrap text-white max-sm:text-[26px]">
                      {value}
                    </span>

                    <p className="text-[16px] tracking-[-0.02em] text-white">
                      {description}
                    </p>
                  </div>
                </div>

                {index < stats.length - 1 && (
                  <span className="ml-auto h-[60px] w-px shrink-0 bg-white/30 max-lg:hidden" />
                )}
              </li>
            ),
          )}
        </ul>
      </Container>
    </Section>
  );
};

export default CaseStudy;

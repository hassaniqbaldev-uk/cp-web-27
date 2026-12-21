import {
  customAppHeroHighlights,
  showHeroHighlights,
  wordpressHeroStats,
} from "@/config/common";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Desktop shows these in a row; tablets and phones scroll them in a drag marquee.
const stats = wordpressHeroStats.map(
  ({ id, icon, iconAlt, iconClassName, value, description, width, height }) => (
    <div key={id} className="flex items-center gap-[20px]">
      <span className="flex size-[100px] shrink-0 items-center justify-center rounded-full bg-white/25 max-sm:size-[80px]">
        <Image
          src={icon}
          width={width}
          height={height}
          alt={iconAlt}
          draggable={false}
          className={`shrink-0 object-contain ${iconClassName}`}
        />
      </span>

      <div className="flex flex-col">
        <span className="text-[35px] font-bold tracking-[-0.07em] whitespace-nowrap text-white max-sm:text-[30px]">
          {value}
        </span>

        <p className="mt-[10px] text-[18px] leading-[24px] tracking-[-0.02em] whitespace-pre text-white max-sm:mt-[4px] max-sm:text-[16px] max-sm:leading-[22px]">
          {description}
        </p>
      </div>
    </div>
  ),
);

const WordpressHero = () => {
  return (
    <>
      <Section
        id="wordpress-hero"
        className="relative flex min-h-screen flex-col overflow-hidden bg-black"
      >
        <Image
          src="/images/common/gradient-bg-hero.png"
          alt=""
          fill
          priority
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 my-auto pt-[205px] pb-[64px] max-xl:px-[40px] max-xl:pt-[150px] max-sm:px-[20px] max-sm:pt-[130px] max-sm:pb-[50px]">
          <div className="flex items-start justify-between gap-[45px] max-xl:flex-col max-xl:items-stretch max-xl:gap-[80px] max-sm:gap-[60px]">
            <div className="flex w-[520px] flex-col items-start max-xl:w-full max-xl:items-center max-xl:text-center">
              <SectionHeading
                as="h1"
                title={
                  <>
                    <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                      Wordpress
                    </span>
                    <br />
                    sites your <br />
                    team can run.
                  </>
                }
                titleClassName="text-[75px] leading-[75px] font-bold tracking-[-0.06em] text-white max-sm:text-[40px] max-sm:leading-[42px]"
                subtitle="Custom Wordpress design and development: fast, secure, and easy to edit after launch."
                subtitleClassName="mt-[25px] mb-[25px] max-w-[480px] max-xl:mx-auto text-[18px] leading-[28px] tracking-[-0.02em] text-white max-sm:mt-[20px] max-sm:mb-[30px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="rounded-[60px] bg-white px-[20px] py-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  Tell us what you need
                </Button>
              </div>

              <Link
                href="/work"
                className="group mt-[30px] inline-flex items-center gap-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:mt-[20px] max-sm:text-[16px]"
              >
                View Wordpress work
                <ArrowUpRight
                  size={18}
                  strokeWidth={2.5}
                  className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
                />
              </Link>
            </div>

            <div className="relative h-[490px] w-[661px] shrink-0 max-xl:mx-auto max-sm:aspect-[661/490] max-sm:h-auto max-sm:w-full">
              {/* Runs past the Container so the laptop reaches the screen edge. */}
              <Image
                src="/images/services/laptop-wordpress-hero.png"
                alt="Fultons website on a laptop"
                width={709}
                height={537}
                priority
                className="pointer-events-none absolute top-[-42px] left-[69px] h-auto w-[709px] max-w-none max-sm:top-[-8.6%] max-sm:left-[10.4%] max-sm:w-[107.3%]"
              />

              <Image
                src="/images/services/wordpress-icon-web-design-hero.png"
                alt=""
                width={159}
                height={159}
                className="pointer-events-none absolute top-[-37px] left-[480px] z-10 size-[159px] rounded-full object-contain shadow-[0px_4px_44px_0px_#2E7BFF99] max-sm:top-[-7.6%] max-sm:left-[72.6%] max-sm:aspect-square max-sm:size-auto max-sm:w-[24%]"
              />

              <div className="gradient-border absolute top-[343px] left-[-46px] z-10 flex w-[185px] flex-col items-center rounded-[15px] bg-white/15 px-[10px] py-[18px] text-center backdrop-blur-[20px] [--gradient-border-image:linear-gradient(148.35deg,rgba(255,255,255,0)_11.97%,rgba(255,255,255,0.5)_39.82%,rgba(255,255,255,0)_59.85%)] [--gradient-border-width:1.24px] max-lg:left-[-16px] max-sm:top-[64%] max-sm:left-[-8px] max-sm:w-[136px] max-sm:px-[8px] max-sm:py-[12px]">
                <span className="text-[20px] leading-[26px] font-bold tracking-[-0.05em] whitespace-nowrap text-white max-sm:text-[14px] max-sm:leading-[18px]">
                  Focused <br />
                  <span className="text-blue">Wordpress</span> builds <br />
                  from <span className="text-blue">£1,500</span>
                </span>

                <span className="mt-[8px] text-[12px] leading-[16px] tracking-[-0.02em] text-white max-sm:mt-[6px] max-sm:text-[10px] max-sm:leading-[13px]">
                  Staged payments, 3-month guarantee.
                </span>
              </div>
            </div>
          </div>

          <ul className="mt-[100px] flex items-center justify-between gap-[20px] max-xl:hidden">
            {stats.map((stat) => (
              <li key={stat.key}>{stat}</li>
            ))}
          </ul>

          <DragMarquee
            pauseOnHover
            className="mt-[80px] hidden max-xl:-mx-[40px] max-xl:block max-sm:-mx-[20px] max-sm:mt-[60px]"
            trackClassName="flex w-max items-center"
            slideClassName="shrink-0 pr-[40px]"
          >
            {stats}
          </DragMarquee>
        </Container>

        {showHeroHighlights && (
          <div className="relative z-10 bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] py-[15px] max-sm:py-[12px]">
            <DragMarquee
              as="div"
              pauseOnHover
              trackClassName="flex w-max items-center"
              slideClassName="shrink-0"
            >
              {customAppHeroHighlights.map(({ id, icon: Icon, text }) => (
                <span key={id} className="flex items-center">
                  <span className="flex items-center gap-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:gap-[8px] max-sm:text-[14px]">
                    <Icon size={24} className="shrink-0 max-sm:size-[18px]" />
                    {text}
                  </span>

                  <span className="mx-[40px] h-[25px] w-px bg-white max-sm:mx-[24px] max-sm:h-[18px]" />
                </span>
              ))}
            </DragMarquee>
          </div>
        )}
      </Section>
    </>
  );
};

export default WordpressHero;

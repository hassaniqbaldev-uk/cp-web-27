import {
  customAppHeroHighlights,
  showHeroHighlights,
  shopifyHeroStats,
} from "@/config/common";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineShoppingBag, HiStar } from "react-icons/hi2";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { BOOK_CALL_HREF } from "@/lib/cal";

// Desktop shows these in a row; tablets and phones scroll them in a drag marquee.
const stats = shopifyHeroStats.map(
  ({ id, icon, iconAlt, iconClassName, value, description, width, height }) => (
    <div key={id} className="flex items-center gap-[20px]">
      <span className="flex size-[80px] shrink-0 items-center justify-center rounded-full bg-white/25 max-sm:size-[64px]">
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

const ShopifyHero = () => {
  return (
    <>
      <Section
        id="shopify-hero"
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
            <div className="flex w-[520px] min-w-0 flex-col items-start max-xl:w-full max-xl:items-center max-xl:text-center">
              <SectionHeading
                as="h1"
                title={
                  <>
                    <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                      Shopify stores
                    </span>
                    <br />
                    that sell and run <br />
                    easily.
                  </>
                }
                titleClassName="text-[75px] leading-[75px] font-bold tracking-[-0.06em] whitespace-nowrap text-white max-sm:text-[40px] max-sm:leading-[42px] max-sm:whitespace-normal"
                subtitle="Custom Shopify design and development, with every app named and costed before you commit."
                subtitleClassName="mt-[25px] mb-[25px] max-w-[480px] max-xl:mx-auto text-[18px] leading-[28px] tracking-[-0.02em] text-white max-sm:mt-[20px] max-sm:mb-[30px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href={BOOK_CALL_HREF}
                  className="rounded-[60px] bg-white px-[20px] py-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  Book a 15-min call
                </Button>
              </div>

              <Link
                href="/website-review"
                className="group mt-[30px] inline-flex items-center gap-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:mt-[20px] max-sm:text-[16px]"
              >
                Get a free store review
                <ArrowUpRight
                  size={18}
                  strokeWidth={2.5}
                  className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
                />
              </Link>
            </div>

            <div className="relative h-[490px] w-[661px] shrink-0 max-xl:mx-auto max-sm:aspect-[661/490] max-sm:h-auto max-sm:w-full">
              <span className="pointer-events-none absolute top-[-108px] left-[6px] h-[620px] w-[660px] bg-[radial-gradient(closest-side,rgba(0,150,0,0.6)_0%,rgba(0,110,0,0.35)_45%,rgba(0,90,0,0)_100%)] max-sm:top-[-22%] max-sm:left-[1%] max-sm:h-[126.5%] max-sm:w-[99.8%]" />

              <Image
                src="/images/services/cube-small-shopify-hero.png"
                alt=""
                width={75}
                height={76}
                className="pointer-events-none absolute top-[33px] left-[103px] h-auto w-[75px] opacity-70 blur-[5px] max-sm:top-[6.7%] max-sm:left-[15.6%] max-sm:w-[11.3%] max-sm:blur-[3px]"
              />

              <Image
                src="/images/services/bag-shopify-hero.png"
                alt="Green Shopify shopping bag"
                width={423}
                height={439}
                priority
                className="pointer-events-none absolute top-[-15px] left-[114px] h-auto w-[423px] max-w-none max-sm:top-[-3.1%] max-sm:left-[17.2%] max-sm:w-[64%]"
              />

              {/* Two copies: sharp at the top, blurring towards the bottom. */}
              <div className="pointer-events-none absolute top-[346px] left-[523px] z-10 grid w-[131px] max-sm:top-[70.6%] max-sm:left-[79.1%] max-sm:w-[19.8%]">
                <div className="col-start-1 row-start-1 mask-[linear-gradient(to_bottom,#000_25%,transparent_70%)]">
                  <Image
                    src="/images/services/cube-large-shopify-hero.png"
                    alt=""
                    width={131}
                    height={123}
                    className="h-auto w-full blur-[1px]"
                  />
                </div>

                <div className="col-start-1 row-start-1 m-[-20px] mask-[linear-gradient(to_bottom,transparent_30%,#000_65%)] p-[20px]">
                  <Image
                    src="/images/services/cube-large-shopify-hero.png"
                    alt=""
                    width={131}
                    height={123}
                    className="h-auto w-full blur-[6px]"
                  />
                </div>
              </div>

              {/* Example product card, decorative only. */}
              <div
                aria-hidden="true"
                className="absolute top-[-10px] left-[476px] z-10 flex w-[170px] flex-col items-center rounded-[15px] bg-white p-[10px] pb-[14px] text-center shadow-[0px_4px_74px_0px_#FFFFFF33] max-sm:top-[-8%] max-sm:right-[-8px] max-sm:left-auto max-sm:origin-top-right max-sm:scale-[0.62]"
              >
                <span className="bg-grey/60 flex h-[92px] w-full items-center justify-center overflow-hidden rounded-[10px]">
                  <Image
                    src="/images/services/insole-shopify-hero.png"
                    alt=""
                    width={97}
                    height={66}
                    className="h-auto w-[97px]"
                  />
                </span>

                <span className="mt-[12px] flex text-[#FFC403]">
                  {Array.from({ length: 5 }, (_, index) => (
                    <HiStar key={index} size={10} />
                  ))}
                </span>

                <span className="mt-[5px] text-[10px] leading-[13px] font-semibold tracking-[-0.02em] text-black">
                  Superfeet All Purpose High <br />
                  Arch Support Insole
                </span>

                <span className="mt-[6px] text-[12px] leading-[16px] font-extrabold tracking-[-0.04em] text-black">
                  £34.99
                </span>

                <span className="mt-[8px] flex h-[28px] w-[140px] items-center justify-center gap-[6px] rounded-full bg-[#0B9A49] text-[8px] font-bold text-white">
                  <HiOutlineShoppingBag size={12} />
                  Add to Cart
                </span>
              </div>

              <div className="gradient-border absolute top-[307px] left-[25px] z-10 flex w-[193px] flex-col items-center rounded-[15px] bg-white/15 px-[10px] py-[18px] text-center backdrop-blur-[20px] [--gradient-border-image:linear-gradient(148.35deg,rgba(255,255,255,0)_11.97%,rgba(255,255,255,0.5)_39.82%,rgba(255,255,255,0)_59.85%)] [--gradient-border-width:1.24px] max-sm:top-[60%] max-sm:left-[-8px] max-sm:w-[140px] max-sm:px-[8px] max-sm:py-[12px]">
                <span className="text-[20px] leading-[26px] font-bold tracking-[-0.05em] whitespace-nowrap text-white max-sm:text-[14px] max-sm:leading-[18px]">
                  Shopify stores <br />
                  from <span className="text-[#3DDC2B]">£3,500.</span>
                </span>

                <span className="mt-[8px] text-[12px] leading-[16px] tracking-[-0.02em] text-white max-sm:mt-[6px] max-sm:text-[10px] max-sm:leading-[13px]">
                  Migration from WooCommerce, Magento or Squarespace included
                  where needed.
                </span>
              </div>
            </div>
          </div>

          <ul className="mt-[86px] flex items-center justify-between gap-[20px] max-xl:hidden">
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

export default ShopifyHero;

import { shopifyBuild, shopifyBuildPoints } from "@/config/common";
import Image from "next/image";
import { LuCircleCheckBig } from "react-icons/lu";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const ShopifyBuild = () => {
  return (
    <>
      <Section
        id="shopify-build"
        className="overflow-hidden bg-[linear-gradient(90deg,#EFF8E1_60%,#F9FCF3_100%)] pt-[120px] max-sm:pt-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                What we build in{" "}
                <span className="text-[#95BF47]">Shopify.</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[28px] max-sm:leading-[30px]"
          />

          <div className="mt-[95px] flex items-start gap-[65px] max-xl:mt-[50px] max-xl:flex-col-reverse max-xl:items-stretch max-xl:gap-[80px] max-sm:mt-[30px] max-sm:gap-[50px]">
            {/* The store runs off the bottom of the section; the tag overlaps its corner.
                On tablets and phones it comes last, under the cards and points. */}
            <div className="grid w-[450px] shrink-0 max-xl:mx-auto max-sm:w-full">
              <div className="col-start-1 row-start-1 h-[645px] overflow-hidden rounded-t-[20px] mask-[linear-gradient(to_bottom,#000_80%,transparent_100%)] max-sm:h-[420px] max-sm:rounded-t-[16px]">
                <Image
                  src="/images/services/store-shopify-build.png"
                  alt="Superfeet online store homepage"
                  width={450}
                  height={645}
                  className="h-auto w-full"
                />
              </div>

              <Image
                src="/images/services/shopify-icon-ecommerce-hero.png"
                alt=""
                width={150}
                height={150}
                className="col-start-1 row-start-1 mt-[-95px] ml-[-40px] size-[150px] rotate-[-20deg] max-sm:mt-[-40px] max-sm:ml-[-10px] max-sm:size-[86px]"
              />
            </div>

            <div className="min-w-0 flex-1 pb-[76px] max-xl:pb-0">
              {/* Runs past the Container to the screen edge. */}
              <div className="mr-[calc((1200px-100vw)/2)] mask-[linear-gradient(to_right,transparent_0%,#000_4%,#000_75%,transparent_100%)] max-xl:-mx-[40px] max-xl:mask-none max-sm:-mx-[20px]">
                <DragMarquee
                  pauseOnHover
                  trackClassName="flex w-max items-stretch"
                  slideClassName="flex shrink-0 pr-[15px] max-sm:pr-[14px]"
                >
                  {shopifyBuild.map(({ id, icon, title, description }) => (
                    <div
                      key={id}
                      className="flex min-h-[315px] w-[275px] flex-col items-start rounded-[20px] bg-white p-[30px] max-sm:min-h-0 max-sm:w-[250px] max-sm:p-[22px]"
                    >
                      <span className="flex size-[67px] shrink-0 items-center justify-center rounded-full bg-[#22C05B] text-white max-sm:size-[54px]">
                        <Image
                          src={icon}
                          alt=""
                          width={60}
                          height={60}
                          draggable={false}
                          className="size-[40px] shrink-0 object-contain max-sm:size-[32px]"
                        />
                      </span>

                      <h3 className="mt-[25px] min-h-[58px] text-[25px] leading-[29px] font-bold tracking-[-0.06em] whitespace-pre-line text-black max-sm:mt-[18px] max-sm:min-h-[52px] max-sm:text-[22px] max-sm:leading-[26px]">
                        {title}
                      </h3>

                      <p className="text-text-body mt-[18px] text-[16px] leading-[21px] tracking-[-0.02em] max-sm:mt-[12px] max-sm:text-[15px] max-sm:leading-[20px]">
                        {description}
                      </p>
                    </div>
                  ))}
                </DragMarquee>
              </div>

              <ul className="mt-[26px] max-sm:mt-[20px]">
                {shopifyBuildPoints.map((point) => (
                  <li
                    key={point}
                    className="flex h-[57px] items-center gap-[10px] border-b border-black/20 text-[22px] tracking-[-0.02em] text-black last:border-b-0 max-xl:h-auto max-xl:min-h-[57px] max-xl:py-[12px] max-sm:min-h-0 max-sm:text-[16px] max-sm:leading-[22px]"
                  >
                    <LuCircleCheckBig
                      size={20}
                      className="shrink-0 text-[#22C05B]"
                    />

                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default ShopifyBuild;

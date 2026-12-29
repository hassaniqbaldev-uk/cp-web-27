import { ecommerceNeeds } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ColorIcon from "../ui/ColorIcon";

const NeedCard = ({ icon, title, description, cta, className = "" }) => (
  <div
    className={`bg-grey/40 relative z-10 flex min-h-[364px] w-[380px] shrink-0 flex-col items-start rounded-[20px] p-[30px] max-xl:min-h-0 max-sm:p-[24px] ${className}`}
  >
    <span className="flex size-[64px] shrink-0 items-center justify-center rounded-full bg-white max-sm:size-[56px]">
      <ColorIcon
        soft
        src={icon}
        className="size-[36px] text-black max-sm:size-[30px]"
      />
    </span>

    <h3 className="mt-[35px] text-[25px] leading-[30px] font-bold tracking-[-0.06em] text-black max-sm:mt-[24px] max-sm:text-[22px] max-sm:leading-[26px]">
      {title}
    </h3>

    <p className="text-text-body mt-[15px] mb-[25px] text-[18px] leading-[24px] tracking-[-0.02em] max-sm:mt-[10px] max-sm:mb-[20px] max-sm:text-[16px] max-sm:leading-[22px]">
      {description}
    </p>

    <div className="mt-auto flex w-full">
      <Button
        href={cta.href}
        className="w-full rounded-full bg-black px-[20px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white uppercase max-sm:py-[12px] max-sm:text-[15px]"
      >
        {cta.label}
      </Button>
    </div>
  </div>
);

const EcommerceNeeds = () => {
  const [rebuild, migration] = ecommerceNeeds;

  return (
    <>
      <Section id="ecommerce-needs" className="pt-[120px] max-sm:pt-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                A new store, a rebuild <br className="sm:max-xl:hidden" />
                <span className="text-black/50">
                  or a move to a new platform
                </span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle={
              <>
                A store is judged on the checkout, not the homepage. Most stores
                we see look fine on the homepage and lose{" "}
                <br className="max-xl:hidden" />
                orders on the product page, the basket and the checkout on a
                phone. So we design the whole route to the sale.
              </>
            }
            subtitleClassName="text-text-body mt-[25px] text-[18px] leading-[24px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[760px] max-sm:mt-[16px] max-sm:text-[16px]"
          />

          {/* Tablets (two at a time) and phones (one): cards slide above the phone image, which sits on the section edge. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {[rebuild, migration].map((need) => (
              <NeedCard key={need.id} {...need} className="h-full w-full" />
            ))}
          </PhoneSlider>

          <div className="mt-[70px] flex items-start justify-between max-xl:mt-[20px] max-xl:justify-center max-sm:mt-[30px]">
            <NeedCard {...rebuild} className="max-xl:hidden" />

            {/* The image and its fade share one grid cell. */}
            <div className="mx-[-44px] mt-[6px] grid w-[527px] shrink-0 max-xl:mx-0 max-xl:mt-0 max-sm:w-full">
              <Image
                src="/images/services/phone-ecommerce-needs.png"
                alt="Footcare online store on a phone"
                width={527}
                height={565}
                className="col-start-1 row-start-1 h-auto w-[527px] max-sm:w-full"
              />

              <span className="pointer-events-none col-start-1 row-start-1 h-[183px] w-[500px] self-end justify-self-center bg-[linear-gradient(to_top,#FFFFFF_0%,rgba(255,255,255,0)_100%)] max-sm:h-[110px] max-sm:w-full" />
            </div>

            <NeedCard {...migration} className="mt-[115px] max-xl:hidden" />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default EcommerceNeeds;

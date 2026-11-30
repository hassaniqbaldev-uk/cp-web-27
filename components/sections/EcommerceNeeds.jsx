import { ecommerceNeeds } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const NeedCard = ({ icon: Icon, title, description, cta, className = "" }) => (
  <div
    className={`bg-grey/40 relative z-10 flex min-h-[364px] w-[380px] shrink-0 flex-col items-start rounded-[20px] p-[30px] max-sm:min-h-0 max-sm:p-[24px] ${className}`}
  >
    <span className="flex size-[64px] shrink-0 items-center justify-center rounded-full bg-white text-black max-sm:size-[56px]">
      <Icon size={34} className="max-sm:size-[28px]" />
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
        <Container className="max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                New store, rebuild or migration: <br />
                <span className="text-black/50">what do you need?</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle={
              <>
                A store is judged on the checkout, not the homepage. Most stores
                we see look fine on the homepage and lose{" "}
                <br className="max-sm:hidden" />
                orders on the product page, the basket and the checkout on a
                phone. So we design the whole route to the sale.
              </>
            }
            subtitleClassName="text-text-body mt-[25px] text-[18px] leading-[24px] tracking-[-0.02em] max-sm:mt-[16px] max-sm:text-[16px]"
          />

          {/* Phones: one card at a time, above the phone image, which sits on the section edge. */}
          <PhoneSlider className="mt-[30px] hidden max-sm:block">
            {[rebuild, migration].map((need) => (
              <NeedCard key={need.id} {...need} className="h-full w-full" />
            ))}
          </PhoneSlider>

          <div className="mt-[70px] flex items-start justify-between max-sm:mt-[30px] max-sm:justify-center">
            <NeedCard {...rebuild} className="max-sm:hidden" />

            {/* The image and its fade share one grid cell. */}
            <div className="mx-[-44px] mt-[6px] grid w-[527px] shrink-0 max-sm:mx-0 max-sm:mt-0 max-sm:w-full">
              <Image
                src="/images/services/phone-ecommerce-needs.png"
                alt="Footcare online store on a phone"
                width={527}
                height={565}
                className="col-start-1 row-start-1 h-auto w-[527px] max-sm:w-full"
              />

              <span className="pointer-events-none col-start-1 row-start-1 h-[183px] w-[500px] self-end justify-self-center bg-[linear-gradient(to_top,#FFFFFF_0%,rgba(255,255,255,0)_100%)] max-sm:h-[110px] max-sm:w-full" />
            </div>

            <NeedCard {...migration} className="mt-[115px] max-sm:hidden" />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default EcommerceNeeds;

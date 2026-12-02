import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const MetaAdsOffer = () => {
  return (
    <>
      <Section
        id="meta-ads-offer"
        className="py-[120px] max-xl:pb-[160px] max-sm:py-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex h-[392px] items-center justify-between rounded-[20px] bg-[linear-gradient(90deg,var(--color-blue)_36%,#BFD5FF_70%)] pr-[77px] pl-[60px] max-xl:h-auto max-xl:flex-col max-xl:items-stretch max-xl:gap-[35px] max-xl:bg-[linear-gradient(180deg,var(--color-blue)_50%,#BFD5FF_85%)] max-xl:px-[40px] max-xl:pt-[60px] max-sm:gap-[24px] max-sm:px-[16px] max-sm:pt-[45px]">
            <SectionHeading
              className="max-xl:text-center"
              title={
                <>
                  Social ads work when <br className="max-xl:hidden" />
                  the offer is specific.
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
              subtitle="People on Facebook and Instagram were not looking for you. A generic “get in touch” does not survive that. A specific, low-effort offer does: a free review, a sample, a guide, a first lesson. We build the ad, the page and the follow-up around one offer, and we test creative before we test audiences."
              subtitleClassName="mt-[25px] max-w-[490px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[640px] max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            {/* Taller than the panel, so it pokes out above and below. Tablets and
                phones sit it under the text, poking out at the bottom. */}
            <Image
              src="/images/services/phones-meta-ads-offer.png"
              alt="Example Instagram and Reels ads on two phones"
              width={453}
              height={451}
              className="h-auto w-[453px] shrink-0 max-xl:mb-[-60px] max-xl:w-[400px] max-xl:self-center max-sm:mb-[-40px] max-sm:w-[300px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default MetaAdsOffer;

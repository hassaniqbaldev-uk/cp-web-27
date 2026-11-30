import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const MetaAdsOffer = () => {
  return (
    <>
      <Section id="meta-ads-offer" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-sm:px-[20px]">
          <div className="flex h-[392px] items-center justify-between rounded-[20px] bg-[linear-gradient(90deg,var(--color-blue)_36%,#BFD5FF_70%)] pr-[77px] pl-[60px] max-sm:h-auto max-sm:flex-col max-sm:items-stretch max-sm:gap-[24px] max-sm:bg-[linear-gradient(180deg,var(--color-blue)_50%,#BFD5FF_85%)] max-sm:px-[16px] max-sm:pt-[45px]">
            <SectionHeading
              className="max-sm:text-center"
              title={
                <>
                  Social ads work when <br className="max-sm:hidden" />
                  the offer is specific.
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-sm:text-[30px] max-sm:leading-[32px] max-sm:text-balance max-sm:whitespace-normal"
              subtitle="People on Facebook and Instagram were not looking for you. A generic “get in touch” does not survive that. A specific, low-effort offer does: a free review, a sample, a guide, a first lesson. We build the ad, the page and the follow-up around one offer, and we test creative before we test audiences."
              subtitleClassName="mt-[25px] max-w-[490px] text-[18px] leading-[28px] tracking-[-0.02em] text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            {/* Taller than the panel, so it pokes out above and below. Phones sit
                it under the text, poking out at the bottom. */}
            <Image
              src="/images/services/phones-meta-ads-offer.png"
              alt="Example Instagram and Reels ads on two phones"
              width={453}
              height={451}
              className="h-auto w-[453px] shrink-0 max-sm:mb-[-40px] max-sm:w-[300px] max-sm:self-center"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default MetaAdsOffer;

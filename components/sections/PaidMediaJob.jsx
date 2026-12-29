import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const PaidMediaJob = () => {
  return (
    <>
      <Section
        id="paid-media-job"
        className="pb-[120px] max-xl:pb-[160px] max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-blue flex h-[403px] items-center justify-between rounded-[20px] bg-[radial-gradient(32%_85%_at_71%_42%,#94B9FF_0%,rgba(148,185,255,0.75)_40%,rgba(148,185,255,0)_100%)] pr-[124px] pl-[70px] max-xl:h-auto max-xl:flex-col max-xl:items-stretch max-xl:gap-[35px] max-xl:bg-[radial-gradient(80%_40%_at_50%_80%,#94B9FF_0%,rgba(148,185,255,0.75)_40%,rgba(148,185,255,0)_100%)] max-xl:px-[40px] max-xl:pt-[60px] max-sm:gap-[24px] max-sm:px-[16px] max-sm:pt-[45px]">
            <SectionHeading
              className="max-xl:text-center"
              title={
                <>
                  Ads and landing pages, <br className="max-xl:hidden" />
                  planned together
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
              subtitle="A well-managed account can still lose money if the page it sends people to was built for something else. We plan the campaign and the landing page together and measure what the business cares about: qualified leads, sales or revenue."
              subtitleClassName="mt-[20px] max-w-[535px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            {/* Taller than the panel, so it pokes out above and below. Tablets and
                phones sit it under the text, poking out at the bottom. */}
            <Image
              src="/images/services/ad-paid-media-job.png"
              alt="3D ad badge with a pound coin"
              width={427}
              height={439}
              className="h-auto w-[427px] shrink-0 max-xl:mb-[-60px] max-xl:w-[340px] max-xl:self-center max-sm:mb-[-40px] max-sm:w-[260px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default PaidMediaJob;

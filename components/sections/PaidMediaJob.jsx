import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const PaidMediaJob = () => {
  return (
    <>
      <Section id="paid-media-job" className="pb-[120px] max-sm:pb-[80px]">
        <Container className="max-sm:px-[20px]">
          <div className="bg-blue flex h-[403px] items-center justify-between rounded-[20px] bg-[radial-gradient(32%_85%_at_71%_42%,#94B9FF_0%,rgba(148,185,255,0.75)_40%,rgba(148,185,255,0)_100%)] pr-[124px] pl-[70px] max-sm:h-auto max-sm:flex-col max-sm:items-stretch max-sm:gap-[24px] max-sm:bg-[radial-gradient(80%_40%_at_50%_80%,#94B9FF_0%,rgba(148,185,255,0.75)_40%,rgba(148,185,255,0)_100%)] max-sm:px-[16px] max-sm:pt-[45px]">
            <SectionHeading
              className="max-sm:text-center"
              title={
                <>
                  The ad is only <br className="max-sm:hidden" />
                  half the job.
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-sm:text-[30px] max-sm:leading-[32px] max-sm:text-balance max-sm:whitespace-normal"
              subtitle="A well-managed account can still lose money if the page it sends people to was built for something else. We plan the campaign and the landing page together and measure what the business cares about: qualified leads, sales or revenue."
              subtitleClassName="mt-[20px] max-w-[535px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            {/* Taller than the panel, so it pokes out above and below. Phones sit
                it under the text, poking out at the bottom. */}
            <Image
              src="/images/services/ad-paid-media-job.png"
              alt="3D ad badge with a pound coin"
              width={427}
              height={439}
              className="h-auto w-[427px] shrink-0 max-sm:mb-[-40px] max-sm:w-[260px] max-sm:self-center"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default PaidMediaJob;

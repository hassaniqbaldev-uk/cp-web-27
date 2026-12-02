import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const PrintEventsQuote = () => {
  return (
    <>
      <Section id="print-events-quote" className="pb-[120px] max-sm:pb-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-blue flex h-[372px] items-center justify-between overflow-hidden rounded-[30px] pr-[42px] pl-[60px] max-xl:h-auto max-xl:flex-col max-xl:items-stretch max-xl:gap-[30px] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[20px] max-sm:gap-[20px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[10px]">
            <div className="flex flex-col items-start max-xl:items-center max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    Send us the piece, sizes and{" "}
                    <br className="max-xl:hidden" />
                    deadline. We’ll confirm the cost{" "}
                    <br className="max-xl:hidden" />
                    and what we need from you.
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[28px] max-sm:leading-[31px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[45px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[24px] max-sm:px-[18px] max-sm:py-[12px] max-sm:text-[14px] max-sm:whitespace-nowrap"
                >
                  Tell us what you need printed
                </Button>
              </div>
            </div>

            <Image
              src="/images/services/pound-print-events-quote.png"
              alt=""
              width={447}
              height={373}
              className="h-[373px] w-[447px] shrink-0 object-contain max-xl:h-auto max-xl:w-[340px] max-xl:self-center max-sm:w-[260px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default PrintEventsQuote;

import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const PaidMediaCheck = () => {
  return (
    <>
      <Section id="paid-media-check" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-sm:px-[20px]">
          <div className="bg-dark-pink relative flex min-h-[423px] items-center justify-between overflow-hidden rounded-[30px] pr-[55px] pl-[70px] max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch max-sm:gap-[30px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[24px]">
            <Starfield className="absolute right-[0px] bottom-[-70px] z-0 h-[280px] w-[700px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:w-[400px]" />

            <div className="relative z-10 flex flex-col items-start max-sm:items-center max-sm:text-center">
              <SectionHeading
                title={
                  <>
                    Running ads to a <br className="max-sm:hidden" />
                    homepage?
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-sm:text-[30px] max-sm:leading-[32px] max-sm:text-balance max-sm:whitespace-normal"
                subtitle={
                  <>
                    Send us the account and the page{" "}
                    <br className="max-sm:hidden" />
                    and we will show you the mismatch.
                  </>
                }
                subtitleClassName="mt-[20px] text-[22px] leading-[33px] tracking-[-0.02em] whitespace-nowrap text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px] max-sm:whitespace-normal"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[62px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:mt-[24px] max-sm:px-[18px] max-sm:py-[12px] max-sm:text-[14px] [&:active]:bg-black! [&:hover]:bg-black!"
                >
                  Show us the campaign and page
                </Button>
              </div>
            </div>

            <Image
              src="/images/services/mismatch-paid-media-check.png"
              alt="An ad and a homepage that don’t match on visuals or message"
              width={646}
              height={309}
              className="relative z-10 h-auto w-[646px] shrink-0 max-sm:w-full"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default PaidMediaCheck;

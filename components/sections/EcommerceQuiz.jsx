import Button from "../ui/Button";
import { Container } from "../ui/Container";
import PlatformQuiz from "../ui/PlatformQuiz";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const EcommerceQuiz = () => {
  return (
    <>
      <Section
        id="ecommerce-quiz"
        className="pt-[120px] pb-[180px] max-xl:pt-[40px] max-xl:pb-[120px] max-sm:pt-0 max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-orange relative flex items-start justify-between overflow-hidden rounded-[30px] py-[30px] pr-[30px] pl-[60px] max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-xl:px-[30px] max-xl:pt-[60px] max-sm:gap-[30px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:pt-[40px] max-sm:pb-[16px]">
            <Starfield className="absolute bottom-[-30px] left-[0px] z-0 h-[147px] w-[508px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-xl:top-[-30px] max-xl:bottom-auto max-xl:w-full" />

            <div className="relative z-10 flex w-[400px] flex-col items-start pt-[30px] max-xl:w-full max-xl:items-center max-xl:pt-0 max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    Not sure which <br />
                    platform fits?
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] text-white max-sm:text-[30px] max-sm:leading-[32px]"
                subtitle="Answer 4 quick questions and we’ll point you in the right direction."
                subtitleClassName="mt-[20px] max-w-[350px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[40px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:mt-[24px] max-sm:px-[20px] max-sm:py-[12px] max-sm:text-[14px]"
                >
                  Show us the campaign and page
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-[637px] rounded-[25px] bg-white p-[25px] max-xl:w-full max-sm:rounded-[16px] max-sm:p-[18px]">
              <PlatformQuiz />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default EcommerceQuiz;

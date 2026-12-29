import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const GoogleAdsClick = () => {
  return (
    <>
      <Section id="google-ads-click" className="pb-[120px] max-sm:pb-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex min-h-[447px] items-center justify-between rounded-[20px] bg-[linear-gradient(90deg,var(--color-blue)_36%,#BFD5FF_70%)] pr-[107px] pl-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-xl:bg-[linear-gradient(180deg,var(--color-blue)_45%,#BFD5FF_85%)] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[40px] max-sm:gap-[30px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[30px]">
            <div className="flex flex-col items-start max-xl:items-center max-xl:text-center">
              <SectionHeading
                title="The landing page decides if the click pays."
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
                subtitle="A well-managed account still loses money if the ad sends people to a homepage built for something else. We write the ad and the landing page as one thing, so the page says what the search asked for. Then we track what happens next: forms, calls, bookings and sales."
                subtitleClassName="mt-[20px] max-w-[575px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[40px] rounded-full bg-white px-[47px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[24px] max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  Talk through your store
                </Button>
              </div>
            </div>

            {/* Pokes out above the panel; the shadow sits behind the logo's feet.
                Tablets and phones sit it under the text instead. */}
            <div className="mt-[-15px] grid w-[400px] shrink-0 self-start max-xl:mt-0 max-xl:w-[300px] max-xl:self-center max-sm:w-[220px]">
              <span className="col-start-1 row-start-1 mb-[-5px] ml-[40px] h-[45px] w-[400px] self-end rounded-[50%] bg-black/20 blur-[22px] max-xl:ml-[30px] max-xl:h-[35px] max-xl:w-[300px] max-sm:ml-[22px] max-sm:h-[25px] max-sm:w-[220px] max-sm:blur-[14px]" />

              <Image
                src="/images/services/ads-logo-google-ads-click.png"
                alt="Google Ads logo"
                width={400}
                height={396}
                className="relative col-start-1 row-start-1 h-auto w-[400px] max-xl:w-[300px] max-sm:w-[220px]"
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default GoogleAdsClick;

import { googleAdsChecks } from "@/config/common";
import { FcGoogle } from "react-icons/fc";
import { HiMagnifyingGlass } from "react-icons/hi2";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const GoogleAdsCheck = () => {
  return (
    <>
      <Section id="google-ads-check" className="pb-[120px] max-sm:pb-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-dark-pink flex min-h-[423px] items-center justify-between rounded-[30px] pr-[52px] pl-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[45px] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[40px] max-sm:gap-[30px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[16px]">
            <div className="flex flex-col items-start max-xl:items-center max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    See where your ad <br className="max-xl:hidden" />
                    budget goes.
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
                subtitle={
                  <>
                    Share your ad account and landing{" "}
                    <br className="max-xl:hidden" />
                    page. We’ll break it down.
                  </>
                }
                subtitleClassName="mt-[20px] text-[22px] leading-[33px] tracking-[-0.02em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[62px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-xl:mt-[35px] max-sm:mt-[24px] max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px] [&:active]:bg-black! [&:hover]:bg-black!"
                >
                  Get a free ads review
                </Button>
              </div>
            </div>

            <div className="flex items-stretch max-xl:self-center max-sm:flex-col max-sm:gap-[12px] max-sm:self-stretch">
              {/* Example search ad, decorative only. */}
              <div
                aria-hidden="true"
                className="flex h-[323px] w-[292px] flex-col overflow-hidden rounded-[20px] bg-white max-sm:h-auto max-sm:w-full max-sm:rounded-[16px]"
              >
                <div className="flex h-[31px] shrink-0 items-center gap-[7px] bg-[#E7E7E7] px-[17px]">
                  <span className="size-[11px] rounded-full bg-[#F83E3E]" />
                  <span className="size-[11px] rounded-full bg-[#FDBC14]" />
                  <span className="size-[11px] rounded-full bg-[#22C05B]" />
                </div>

                <div className="flex flex-1 flex-col gap-[11px] px-[14px] pt-[14px] pb-[16px]">
                  <div className="flex h-[37px] shrink-0 items-center gap-[13px] rounded-[12px] bg-[#F7F7F7] px-[11px] text-[14px] tracking-[-0.02em] text-black/60">
                    <FcGoogle size={21} className="shrink-0" />
                    plumber near me
                    <HiMagnifyingGlass size={17} className="ml-auto shrink-0" />
                  </div>

                  <div className="bg-grey/60 flex flex-1 flex-col items-start rounded-[17px] p-[20px] max-sm:p-[16px]">
                    <span className="bg-orange rounded-full px-[10px] py-[2px] text-[11px] leading-[17px] text-white">
                      Ad
                    </span>

                    <span className="mt-[10px] text-[16px] leading-[20px] font-bold tracking-[-0.03em] whitespace-normal text-black">
                      Emergency Plumber Near You | Fixed Prices
                    </span>

                    <span className="text-text-body mt-[10px] text-[12px] leading-[18px] tracking-[-0.02em]">
                      Local, qualified plumbers. Clear prices before we start
                      and no hidden call-out fees. Book online in 60 seconds.
                    </span>
                  </div>
                </div>
              </div>

              <ul className="flex flex-col justify-between max-sm:grid max-sm:grid-cols-2 max-sm:gap-[8px]">
                {googleAdsChecks.map(
                  ({ id, icon: Icon, iconClassName, title }) => (
                    <li key={id} className="flex items-center max-sm:min-w-0">
                      <span className="w-[117px] border-t-2 border-dashed border-white max-lg:w-[70px] max-sm:hidden" />

                      <span className="z-10 mr-[-5px] ml-[-5px] size-[10px] shrink-0 rounded-full bg-white max-sm:hidden" />

                      <div className="flex h-[72px] w-[211px] items-center gap-[13px] rounded-[15px] bg-white px-[14px] max-sm:h-[60px] max-sm:w-full max-sm:gap-[8px] max-sm:rounded-[12px] max-sm:px-[8px]">
                        <span
                          className={`flex size-[44px] shrink-0 items-center justify-center rounded-full text-white max-sm:size-[36px] ${iconClassName}`}
                        >
                          <Icon size={22} className="max-sm:size-[18px]" />
                        </span>

                        <span className="text-[16px] leading-[17px] font-medium tracking-[-0.02em] whitespace-pre-line text-black max-sm:text-[14px] max-sm:leading-[16px]">
                          {title}
                        </span>
                      </div>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default GoogleAdsCheck;

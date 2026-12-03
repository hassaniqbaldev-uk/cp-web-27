import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const ShopifyNative = () => {
  return (
    <>
      <Section id="shopify-native" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex min-h-[429px] items-end justify-between rounded-[30px] bg-[linear-gradient(90deg,#95BF47_39.57%,#DAEFB3_105.92%)] pr-[87px] pl-[56px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[35px] max-xl:bg-[linear-gradient(180deg,#95BF47_55%,#DAEFB3_110%)] max-xl:px-[40px] max-xl:pt-[60px] max-sm:gap-[24px] max-sm:rounded-[20px] max-sm:px-[18px] max-sm:pt-[40px]">
            <div className="flex flex-col items-start self-center max-xl:items-center max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    Native first, apps where <br className="max-xl:hidden" />
                    they earn their place.
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[28px] max-sm:leading-[31px]"
                subtitle="Shopify does a lot on its own. We build the theme to carry the range, use native features where they exist, and name every app in the scope with the reason for it, so you know what the store costs to run before you commit. Fewer apps means a faster store and a smaller monthly bill."
                subtitleClassName="mt-[18px] max-w-[500px] text-[18px] leading-[23px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[23px]"
              />

              <div className="flex">
                <Button
                  href="#shopify-pricing"
                  className="mt-[30px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[24px] max-sm:px-[20px] max-sm:py-[12px] max-sm:text-[14px]"
                >
                  See what a store costs to run
                </Button>
              </div>
            </div>

            {/* Pokes out above the panel; on tablets and phones it sits on the panel bottom. */}
            <Image
              src="/images/services/phone-shopify-native.png"
              alt="Shopify new order notification on a phone"
              width={464}
              height={449}
              className="mt-[-20px] h-auto w-[464px] shrink-0 max-xl:mx-auto max-xl:mt-0 max-xl:w-[400px] max-sm:w-[300px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default ShopifyNative;

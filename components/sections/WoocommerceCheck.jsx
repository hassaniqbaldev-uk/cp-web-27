import { woocommerceChecks } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import ProductCheckForm from "../ui/ProductCheckForm";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WoocommerceCheck = () => {
  return (
    <>
      <Section id="woocommerce-check" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-orange rounded-[30px] px-[57px] py-[52px] max-xl:px-[40px] max-xl:py-[60px] max-sm:rounded-[20px] max-sm:px-[16px] max-sm:py-[40px]">
            <div className="flex items-start justify-between max-xl:flex-col max-xl:items-center max-xl:gap-[50px] max-sm:items-stretch max-sm:gap-[30px]">
              <SectionHeading
                className="pt-[42px] max-xl:pt-0 max-xl:text-center"
                title={
                  <>
                    Show us your hardest <br className="max-xl:hidden" />
                    product to sell.
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[30px] max-sm:leading-[32px]"
                subtitle="Send us your store URL and tell us which product is hardest to sell online. We’ll show you what we’d build to make it work."
                subtitleClassName="mt-[20px] max-w-[430px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[600px] max-xl:text-balance max-sm:max-w-[430px] max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
              />

              <div className="flex items-start max-sm:flex-col max-sm:items-stretch max-sm:gap-[20px]">
                <Image
                  src="/images/services/browser-footcare-product-woocommerce-check.png"
                  alt="Example made-to-measure product page in a browser"
                  width={362}
                  height={303}
                  className="h-[303px] w-[362px] shrink-0 object-contain max-sm:mx-auto max-sm:h-auto max-sm:w-[260px]"
                />

                <ul className="flex flex-col gap-[29px] pt-[61px] max-sm:gap-[10px] max-sm:pt-0">
                  {woocommerceChecks.map(
                    ({ id, icon: Icon, iconClassName, title }) => (
                      <li key={id} className="flex items-center">
                        <span className="w-[47px] border-t border-dashed border-white max-sm:hidden" />

                        <span className="z-10 mr-[-4px] ml-[-4px] size-[8px] shrink-0 rounded-full bg-white max-sm:hidden" />

                        <div className="flex h-[76px] w-[192px] items-center gap-[13px] rounded-[16.5px] bg-white px-[14px] max-sm:h-[60px] max-sm:w-full max-sm:gap-[12px] max-sm:rounded-[12px] max-sm:px-[10px]">
                          <span
                            className={`flex size-[47px] shrink-0 items-center justify-center rounded-full text-white max-sm:size-[40px] ${iconClassName}`}
                          >
                            <Icon className="size-[16px] max-sm:size-[20px]" />
                          </span>

                          <span className="text-[15px] leading-[17.67px] font-medium tracking-[-0.03em] whitespace-pre-line text-black max-sm:text-[15px] max-sm:leading-[18px] max-sm:whitespace-normal">
                            {title}
                          </span>
                        </div>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-[41px] max-sm:mt-[30px]">
              <ProductCheckForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WoocommerceCheck;

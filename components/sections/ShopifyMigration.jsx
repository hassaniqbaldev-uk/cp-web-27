import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const ShopifyMigration = () => {
  return (
    <>
      <Section id="shopify-migration" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-blue flex min-h-[426px] items-center justify-between rounded-[20px] pr-[47px] pl-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[40px] max-sm:gap-[30px] max-sm:px-[18px] max-sm:pt-[40px] max-sm:pb-[24px]">
            <div className="flex flex-col items-start max-xl:items-center max-xl:text-center">
              <SectionHeading
                title={
                  <>
                    Migrating to Shopify <br className="max-xl:hidden" />
                    or stuck with a theme <br className="max-xl:hidden" />
                    that fights the range? <br className="max-xl:hidden" />
                    Send us the store URL.
                  </>
                }
                titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[26px] max-sm:leading-[30px]"
              />

              <div className="flex">
                <Button
                  href="/contact"
                  className="mt-[40px] rounded-full bg-white px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[24px] max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  Get a migration quote
                </Button>
              </div>
            </div>

            <Image
              src="/images/services/browsers-shopify-migration.png"
              alt="A limited theme moving to a new Shopify store"
              width={616}
              height={347}
              className="h-auto w-[616px] max-w-full shrink-0 max-xl:self-center max-sm:w-full"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default ShopifyMigration;

import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WoocommerceBuilt = () => {
  return (
    <>
      <Section
        id="woocommerce-built"
        className="py-[120px] max-sm:pt-[110px] max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex min-h-[394px] items-center justify-between rounded-[30px] bg-[linear-gradient(90deg,#973EEF_25.92%,#F6ECFF_100%)] pr-[113px] pl-[80px] max-xl:min-h-0 max-xl:flex-col-reverse max-xl:bg-[linear-gradient(0deg,#973EEF_55%,#F6ECFF_100%)] max-xl:px-[40px] max-xl:pb-[60px] max-sm:rounded-[20px] max-sm:px-[18px] max-sm:pb-[34px]">
            <SectionHeading
              className="max-xl:text-center"
              title={
                <>
                  Built around your <br className="max-xl:hidden" />
                  products, not a template.
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-xl:text-balance max-xl:whitespace-normal max-sm:text-[28px] max-sm:leading-[31px]"
              subtitle="Most store themes assume every product has a price, a size and a colour. Real catalogues have made-to-measure pricing, add-ons, trade accounts and bundles. We start with your hardest product and build the store around it, so the easy ones take care of themselves."
              subtitleClassName="mt-[20px] max-w-[500px] max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance text-[18px] leading-[23px] tracking-[-0.02em] text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[23px]"
            />

            {/* Pokes out above the panel (on tablets and phones too, above the text). */}
            <Image
              src="/images/services/bag-woocommerce-built.png"
              alt=""
              width={384}
              height={389}
              className="mt-[-25px] mb-[31px] h-auto w-[384px] shrink-0 self-start max-xl:mt-[-60px] max-xl:mb-[20px] max-xl:self-center max-sm:mb-[10px] max-sm:w-[210px]"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WoocommerceBuilt;

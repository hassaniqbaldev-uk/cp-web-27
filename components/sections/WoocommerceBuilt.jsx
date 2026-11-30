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
        <Container className="max-sm:px-[20px]">
          <div className="flex min-h-[394px] items-center justify-between rounded-[30px] bg-[linear-gradient(90deg,#973EEF_25.92%,#F6ECFF_100%)] pr-[113px] pl-[80px] max-sm:min-h-0 max-sm:flex-col-reverse max-sm:rounded-[20px] max-sm:bg-[linear-gradient(0deg,#973EEF_55%,#F6ECFF_100%)] max-sm:px-[18px] max-sm:pb-[34px]">
            <SectionHeading
              className="max-sm:text-center"
              title={
                <>
                  Built around your <br className="max-sm:hidden" />
                  products, not a template.
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white max-sm:text-[28px] max-sm:leading-[31px] max-sm:text-balance max-sm:whitespace-normal"
              subtitle="Most store themes assume every product has a price, a size and a colour. Real catalogues have made-to-measure pricing, add-ons, trade accounts and bundles. We start with your hardest product and build the store around it, so the easy ones take care of themselves."
              subtitleClassName="mt-[20px] max-w-[500px] text-[18px] leading-[23px] tracking-[-0.02em] text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[23px]"
            />

            {/* Pokes out above the panel (on phones too, above the text). */}
            <Image
              src="/images/services/bag-woocommerce-built.png"
              alt=""
              width={384}
              height={389}
              className="mt-[-25px] mb-[31px] h-auto w-[384px] shrink-0 self-start max-sm:mt-[-60px] max-sm:mb-[10px] max-sm:w-[210px] max-sm:self-center"
            />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WoocommerceBuilt;

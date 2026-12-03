import AuditForm from "../ui/AuditForm";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const ShopifyAudit = () => {
  return (
    <>
      <Section id="shopify-audit" className="pt-[120px] max-sm:pt-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex items-start justify-between rounded-[20px] bg-[#0A0616] px-[55px] pt-[64px] pb-[55px] max-xl:flex-col max-xl:items-center max-xl:gap-[40px] max-xl:px-[40px] max-xl:pt-[60px] max-xl:pb-[45px] max-sm:items-stretch max-sm:gap-[30px] max-sm:px-[16px] max-sm:pt-[40px] max-sm:pb-[24px]">
            <SectionHeading
              className="max-xl:text-center"
              label="Free website audit"
              labelClassName="text-[22px] leading-[28px] tracking-[-0.02em] text-white uppercase max-sm:text-[15px] max-sm:leading-[20px]"
              title={
                <>
                  Not sure what to fix first? <br className="max-xl:hidden" />
                  <span className="text-blue">Send a URL.</span>
                </>
              }
              titleClassName="mt-[10px] text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
              subtitle={
                <>
                  A senior person records a short review of what{" "}
                  <br className="max-xl:hidden" />
                  we would change first. No call, no finished brief.
                </>
              }
              subtitleClassName="mt-[20px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-xl:mx-auto max-xl:max-w-[640px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            <div className="w-[424px] shrink-0 max-xl:w-full max-xl:max-w-[600px] max-sm:max-w-none">
              <AuditForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default ShopifyAudit;

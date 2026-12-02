import { ecommercePlatformRows, ecommercePlatforms } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// On tablets and phones each card shows its own row labels, since the label
// column is hidden.
const cards = ecommercePlatforms.map(
  ({
    id,
    name,
    icon: Icon,
    iconClassName,
    headerClassName,
    buttonClassName,
    values,
    cta,
  }) => (
    <div
      key={id}
      className={`w-[411px] rounded-[20px] max-xl:flex max-xl:h-full max-xl:w-full max-xl:flex-col ${headerClassName}`}
    >
      <div className="flex h-[91px] items-center gap-[12px] px-[15px] max-sm:h-[74px]">
        <span className="flex size-[64px] shrink-0 items-center justify-center rounded-full bg-white max-sm:size-[50px]">
          <Icon size={38} className={`max-sm:size-[28px] ${iconClassName}`} />
        </span>

        <h3 className="text-[35px] leading-[40px] font-bold tracking-[-0.06em] text-white max-lg:text-[30px] max-sm:text-[28px] max-sm:leading-[32px]">
          {name}
        </h3>
      </div>

      <div className="rounded-[20px] bg-white px-[20px] pb-[35px] max-xl:flex max-xl:flex-1 max-xl:flex-col max-sm:px-[16px] max-sm:pb-[24px]">
        <dl>
          {ecommercePlatformRows.map(({ id: rowId, label }) => (
            <div
              key={rowId}
              className="flex h-[100px] items-center border-b border-black/15 px-[21px] last:border-b-0 max-xl:h-auto max-xl:flex-col max-xl:items-start max-xl:gap-[4px] max-xl:px-[6px] max-xl:py-[16px] max-sm:py-[14px]"
            >
              <dt className="sr-only max-xl:not-sr-only max-xl:text-[14px] max-xl:font-bold max-xl:tracking-[-0.02em] max-xl:text-black/50 max-xl:uppercase max-sm:text-[13px]">
                {label}
              </dt>

              <dd className="text-[16px] leading-[21px] tracking-[-0.02em] text-black max-sm:text-[15px] max-sm:leading-[20px]">
                {values[rowId]}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex px-[21px] max-xl:mt-auto max-xl:px-0 max-xl:pt-[10px] max-sm:pt-[6px]">
          <Button
            href={cta.href}
            className={`w-full rounded-full px-[20px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white uppercase max-sm:py-[12px] max-sm:text-[15px] ${buttonClassName}`}
          >
            {cta.label}
          </Button>
        </div>
      </div>
    </div>
  ),
);

const EcommercePlatforms = () => {
  return (
    <>
      <Section
        id="ecommerce-platforms"
        className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-web-design-case-studies.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                <span className="text-[#95BF47]">Shopify</span> or{" "}
                <span className="text-[#9B5C8F]">WooCommerce:</span>{" "}
                <br className="max-xl:hidden" />
                which is right for your store?
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
          />

          <div className="mt-[55px] flex items-start justify-between max-xl:hidden">
            {/* Labels start level with the first row, below the headers. Each
                row repeats its label for screen readers, so these are hidden. */}
            <ul
              aria-hidden="true"
              className="mt-[91px] flex flex-col gap-[2px]"
            >
              {ecommercePlatformRows.map(({ id, label }) => (
                <li key={id} className="flex items-center">
                  <span className="flex h-[98px] w-[325px] items-center rounded-full bg-black px-[40px] text-[20px] font-bold tracking-[-0.02em] text-white">
                    {label}
                  </span>

                  <span className="ml-[-3px] h-[26px] w-[20px] bg-black [clip-path:polygon(0_0,100%_50%,0_100%)]" />
                </li>
              ))}
            </ul>

            {cards}
          </div>

          {/* Tablets: both platforms side by side. */}
          <div className="mt-[50px] hidden grid-cols-2 gap-[20px] max-xl:grid max-sm:hidden">
            {cards}
          </div>

          {/* Phones: one platform at a time. */}
          <PhoneSlider className="mt-[30px] hidden max-sm:block">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default EcommercePlatforms;

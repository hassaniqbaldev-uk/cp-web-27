import { woocommerceFit } from "@/config/common";
import Link from "next/link";
import { LuCircleCheckBig } from "react-icons/lu";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ColorIcon from "../ui/ColorIcon";

const cards = woocommerceFit.map(
  ({ id, icon, title, points, dark, showNote }) => (
    <div
      key={id}
      className={`flex h-full min-h-[489px] flex-col items-start rounded-[30px] p-[45px] shadow-[16px_16px_150px_0px_#0000003B] max-xl:min-h-0 max-xl:shadow-none max-sm:rounded-[20px] max-sm:p-[24px] ${
        dark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <ColorIcon
        soft
        src={icon}
        className={`ml-[-4px] size-[56px] max-sm:size-[44px] ${dark ? "text-white" : "text-black"}`}
      />

      <h3 className="mt-[38px] text-[35px] leading-[42px] font-bold tracking-[-0.06em] max-sm:mt-[24px] max-sm:text-[26px] max-sm:leading-[30px]">
        {title}
      </h3>

      <ul className="mt-[25px] flex flex-col gap-[18px] max-sm:mt-[18px] max-sm:gap-[12px]">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-[12px] text-[18px] leading-[25px] font-medium tracking-[-0.02em] max-sm:gap-[10px] max-sm:text-[16px] max-sm:leading-[22px]"
          >
            <LuCircleCheckBig
              size={20}
              className="text-blue mt-[2px] shrink-0"
            />

            {point}
          </li>
        ))}
      </ul>

      {showNote && (
        <p className="mt-[40px] w-full rounded-full bg-white/35 px-[20px] py-[12px] text-[14px] leading-[21px] tracking-[-0.02em] whitespace-nowrap max-sm:mt-[24px] max-sm:rounded-[14px] max-sm:px-[16px] max-sm:text-[13px] max-sm:leading-[19px] max-sm:whitespace-normal">
          We build both. See{" "}
          <Link
            href="/services/shopify"
            className="text-[#34D17B] hover:underline"
          >
            Shopify
          </Link>{" "}
          or the comparison on the{" "}
          <Link
            href="/services/ecommerce#ecommerce-platforms"
            className="text-orange hover:underline"
          >
            Ecommerce
          </Link>{" "}
          page.
        </p>
      )}
    </div>
  ),
);

const WoocommerceFit = () => {
  return (
    <>
      <Section
        id="woocommerce-fit"
        className="bg-grey/40 overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title="WooCommerce, or shopify"
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
          />

          <ul className="mt-[60px] grid grid-cols-2 gap-[30px] max-xl:hidden">
            {cards.map((card, index) => (
              <li key={card.key} className={index === 0 ? "z-10" : ""}>
                {card}
              </li>
            ))}
          </ul>

          {/* Tablets and phones: one card at a time. */}
          <PhoneSlider
            tabletPerView={1}
            className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]"
          >
            {cards}
          </PhoneSlider>

          <div className="mt-[50px] flex justify-center max-sm:mt-[10px]">
            <Button
              href="/contact"
              className="w-[494px] rounded-full bg-black px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:w-full max-sm:py-[12px] max-sm:text-[15px]"
            >
              Talk through your store
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WoocommerceFit;

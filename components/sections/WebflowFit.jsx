import { webflowFit } from "@/config/common";
import Image from "next/image";
import Link from "next/link";
import { LuCircleCheckBig } from "react-icons/lu";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Phones drop the big shadows, since the slider would clip them.
const cards = webflowFit.map(
  ({ id, title, points, image, imageAlt, className, iconClassName }) => (
    <div
      key={id}
      className={`relative flex min-h-[671px] flex-col rounded-[20px] px-[60px] pt-[70px] pb-[62px] before:absolute before:inset-0 before:-z-10 before:rounded-[20px] ${className} max-sm:h-full max-sm:min-h-0 max-sm:px-[22px] max-sm:pt-[36px] max-sm:pb-[24px] max-sm:before:shadow-none`}
    >
      <h3 className="text-[45px] leading-[50px] font-bold tracking-[-0.06em] whitespace-nowrap max-sm:text-[28px] max-sm:leading-[32px] max-sm:whitespace-normal">
        {title}
      </h3>

      <ul className="mt-[26px] flex flex-col gap-[14px] max-sm:mt-[18px] max-sm:gap-[12px]">
        {points.map(({ text, link }) => (
          <li
            key={text}
            className="flex items-start gap-[14px] text-[18px] leading-[25px] tracking-[-0.02em] whitespace-nowrap max-sm:gap-[10px] max-sm:text-[16px] max-sm:leading-[22px] max-sm:whitespace-normal"
          >
            <LuCircleCheckBig
              size={20}
              className={`mt-[2px] shrink-0 max-sm:mt-[1px] max-sm:size-[18px] ${iconClassName}`}
            />

            <span>
              {text}
              {link && (
                <>
                  {" "}
                  <Link
                    href={link.href}
                    className="text-blue underline underline-offset-2 hover:no-underline"
                  >
                    {link.label}
                  </Link>
                </>
              )}
            </span>
          </li>
        ))}
      </ul>

      <Image
        src={image}
        alt={imageAlt}
        width={464}
        height={253}
        className="mt-auto h-auto w-[464px] max-sm:w-full max-sm:pt-[24px]"
      />
    </div>
  ),
);

const WebflowFit = () => {
  return (
    <>
      <Section
        id="webflow-fit"
        className="bg-grey/40 overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Container className="max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                Webflow, or something <br className="max-sm:hidden" />
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  else for your next website?
                </span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px] max-sm:text-balance"
          />

          {/* The shadows sit behind both cards so one never tints the other. */}
          <ul className="isolate mt-[65px] grid grid-cols-2 gap-[30px] max-sm:hidden">
            {cards.map((card) => (
              <li key={card.key} className="flex flex-col">
                {card}
              </li>
            ))}
          </ul>

          {/* Phones: one card at a time. */}
          <PhoneSlider className="isolate mt-[30px] hidden max-sm:block">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default WebflowFit;

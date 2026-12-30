import Image from "next/image";
import Button from "../ui/Button";
import ColorIcon from "../ui/ColorIcon";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Shared client results (two cards with stats) for service pages. Each page
// passes its own id, heading, subtitle and results; background, icon colour and
// button are optional.
const ServiceResults = ({
  id,
  title,
  subtitle,
  items,
  background,
  iconClassName = "bg-[#1FAF6B]/15 text-[#1FAF6B]",
  cta,
}) => {
  // One result: a single full-width card, image on the left and content on
  // the right (stacked again below 1024).
  const single = items.length === 1;

  const cards = items.map(
    ({ id: itemId, image, imageAlt, title: name, description, stats }) => (
      <div
        key={itemId}
        className={`relative flex flex-1 flex-col rounded-[20px] bg-white p-[30px] pb-[50px] before:absolute before:inset-0 before:-z-10 before:rounded-[20px] before:shadow-[16px_16px_150px_0px_#00000017] max-lg:h-full max-lg:border max-lg:border-black/10 max-lg:before:shadow-none max-sm:p-[14px] max-sm:pb-[30px] ${
          single ? "lg:flex-row lg:items-center lg:gap-[30px] lg:pb-[30px]" : ""
        }`}
      >
        <div
          className={`bg-orange/10 relative h-[387px] overflow-hidden rounded-[20px] max-sm:h-[220px] max-sm:rounded-[14px] ${
            single ? "lg:h-[420px] lg:w-[560px] lg:shrink-0" : ""
          }`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={
              single
                ? "(max-width: 1023px) 100vw, 560px"
                : "(max-width: 1023px) 100vw, 525px"
            }
            className="object-cover"
          />
        </div>

        <div
          className={`px-[30px] max-xl:px-[10px] max-sm:px-[6px] ${single ? "lg:flex-1" : ""}`}
        >
          <h3
            className={`mt-[32px] ${single ? "lg:mt-0" : ""} text-[35px] leading-[42px] font-bold tracking-[-0.06em] text-black max-sm:mt-[20px] max-sm:text-[26px] max-sm:leading-[30px]`}
          >
            {name}
          </h3>

          <p className="text-text-body mt-[8px] max-w-[445px] text-[22px] leading-[33px] tracking-[-0.02em] max-sm:text-[16px] max-sm:leading-[24px]">
            {description}
          </p>

          {/* The stats only show once every figure has been filled in. */}
          {stats.every(({ value }) => value) && (
            <ul className="mt-[40px] flex max-xl:grid max-xl:grid-cols-3 max-sm:mt-[24px]">
              {stats.map(({ id: statId, icon, value, label }) => (
                <li
                  key={statId}
                  className="flex flex-col items-start border-l border-black/20 px-[41px] first:border-l-0 first:pl-0 last:pr-0 max-xl:px-[16px] max-sm:px-[12px]"
                >
                  <span
                    className={`flex size-[56px] items-center justify-center rounded-full max-sm:size-[44px] ${iconClassName}`}
                  >
                    <ColorIcon
                      src={icon}
                      className="size-[30px] max-sm:size-[24px]"
                    />
                  </span>

                  <span className="mt-[8px] text-[35px] leading-[42px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-xl:text-[28px] max-xl:leading-[34px] max-sm:text-[24px] max-sm:leading-[30px]">
                    {value}
                  </span>

                  <span className="text-text-body text-[18px] leading-[26px] tracking-[-0.02em] max-sm:text-[14px] max-sm:leading-[20px]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    ),
  );

  return (
    <>
      <Section
        id={id}
        className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        {background && (
          <Image
            src={background}
            alt=""
            fill
            sizes="100vw"
            className="pointer-events-none z-0 object-cover"
          />
        )}

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={title}
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle={subtitle}
            subtitleClassName="text-text-body mt-[20px] text-[22px] leading-[28px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[760px] max-xl:text-balance max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          {/* The shadows sit behind both cards so one never darkens the other. */}
          <ul
            className={`isolate mt-[65px] grid gap-[30px] max-xl:mt-[50px] max-xl:gap-[20px] max-lg:hidden ${single ? "grid-cols-1" : "grid-cols-2"}`}
          >
            {cards.map((card) => (
              <li key={card.key} className="flex flex-col">
                {card}
              </li>
            ))}
          </ul>

          {/* Below 1024: one result at a time. */}
          <PhoneSlider
            tabletPerView={1}
            className="isolate mt-[50px] hidden max-lg:block max-sm:mt-[30px]"
          >
            {cards}
          </PhoneSlider>

          {cta && (
            <div className="mt-[70px] flex justify-center max-sm:mt-[10px]">
              <Button
                href={cta.href}
                className="rounded-full bg-black px-[58px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:px-[30px] max-sm:py-[12px] max-sm:text-[15px]"
              >
                {cta.label}
              </Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};

export default ServiceResults;

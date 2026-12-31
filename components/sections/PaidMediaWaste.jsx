import { paidMediaWaste } from "@/config/common";
import Image from "next/image";
import { FaInstagram, FaLinkedin, FaMeta } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { HiFolder } from "react-icons/hi2";
import { Container } from "../ui/Container";
import GoogleAdsLogo from "../ui/GoogleAdsLogo";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Brand logos keep their own colours; the rest use the theme icons from
// /images/common/stat-icons, tinted with a theme colour (the file is a mask).
const icons = {
  google: { icon: FcGoogle },
  searchConsole: { src: "search.svg", colorClassName: "bg-blue" },
  meta: { icon: FaMeta, className: "text-[#0081FB]" },
  instagram: { icon: FaInstagram, className: "text-[#E1306C]" },
  linkedin: { icon: FaLinkedin, className: "text-[#0A66C2]" },
  folder: { icon: HiFolder, className: "text-orange" },
  page: { src: "layout.svg", colorClassName: "bg-orange" },
  googleAds: { icon: GoogleAdsLogo },
  campaign: { src: "database.svg", colorClassName: "bg-dark-pink" },
  analytics: { src: "chart-up.svg", colorClassName: "bg-blue" },
  chart: { src: "target.svg", colorClassName: "bg-orange" },
  budget: { src: "pound-coin.svg", colorClassName: "bg-dark-pink" },
};

const cards = paidMediaWaste.map(({ id, icons: names, title, description }) => (
  <div
    key={id}
    className="flex min-h-[311px] flex-1 flex-col items-start rounded-[20px] bg-white p-[30px] pt-[40px] max-xl:h-full max-sm:min-h-0 max-sm:p-[24px] max-sm:pt-[30px]"
  >
    <div className="flex gap-[11px] max-sm:gap-[10px]">
      {names.map((name) => {
        const { icon: Icon, src, colorClassName, className = "" } = icons[name];

        return (
          <span
            key={name}
            className="bg-grey/50 flex size-[59px] items-center justify-center rounded-full max-sm:size-[52px]"
          >
            {src ? (
              <span
                aria-hidden="true"
                style={{
                  maskImage: `url(/images/common/stat-icons/${src})`,
                }}
                className={`size-[30px] mask-contain mask-center mask-no-repeat max-sm:size-[26px] ${colorClassName}`}
              />
            ) : (
              <Icon size={32} className={`max-sm:size-[28px] ${className}`} />
            )}
          </span>
        );
      })}
    </div>

    <h3 className="mt-[40px] text-[35px] leading-[42px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-xl:whitespace-normal max-sm:mt-[26px] max-sm:text-[26px] max-sm:leading-[30px]">
      {title}
    </h3>

    <p className="text-text-body mt-[14px] text-[16px] leading-[23px] tracking-[-0.02em] max-sm:mt-[10px] max-sm:leading-[24px]">
      {description}
    </p>
  </div>
));

const PaidMediaWaste = () => {
  return (
    <>
      <Section
        id="paid-media-waste"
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
                What wastes your ad spend, <br className="max-xl:hidden" />
                <span className="text-black/50">and how we prevent it.</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]"
          />

          {/* Three to a row; a shorter last row is centred. */}
          <ul className="mt-[65px] flex flex-wrap justify-center gap-[30px] max-xl:hidden">
            {cards.map((card) => (
              <li
                key={card.key}
                className="flex w-[calc((100%-60px)/3)] flex-col"
              >
                {card}
              </li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {cards}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default PaidMediaWaste;

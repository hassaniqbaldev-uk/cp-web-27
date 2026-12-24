import Image from "next/image";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineClipboardDocumentCheck,
  HiOutlineMagnifyingGlass,
} from "react-icons/hi2";
import CalInline from "../ui/CalInline";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

// Placeholder: drafted copy until the final Call page content arrives.
const callPoints = [
  {
    id: "look",
    icon: HiOutlineMagnifyingGlass,
    text: "A quick look at your site and what you want it to do.",
  },
  {
    id: "advice",
    icon: HiOutlineChatBubbleLeftRight,
    text: "Honest advice on what to fix or build first.",
  },
  {
    id: "next",
    icon: HiOutlineClipboardDocumentCheck,
    text: "A clear next step, and a fixed-price quote if it’s a fit.",
  },
];

// The Call page hero: the pitch on top and the full Cal.com calendar
// underneath, in the contact hero's dark style.
const CallHero = () => {
  return (
    <Section
      id="call-hero"
      className="relative overflow-hidden bg-[radial-gradient(105.42%_89.35%_at_98.89%_0%,rgba(0,0,0,0.6)_0%,#000000_100%)] pt-[160px] pb-[120px] max-xl:pt-[150px] max-xl:pb-[100px] max-sm:pt-[130px] max-sm:pb-[70px]"
    >
      <Image
        src="/images/common/gradient-bg-hero.png"
        alt=""
        fill
        priority
        className="pointer-events-none z-0 object-cover"
      />

      <div className="absolute top-0 left-1/2 h-full w-full max-w-[1440px] -translate-x-1/2">
        <Starfield className="absolute bottom-[-50px] left-1/2 z-0 h-[190px] w-[700px] -translate-x-1/2 mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:hidden" />
      </div>

      <Container className="relative z-10 flex flex-col items-center gap-[60px] max-xl:px-[40px] max-sm:gap-[40px] max-sm:px-[20px]">
        <div className="flex max-w-[900px] flex-col items-center text-center">
          <SectionHeading
            as="h1"
            label="Book a call"
            title={
              <>
                15 minutes{" "}
                <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                  with Hassan.
                </span>
              </>
            }
            subtitle="Pick a time that suits you. Tell us where you are and we’ll tell you, honestly, what we’d do next. No hard sell."
            labelClassName="text-[22px] font-medium tracking-[-0.02em] text-white uppercase max-sm:text-[16px]"
            titleClassName="text-[85px] mt-[10px] leading-[80px] font-extrabold tracking-[-0.07em] text-white max-sm:text-[40px] max-sm:leading-[42px]"
            subtitleClassName="mx-auto max-w-[620px] text-[18px] leading-[28px] text-white mt-[20px] tracking-[-0.02em] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          <ul className="mt-[40px] grid w-full grid-cols-3 gap-[30px] max-xl:grid-cols-1 max-xl:gap-0 max-sm:mt-[30px]">
            {callPoints.map(({ id, icon: Icon, text }) => (
              <li
                key={id}
                className="flex items-center gap-[15px] border-t border-white/20 pt-[20px] text-left max-xl:border-t-0 max-xl:border-b max-xl:py-[16px]"
              >
                <Icon
                  size={28}
                  className="shrink-0 text-white max-sm:size-[24px]"
                />

                <span className="text-[16px] leading-[22px] font-medium tracking-[-0.02em] text-white">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop: Cal sizes its own height, so everything shows. Below 1024px
            Cal lists every slot for the day, so the card is capped at
            about a screen tall and the slots scroll inside it. */}
        <div
          data-lenis-prevent
          className="gradient-border w-full max-w-[1060px] overflow-hidden rounded-[20px] bg-white/5 p-[10px] [--gradient-border-image:linear-gradient(140.55deg,rgba(255,255,255,0)_7.24%,rgba(255,255,255,0.6)_47.59%,rgba(255,255,255,0)_76.61%)] [--gradient-border-width:1.24px] max-lg:h-[min(760px,calc(100svh-100px))] max-sm:p-[4px]"
        >
          <CalInline className="max-lg:h-full max-lg:overflow-y-auto" />
        </div>
      </Container>
    </Section>
  );
};

export default CallHero;

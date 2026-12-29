import { ArrowUpRight } from "lucide-react";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import Button from "./Button";

// Thank-you screen shown in place of a form after it sends. onBack brings the
// blank form back. "light" is for white cards, "dark" for coloured panels
// (white text and buttons), "orange" for the orange panel, where the
// pink-to-orange gradient would blend into the background.
const tones = {
  light: {
    circle:
      "bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] text-white",
    title: "text-black",
    highlight:
      "bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text text-transparent",
    text: "text-text-body",
    back: "bg-black text-white hover:text-white",
    link: "border-text-body/30 text-black",
  },
  dark: {
    circle:
      "bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] text-white",
    title: "text-white",
    highlight:
      "bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text text-transparent",
    text: "text-white",
    back: "bg-white text-black hover:text-white",
    link: "border-white/50 text-white",
  },
  orange: {
    circle: "bg-white text-orange",
    title: "text-white",
    highlight: "text-black",
    text: "text-white",
    back: "bg-white text-black hover:text-white",
    link: "border-white/50 text-white",
  },
};

const FormThankYou = ({ onBack, tone = "light" }) => {
  const colours = tones[tone];

  return (
    <div
      role="status"
      className="flex flex-col items-center py-[30px] text-center max-sm:py-[10px]"
    >
      <span
        className={`flex size-[90px] items-center justify-center rounded-full max-sm:size-[70px] ${colours.circle}`}
      >
        <HiOutlineCheckCircle
          className="size-[42px] max-sm:size-[32px]"
          aria-hidden
        />
      </span>

      <p
        className={`mt-[40px] text-[45px] leading-[48px] font-extrabold tracking-[-0.06em] ${colours.title} max-sm:mt-[30px] max-sm:text-[32px] max-sm:leading-[36px]`}
      >
        Thanks for your{" "}
        <span className={`pr-[0.07em] ${colours.highlight}`}>enquiry</span>
      </p>

      <p
        className={`${colours.text} mt-[20px] max-w-[540px] text-[18px] leading-[28px] tracking-[-0.02em] max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]`}
      >
        We&apos;ve received your details and our team will review what you have
        sent and come back to you shortly.
      </p>

      <div className="mt-[40px] flex flex-wrap items-center justify-center gap-[16px] max-sm:mt-[30px] max-sm:w-full max-sm:flex-col">
        <button
          type="button"
          onClick={onBack}
          className={`group hover:bg-dark-pink inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-full px-[30px] py-[15px] text-[16px] font-extrabold tracking-[-0.02em] uppercase transition-colors duration-300 ease-out max-sm:w-full ${colours.back}`}
        >
          Go Back
          <ArrowUpRight
            size={18}
            strokeWidth={2.5}
            className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
          />
        </button>

        <Button
          href="/work"
          className={`rounded-full border px-[30px] py-[15px] text-[16px] font-extrabold tracking-[-0.02em] uppercase max-sm:w-full ${colours.link}`}
        >
          Check our Case Studies
        </Button>
      </div>
    </div>
  );
};

export default FormThankYou;

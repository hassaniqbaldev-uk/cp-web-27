import { ArrowUpRight } from "lucide-react";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import Button from "./Button";

// Thank-you screen shown in place of a form after it sends. onBack brings the
// blank form back.
const FormThankYou = ({ onBack }) => {
  return (
    <div
      role="status"
      className="flex flex-col items-center py-[30px] text-center max-sm:py-[10px]"
    >
      <span className="flex size-[90px] items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] max-sm:size-[70px]">
        <HiOutlineCheckCircle
          className="size-[42px] text-white max-sm:size-[32px]"
          aria-hidden
        />
      </span>

      <p className="mt-[40px] text-[45px] leading-[48px] font-extrabold tracking-[-0.06em] text-black max-sm:mt-[30px] max-sm:text-[32px] max-sm:leading-[36px]">
        Thanks for your{" "}
        <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
          enquiry
        </span>
      </p>

      <p className="text-text-body mt-[20px] max-w-[540px] text-[18px] leading-[28px] tracking-[-0.02em] max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]">
        We&apos;ve received your details and our team will review what you have
        sent and come back to you shortly.
      </p>

      <div className="mt-[40px] flex flex-wrap items-center justify-center gap-[16px] max-sm:mt-[30px] max-sm:w-full max-sm:flex-col">
        <button
          type="button"
          onClick={onBack}
          className="group hover:bg-dark-pink inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black px-[30px] py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-white uppercase transition-colors duration-300 ease-out max-sm:w-full"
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
          className="border-text-body/30 rounded-full border px-[30px] py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:w-full"
        >
          Check our Case Studies
        </Button>
      </div>
    </div>
  );
};

export default FormThankYou;

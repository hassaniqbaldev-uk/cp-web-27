import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ColorIcon from "./ColorIcon";

// Grey card used on the listing pages (industries, services): duotone icon,
// title, one-liner and an arrow, turning blue on hover. The icon is black,
// turning white on hover; `iconSize` ({ width, height }) sets its exact size
// (industries), otherwise it is 50px square. `footerLabel` and `footerText`
// add a small two-line note next to the arrow; `ctaLabel` puts a single line
// there instead.
const ListingCard = ({
  icon,
  iconSize,
  title,
  description,
  href,
  footerLabel,
  footerText,
  ctaLabel,
  className = "",
}) => (
  <Link
    href={href}
    className={`group bg-grey hover:bg-blue active:bg-blue flex h-full flex-col rounded-[20px] p-[40px] text-black transition-colors duration-300 ease-out select-none hover:text-white active:text-white max-sm:p-[30px] ${className}`}
  >
    {/* Fixed-height slot, icons sit on its bottom edge as in the design. */}
    <span className="flex h-[55px] shrink-0 items-end">
      <ColorIcon
        src={icon}
        style={iconSize}
        className={`text-black transition-colors duration-300 ease-out group-hover:text-white group-active:text-white ${iconSize ? "" : "size-[50px]"}`}
      />
    </span>

    <h3 className="mt-[33px] max-w-[269px] text-[35px] leading-[38px] font-bold tracking-[-0.07em] max-sm:mt-[24px] max-sm:text-[30px] max-sm:leading-[33px]">
      {/* Keep hyphenated words like "Non-profits" whole. */}
      {title.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          {word.includes("-") ? (
            <span className="whitespace-nowrap">{word}</span>
          ) : (
            word
          )}
        </span>
      ))}
    </h3>

    <p className="mt-[14px] text-[18px] leading-[26px] tracking-[-0.02em] max-sm:text-[16px] max-sm:leading-[24px]">
      {description}
    </p>

    {/* Pinned to the bottom so the rules line up across a row. */}
    <div className="mt-auto pt-[24px]">
      <div
        className={`flex gap-[15px] border-t border-black/20 pt-[21px] transition-colors duration-300 ease-out group-hover:border-white/20 group-active:border-white/20 ${
          footerText || ctaLabel ? "justify-between" : "justify-end"
        } ${ctaLabel ? "items-center" : "items-start"}`}
      >
        {ctaLabel && !footerText && (
          <p className="text-[16px] leading-[22px] font-semibold">{ctaLabel}</p>
        )}

        {footerText && (
          <div>
            <p className="text-[14px] leading-[18px] font-medium">
              {footerLabel}
            </p>

            <p className="mt-[5px] text-[16px] leading-[22px] font-semibold">
              {footerText}
            </p>
          </div>
        )}

        <span className="group-hover:text-blue group-active:text-blue flex size-[45px] shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors duration-300 ease-out">
          <ArrowUpRight
            size={18}
            strokeWidth={2.5}
            className="transition-[rotate] duration-300 ease-out group-hover:rotate-45 group-active:rotate-45"
          />
        </span>
      </div>
    </div>
  </Link>
);

export default ListingCard;

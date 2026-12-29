import { Star } from "lucide-react";
import Image from "next/image";
import { ImQuotesLeft } from "react-icons/im";

// One client review card, shared by the Testimonials marquee and the
// /testimonials grid. Width comes from className.
export default function TestimonialCard({
  avatar,
  initials,
  logo,
  logoAlt,
  logoWidth,
  logoHeight,
  quote,
  name,
  role,
  rating,
  className = "",
}) {
  return (
    <figure
      className={`flex flex-col rounded-[20px] bg-white p-[30px] max-sm:p-[22px] ${className}`}
    >
      <div className="flex items-center justify-between gap-[20px]">
        {avatar ? (
          <Image
            src={avatar}
            alt=""
            draggable={false}
            width={66}
            height={66}
            className="size-[66px] shrink-0 rounded-full object-cover max-sm:size-[52px]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="bg-blue flex size-[66px] shrink-0 items-center justify-center rounded-full text-[22px] font-bold tracking-[-0.04em] text-white max-sm:size-[52px] max-sm:text-[18px]"
          >
            {initials}
          </span>
        )}

        {logo && (
          <span className="flex shrink-0 items-center rounded-[30px] border border-[#E9EBEF] bg-white px-[20px] py-[10px] max-sm:px-[14px] max-sm:py-[8px]">
            <Image
              src={logo}
              alt={logoAlt}
              width={logoWidth}
              height={logoHeight}
              className="h-[20px] w-auto"
            />
          </span>
        )}
      </div>

      <ImQuotesLeft
        size={30}
        aria-hidden="true"
        className="text-blue mt-[30px] shrink-0 max-sm:mt-[20px] max-sm:size-[24px]"
      />

      <blockquote className="text-text-body mt-[20px] text-[22px] leading-[30px] tracking-[-0.02em] max-sm:mt-[14px] max-sm:text-[17px] max-sm:leading-[25px]">
        {quote}
      </blockquote>

      <figcaption className="mt-auto flex items-end justify-between gap-[20px] pt-[30px] max-sm:gap-[12px] max-sm:pt-[20px]">
        <div className="border-text-body/30 border-l pl-[12px]">
          <p className="text-[16px] font-bold tracking-[-0.02em] text-black">
            {name}
          </p>

          {role && (
            <p className="text-text-body text-[14px] tracking-[-0.02em]">
              {role}
            </p>
          )}
        </div>

        <div className="flex flex-col items-end">
          <span className="flex">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                size={12}
                className={
                  index < Math.round(rating)
                    ? "fill-[#FF3D2E] text-[#FF3D2E]"
                    : "text-text-body/30"
                }
              />
            ))}
          </span>

          <p className="text-[14px] tracking-[-0.02em] text-[#FF3D2E]">
            {rating.toFixed(1)} Rating
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

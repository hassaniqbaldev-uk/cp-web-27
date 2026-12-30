"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";

// Spinning "scroll to back" ring; takes the page back to the top. White by
// default; light pages pass their own ring, arrow and circle colours.
export default function ScrollBackButton({
  label,
  className = "",
  ringSrc = "/icons/scroll-to-back-ring.svg",
  arrowSrc = "/icons/arrow-scroll-to-back.svg",
  circleClassName = "bg-white/30 group-hover:bg-white/40",
}) {
  const lenis = useLenis();

  const scrollBack = () => {
    if (lenis) lenis.scrollTo(0, { force: true });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollBack}
      aria-label={label}
      className={`group relative flex size-[200px] cursor-pointer items-center justify-center ${className}`}
    >
      <Image
        src={ringSrc}
        alt=""
        width={200}
        height={200}
        draggable={false}
        className="animate-spin-slow absolute inset-0 group-hover:[animation-play-state:paused]"
      />

      <span
        className={`flex size-[119px] items-center justify-center rounded-full transition-colors duration-300 ${circleClassName}`}
      >
        <Image
          src={arrowSrc}
          alt=""
          width={32.8853}
          height={32.8853}
          className="rotate-45"
        />
      </span>
    </button>
  );
}

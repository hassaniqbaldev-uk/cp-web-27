"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

// How far the image drifts away from the cursor, and how much it zooms so the
// drift never shows the edges (scale 1.1 leaves 5% spare on each side).
const HOVER_SCALE = 1.1;
const HOVER_SHIFT = -4; // percent; negative = opposite the cursor

// The Work listing card. `light` is for white backgrounds: black text and a
// chevron after the title. On hover the image zooms a little and drifts away from the
// cursor (mouse/trackpad only).
const WorkProjectCard = ({
  project,
  sizes,
  light = false,
  className = "",
  imageClassName = "",
  titleClassName = "",
}) => {
  const { client, title, image, imageAlt, href } = project;
  const imageRef = useRef(null);

  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse" || !imageRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // -1 … 1 from the centre of the image
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    imageRef.current.style.transform = `translate(${x * HOVER_SHIFT}%, ${
      y * HOVER_SHIFT
    }%) scale(${HOVER_SCALE})`;
  };

  const onPointerLeave = () => {
    if (imageRef.current) imageRef.current.style.transform = "";
  };

  // Projects without a case study page have no href, so the card isn't a link.
  const Wrapper = href ? Link : "div";

  return (
    <Wrapper
      {...(href && { href })}
      className={`group block shrink-0 ${className}`}
    >
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={`relative isolate w-full overflow-hidden rounded-[15px] [clip-path:inset(0_round_15px)] ${imageClassName}`}
      >
        <div
          ref={imageRef}
          className="absolute inset-0 transition-transform duration-[600ms] ease-out will-change-transform"
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      </div>

      <p
        className={`text-[16px] leading-[1.3] font-bold uppercase max-sm:text-[14px] ${
          light
            ? "mt-[40px] text-black/60 max-sm:mt-[20px]"
            : "mt-[30px] text-[#e4e4e480] max-sm:mt-[20px]"
        }`}
      >
        {client}
      </p>

      <h3
        className={`mt-[10px] text-[35px] leading-[37px] font-bold tracking-[-0.05em] max-sm:mt-[8px] max-sm:text-[26px] max-sm:leading-[30px] ${
          light ? "text-black" : "text-white"
        } ${titleClassName}`}
      >
        {title}
        {light && href && (
          <Image
            src="/icons/chevron-right-work-card.svg"
            alt=""
            width={12.285}
            height={17.5469}
            className="ml-[11px] inline-block align-[-1px]"
          />
        )}
      </h3>
    </Wrapper>
  );
};

export default WorkProjectCard;

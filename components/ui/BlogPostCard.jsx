"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { formatPostDate } from "@/lib/blog/formatPostDate";

// Same hover as the Work cards: the image zooms a little and drifts away from
// the cursor (mouse/trackpad only).
const HOVER_SCALE = 1.1;
const HOVER_SHIFT = -4; // percent; negative = opposite the cursor

// A blog listing card. `featured` is the large side-by-side card for the
// latest post; `readLabel` adds a pill under it.
const BlogPostCard = ({
  post,
  sizes,
  featured = false,
  readLabel,
  className = "",
  imageClassName = "",
}) => {
  const { title, slug, excerpt, publishedAt, image, imageAlt, category } = post;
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

  return (
    <Link
      href={`/blog/${slug}`}
      className={`group block ${
        featured
          ? "flex items-center gap-[68px] max-lg:flex-col max-lg:items-stretch max-lg:gap-0"
          : ""
      } ${className}`}
    >
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={`relative isolate shrink-0 overflow-hidden rounded-[15px] bg-white/10 [clip-path:inset(0_round_15px)] ${imageClassName}`}
      >
        {image && (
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
        )}
      </div>

      <div
        className={
          featured ? "min-w-0 flex-1 max-lg:mt-[30px] max-sm:mt-[20px]" : ""
        }
      >
        <p
          className={`text-[16px] leading-[1.3] font-bold text-[#e4e4e480] uppercase max-sm:text-[14px] ${
            featured ? "" : "mt-[30px] max-sm:mt-[20px]"
          }`}
        >
          {category && (
            <>
              {category}
              <span className="mx-[8px]">·</span>
            </>
          )}
          <time dateTime={publishedAt}>{formatPostDate(publishedAt)}</time>
        </p>

        <h3
          className={`mt-[10px] font-bold tracking-[-0.05em] text-white max-sm:mt-[8px] ${
            featured
              ? "text-[45px] leading-[48px] max-xl:text-[40px] max-xl:leading-[44px] max-sm:text-[28px] max-sm:leading-[32px]"
              : "text-[26px] leading-[30px] max-sm:text-[24px] max-sm:leading-[28px]"
          }`}
        >
          {title}
        </h3>

        {excerpt && (
          <p
            className={`tracking-[-0.02em] text-white/60 ${
              featured
                ? "mt-[20px] text-[22px] leading-[1.5] max-sm:mt-[14px] max-sm:text-[18px]"
                : "mt-[15px] line-clamp-3 text-[18px] leading-[1.5] max-sm:text-[16px]"
            }`}
          >
            {excerpt}
          </p>
        )}

        {readLabel && (
          <span className="group-hover:bg-dark-pink group-active:bg-dark-pink mt-[35px] inline-flex items-center justify-center gap-[10px] rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] leading-[23px] font-extrabold tracking-[-0.02em] text-black uppercase transition-colors duration-300 ease-out group-hover:text-white group-active:text-white max-sm:mt-[24px] max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[16px]">
            {readLabel}
            <Image
              src="/icons/arrow-load-more-work.svg"
              alt=""
              width={9.71}
              height={9.71}
              className="shrink-0 rotate-180 transition-[filter] duration-300 group-hover:invert group-active:invert"
            />
          </span>
        )}
      </div>
    </Link>
  );
};

export default BlogPostCard;

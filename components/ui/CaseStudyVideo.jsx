"use client";

import Image from "next/image";
import { useRef, useState } from "react";

// Same pattern as the About / Testimonials films: poster + play button,
// native controls once it starts. The play button stays disabled until a
// video src is added.
const CaseStudyVideo = ({ src, poster, title, className = "" }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[20px] [clip-path:inset(0_round_20px)] ${className}`}
    >
      <video
        ref={videoRef}
        playsInline
        preload="metadata"
        poster={poster}
        controls={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label={title}
        className="absolute inset-0 h-full w-full rounded-[20px] object-cover"
      >
        {src && <source src={src} type="video/mp4" />}
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={() => videoRef.current?.play()}
          disabled={!src}
          aria-label={`Play ${title}`}
          className="absolute bottom-[20px] left-[20px] cursor-pointer rounded-full disabled:cursor-default max-sm:bottom-[12px] max-sm:left-[12px]"
        >
          <Image
            src="/icons/play-button-case-study.svg"
            alt=""
            width={79.3711}
            height={79.3711}
            className="max-sm:size-[50px]"
          />
        </button>
      )}
    </div>
  );
};

export default CaseStudyVideo;

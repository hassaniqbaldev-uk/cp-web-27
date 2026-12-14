"use client";

import Image from "next/image";
import { useRef, useState } from "react";

// Plays on its own and loops (muted, as browsers only allow muted autoplay).
// The corner button pauses and resumes it.
const CaseStudyVideo = ({ src, poster, title, className = "" }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  };

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[20px] [clip-path:inset(0_round_20px)] ${className}`}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label={title}
        className="absolute inset-0 h-full w-full rounded-[20px] object-cover"
      >
        {src && <source src={src} type="video/mp4" />}
        Your browser does not support the video tag.
      </video>

      {src && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`}
          className="absolute bottom-[20px] left-[20px] cursor-pointer rounded-full max-sm:bottom-[12px] max-sm:left-[12px]"
        >
          <Image
            src={
              isPlaying
                ? "/icons/pause-button-case-study.svg"
                : "/icons/play-button-case-study.svg"
            }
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

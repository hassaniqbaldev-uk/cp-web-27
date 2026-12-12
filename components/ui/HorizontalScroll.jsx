"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

// Panels are laid out at the design height and zoomed down on shorter screens,
// so every panel keeps its exact layout. Panels can read the zoom from
// --panels-zoom (e.g. to keep their left edge in line with the header).
const DESIGN_HEIGHT = 980;

// Pins the section and slides its track sideways while the page scrolls down.
// Desktop only; below 1280 the panels stack and scroll normally.
const HorizontalScroll = ({
  children,
  className = "",
  trackClassName = "",
}) => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const panelsRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1280px)", () => {
        const track = trackRef.current;
        const panels = panelsRef.current;

        const fitToScreen = () => {
          // The track is 100lvh: the full screen once Safari hides its toolbar,
          // so the slides never leave a strip below them on iPad / iPhone.
          const zoom = Math.min(1, track.clientHeight / DESIGN_HEIGHT);

          // scale(), not CSS zoom: iPad Safari draws text inside a zoomed
          // element larger, so headings wrap and spill out of their cards.
          panels.style.transform = zoom < 1 ? `scale(${zoom})` : "";
          panels.style.setProperty("--panels-zoom", zoom);
        };

        fitToScreen();
        ScrollTrigger.addEventListener("refreshInit", fitToScreen);

        // offsetWidth, not scrollWidth: decorations hanging off a panel
        // must not add to the scroll distance. The scale doesn't change
        // layout size, so apply it here.
        const distance = () =>
          panels.offsetWidth *
            (parseFloat(panels.style.getPropertyValue("--panels-zoom")) || 1) -
          window.innerWidth;

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", fitToScreen);
          panels.style.transform = "";
          panels.style.removeProperty("--panels-zoom");
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-header-hold
      className={`overflow-hidden ${className}`}
    >
      <div
        ref={trackRef}
        className="flex h-lvh w-max items-center will-change-transform max-xl:h-auto max-xl:w-full"
      >
        <div
          ref={panelsRef}
          className={`flex h-[980px] origin-left max-xl:h-auto max-xl:w-full max-xl:flex-col ${trackClassName}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
};

export default HorizontalScroll;

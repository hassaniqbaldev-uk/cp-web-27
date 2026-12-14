"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useEffect } from "react";

// Always open the page at the top, even on reload or back/forward, instead of
// the browser (or ScrollTrigger) restoring the old scroll position.
export default function ScrollToTopOnLoad() {
  const lenis = useLenis();

  useEffect(() => {
    const previous = window.history.scrollRestoration;

    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });

    return () => {
      window.history.scrollRestoration = previous;
    };
  }, [lenis]);

  return null;
}

"use client";

import { useEffect } from "react";

// iPhone Safari only applies `active:` styles to plain cards when the page
// listens for touches. This empty listener switches that on, so tapping a
// card shows its tap colour.
const TouchActive = () => {
  useEffect(() => {
    const noop = () => {};

    document.addEventListener("touchstart", noop, { passive: true });

    return () => document.removeEventListener("touchstart", noop);
  }, []);

  return null;
};

export default TouchActive;

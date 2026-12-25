"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

// The largest tilt in degrees, reached at the element's edges.
const MAX_TILT = 22;

// Turns its child towards the cursor in 3D while the cursor is over it, and
// eases back flat when it leaves. Transform only, so the layout never moves.
// Off on touch screens and for reduced motion.
const TiltOnCursor = ({ children, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;

    // Hover is read from the parent, which doesn't tilt, so the hit area
    // stays still while the logo turns.
    const area = el?.parentElement;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!el || !area || !canHover.matches || reduceMotion.matches) return;

    gsap.set(el, { transformPerspective: 600 });

    const toX = gsap.quickTo(el, "rotationX", {
      duration: 0.6,
      ease: "power3",
    });
    const toY = gsap.quickTo(el, "rotationY", {
      duration: 0.6,
      ease: "power3",
    });

    const onMove = (event) => {
      const rect = area.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      toY(x * 2 * MAX_TILT);
      toX(-y * 2 * MAX_TILT);
    };

    const reset = () => {
      toX(0);
      toY(0);
    };

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", reset);

    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};

export default TiltOnCursor;

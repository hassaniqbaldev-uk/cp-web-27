"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";

// offset: px to stop short of the target, e.g. -120 to clear a sticky header.
export default function ScrollLink({ href, offset = 0, children, ...props }) {
  const lenis = useLenis();

  const handleClick = (event) => {
    if (!href?.startsWith("#") || !lenis) return;

    const target = document.querySelector(href);

    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target, { offset, force: true });
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}

"use client";

// The current year, read in the browser so it rolls over on 1 January without a
// redeploy (pages are pre-rendered, so a server date would freeze at build).
export default function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}

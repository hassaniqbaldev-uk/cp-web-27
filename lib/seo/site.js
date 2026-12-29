// The live domain, used for canonicals, the sitemap, robots.txt and schema.
// Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is confirmed (no trailing
// slash). Any other host (staging, previews, localhost) is kept out of search.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativepixels.agency"
).replace(/\/$/, "");

export const SITE_HOST = new URL(SITE_URL).host;

export const SITE_NAME = "CreativePixels";

// Pages kept out of search: the 404, legal templates that still carry
// [Client / Agency Legal Name] placeholders, and Ivy & Duke until they give
// permission to be named.
export const noIndexPaths = [
  "/404",
  "/legal/nda-template",
  "/legal/data-processing-agreement",
  "/work/ivy-duke",
];

// Default share image (1200 x 630) for link previews on social and messaging
// apps, styled after the homepage hero. Pages with their own image, such as
// blog posts, use that instead.
export const OG_IMAGE = {
  url: "/images/common/og-image.png",
  width: 1200,
  height: 630,
  alt: "CreativePixels: Growth Focused. Web design and growth agency.",
};

export const absoluteUrl = (path = "/") =>
  path === "/" ? SITE_URL : `${SITE_URL}${path}`;

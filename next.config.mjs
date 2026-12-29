// Same live domain as lib/seo/site.js.
const siteHost = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativepixels.agency",
).host;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every host except the live domain sends X-Robots-Tag: noindex, so
  // localhost, the dummy domain and previews are never indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: siteHost }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Blog cover images come from the Sanity CDN.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;

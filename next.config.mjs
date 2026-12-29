// Same live domain as lib/seo/site.js.
const siteHost = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativepixels.agency",
).host;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Staging, Vercel previews and localhost send X-Robots-Tag: noindex, so only
  // the live domain can be indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: siteHost }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Old site URLs that moved. The full map still needs a crawl of the live
  // site; add each old URL here pointing straight at its final page.
  async redirects() {
    return [
      { source: "/solutions", destination: "/industries", permanent: true },
      {
        source: "/solutions/by-sector",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/solutions/by-goal",
        destination: "/services",
        permanent: true,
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

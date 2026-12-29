import { SITE_HOST, SITE_URL } from "@/lib/seo/site";
import { headers } from "next/headers";

// Crawling is only allowed on the live domain. The dummy domain, Vercel
// previews and localhost all answer "Disallow: /", so they never get indexed.
export default async function robots() {
  const host = (await headers()).get("host");

  if (host !== SITE_HOST) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/studio"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

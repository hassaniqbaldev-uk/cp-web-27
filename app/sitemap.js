import { pageSeo } from "@/config/seo";
import { getPosts } from "@/lib/sanity/queries/posts";
import { absoluteUrl, noIndexPaths } from "@/lib/seo/site";

// Rebuilt hourly so newly published blog posts appear without a deploy.
export const revalidate = 3600;

// Every page in config/seo.js (each one is a live route) plus every published
// blog post. Noindex pages and the 404 are left out.
export default async function sitemap() {
  const pages = Object.keys(pageSeo)
    .filter((path) => !noIndexPaths.includes(path))
    .map((path) => ({ url: absoluteUrl(path) }));

  const posts = (await getPosts()).map(({ slug, updatedAt, publishedAt }) => ({
    url: absoluteUrl(`/blog/${slug}`),
    lastModified: updatedAt || publishedAt,
  }));

  return [...pages, ...posts];
}

import { pageSeo } from "@/config/seo";

// A page's metadata from config/seo.js. The titles already end in
// "| CreativePixels", so they skip the root layout's title template.
export const pageMetadata = (path) => {
  const { title, description } = pageSeo[path];

  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, siteName: "CreativePixels" },
  };
};

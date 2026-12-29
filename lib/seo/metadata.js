import { pageSeo } from "@/config/seo";
import { OG_IMAGE, SITE_NAME, noIndexPaths } from "./site";

// A page's metadata from config/seo.js. The titles already end in
// "| CreativePixels", so they skip the root layout's title template. The
// canonical and og:url are relative; metadataBase in the root layout makes
// them absolute on the live domain.
export const pageMetadata = (path) => {
  const { title, description } = pageSeo[path];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_GB",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
    ...(noIndexPaths.includes(path) && {
      robots: { index: false, follow: true },
    }),
  };
};

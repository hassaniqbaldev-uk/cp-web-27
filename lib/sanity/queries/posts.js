import { blogPlaceholderBody, blogPlaceholderPosts } from "@/config/blog";
import { isSanityConfigured, sanityFetch } from "../client";

// Every published post, newest first, shaped for the blog cards. Read time is
// worked out from the body at about 200 words a minute.
const POSTS_QUERY = `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) {
  "id": _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "updatedAt": _updatedAt,
  "image": mainImage.asset->url,
  "imageAlt": coalesce(mainImage.alt, title),
  "category": category->title,
  "author": author->name,
  "readTime": round(length(pt::text(body)) / 5 / 200)
}`;

export async function getPosts() {
  // No Sanity project yet: show the placeholder posts so the page can be seen.
  if (!isSanityConfigured) return blogPlaceholderPosts;

  try {
    const posts = await sanityFetch(POSTS_QUERY);

    return posts.map((post) => ({
      ...post,
      readTime: Math.max(1, post.readTime || 1),
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
}

// One post with its full body. Body images come back with their URL and size
// so they can go straight into next/image.
const POST_QUERY = `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0] {
  "id": _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "updatedAt": _updatedAt,
  "image": mainImage.asset->url,
  "imageAlt": coalesce(mainImage.alt, title),
  "category": category->title,
  "author": author->name,
  "readTime": round(length(pt::text(body)) / 5 / 200),
  body[] {
    ...,
    _type == "image" => {
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
}`;

export async function getPost(slug) {
  if (!isSanityConfigured) {
    const post = blogPlaceholderPosts.find((item) => item.slug === slug);

    return post ? { ...post, body: blogPlaceholderBody } : null;
  }

  try {
    const post = await sanityFetch(POST_QUERY, { slug });

    return post ? { ...post, readTime: Math.max(1, post.readTime || 1) } : null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

// Up to `count` other posts for the bottom of an article: same category
// first, then the newest of the rest.
export async function getRelatedPosts(post, count = 3) {
  const others = (await getPosts()).filter(({ id }) => id !== post.id);
  const sameCategory = others.filter(
    ({ category }) => category && category === post.category,
  );
  const rest = others.filter((item) => !sameCategory.includes(item));

  return [...sameCategory, ...rest].slice(0, count);
}

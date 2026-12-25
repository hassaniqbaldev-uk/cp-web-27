import Footer from "@/components/layout/Footer";
import BlogHero from "@/components/sections/BlogHero";
import BlogPosts from "@/components/sections/BlogPosts";
import { getPosts } from "@/lib/sanity/queries/posts";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/blog");

// New posts published in Sanity show up within a minute.
export const revalidate = 60;

const Blog = async () => {
  const posts = await getPosts();

  return (
    <>
      {/* One black backdrop so the hero glows can run on behind the posts. */}
      <div className="bg-black">
        <BlogHero />
        <BlogPosts posts={posts} />
      </div>

      <Footer />
    </>
  );
};

export default Blog;

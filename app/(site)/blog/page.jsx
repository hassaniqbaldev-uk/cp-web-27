import { pageMetadata } from "@/lib/seo/metadata";
import { getPosts } from "@/lib/wordpress/queries/posts";
import Footer from "@/components/layout/Footer";

export const metadata = pageMetadata("/blog");

export default async function Blog() {
  const posts = await getPosts();

  return (
    <>
      <main>
        {posts.map((post) => (
          <article key={post.id}>
            <h2>{post.title}</h2>

            <p>{post.slug}</p>
          </article>
        ))}
      </main>

      <Footer />
    </>
  );
}

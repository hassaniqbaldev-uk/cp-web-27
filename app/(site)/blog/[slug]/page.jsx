import Footer from "@/components/layout/Footer";
import BlogArticleHero from "@/components/sections/BlogArticleHero";
import BlogRelatedPosts from "@/components/sections/BlogRelatedPosts";
import { Container } from "@/components/ui/Container";
import PortableText from "@/components/ui/PortableText";
import Section from "@/components/ui/Section";
import { getPost, getPosts, getRelatedPosts } from "@/lib/sanity/queries/posts";
import { notFound } from "next/navigation";

// Posts published in Sanity after a build still open (dynamicParams is on by
// default) and edits show up within a minute.
export const revalidate = 60;

export const generateStaticParams = async () =>
  (await getPosts()).map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return {};

  const title = `${post.title} | CreativePixels`;
  const description = post.excerpt;

  return {
    title: { absolute: title },
    description,
    openGraph: {
      type: "article",
      title,
      description,
      siteName: "CreativePixels",
      publishedTime: post.publishedAt,
      images: post.image ? [{ url: post.image, alt: post.imageAlt }] : [],
    },
  };
};

const BlogDetail = async ({ params }) => {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const relatedPosts = await getRelatedPosts(post);

  return (
    <>
      {/* One black backdrop so the hero glows can run on behind the article. */}
      <div className="bg-black">
        <BlogArticleHero post={post} />

        <Section
          id="blog-article-body"
          className="pt-[90px] pb-[140px] max-sm:pt-[50px] max-sm:pb-[90px]"
        >
          <Container className="max-xl:px-[40px] max-sm:px-[20px]">
            <PortableText value={post.body} className="mx-auto max-w-[790px]" />
          </Container>
        </Section>

        <BlogRelatedPosts posts={relatedPosts} />
      </div>

      <Footer />
    </>
  );
};

export default BlogDetail;

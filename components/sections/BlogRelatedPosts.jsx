import { blogArticle } from "@/config/blog";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import BlogPostCard from "../ui/BlogPostCard";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const { backLabel, relatedTitle } = blogArticle;

// "More articles" under a post: the same cards as the blog listing grid.
const BlogRelatedPosts = ({ posts }) => {
  if (!posts.length) return null;

  return (
    <>
      <Section id="blog-related-posts" className="pb-[160px] max-sm:pb-[100px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="border-t border-white/30 pt-[120px] max-sm:pt-[80px]">
            <div className="flex items-end justify-between gap-[30px] max-sm:flex-col max-sm:items-center">
              <SectionHeading
                title={relatedTitle}
                titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-sm:text-center max-sm:text-[36px] max-sm:leading-[38px]"
              />

              <Link
                href="/blog"
                className="inline-flex shrink-0 items-center gap-[8px] text-[16px] leading-[1.3] font-bold tracking-[-0.02em] text-white uppercase transition-opacity duration-300 hover:opacity-60 max-sm:text-[14px]"
              >
                {backLabel}
                <HiArrowRight className="size-[16px]" aria-hidden />
              </Link>
            </div>

            <ul className="mt-[70px] grid grid-cols-3 gap-x-[30px] gap-y-[70px] max-lg:grid-cols-2 max-sm:mt-[40px] max-sm:grid-cols-1 max-sm:gap-y-[50px]">
              {posts.map((post) => (
                <li key={post.id}>
                  <BlogPostCard
                    post={post}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 381px"
                    imageClassName="aspect-[381/260]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default BlogRelatedPosts;

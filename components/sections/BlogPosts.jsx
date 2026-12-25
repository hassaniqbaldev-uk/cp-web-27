"use client";

import { blogListing } from "@/config/blog";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import BlogPostCard from "../ui/BlogPostCard";
import { Container } from "../ui/Container";
import Section from "../ui/Section";

const PAGE_SIZE = 9;

const ALL = "all";

const { allLabel, readLabel, emptyLabel, loadMoreLabel } = blogListing;

// Every word of the search has to appear somewhere in the post details.
const matchesSearch = (post, query) => {
  const haystack = [post.title, post.excerpt, post.category]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
};

const PostsGrid = ({ posts, query = "" }) => {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [prevQuery, setPrevQuery] = useState(query);

  // A new search starts back at the first page.
  if (query !== prevQuery) {
    setPrevQuery(query);
    setVisibleCount(PAGE_SIZE);
  }

  // One tab per category that has posts, in A–Z order.
  const categories = [
    ...new Set(posts.map(({ category }) => category).filter(Boolean)),
  ].sort();

  const filtered = posts.filter(
    (post) =>
      (activeCategory === ALL || post.category === activeCategory) &&
      matchesSearch(post, query),
  );

  // The newest post gets the large card, but only on the unfiltered list.
  const showFeatured = activeCategory === ALL && !query && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const rest = showFeatured ? filtered.slice(1) : filtered;

  const visible = rest.slice(0, visibleCount);
  const hasMore = rest.length > visibleCount;

  const tabs = [{ id: ALL, label: allLabel }].concat(
    categories.map((category) => ({ id: category, label: category })),
  );

  const selectTab = (id) => {
    setActiveCategory(id);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <Section
        id="blog-posts"
        className="relative pb-[160px] max-sm:pb-[100px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex h-[68px] items-center justify-between border-y border-white/30 max-xl:border-0">
            <ul className="no-scrollbar flex h-full items-center gap-[37px] max-xl:w-full max-xl:overflow-x-auto max-xl:border-y max-xl:border-white/30 max-sm:h-[56px] max-sm:gap-[24px]">
              {tabs.map(({ id, label }) => {
                const isActive = id === activeCategory;

                return (
                  <li key={id} className="relative h-full shrink-0">
                    <button
                      type="button"
                      onClick={() => selectTab(id)}
                      aria-pressed={isActive}
                      className={`h-full cursor-pointer text-[18px] font-bold tracking-[-0.07em] whitespace-nowrap text-white transition-opacity duration-300 max-sm:text-[16px] ${
                        isActive ? "" : "hover:opacity-60"
                      }`}
                    >
                      {label}
                    </button>

                    <span
                      className={`absolute bottom-[-1px] left-0 h-[2px] w-full bg-white transition-opacity duration-300 max-xl:bottom-0 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </li>
                );
              })}
            </ul>

            <p className="shrink-0 pl-[30px] text-[18px] tracking-[-0.02em] text-white/60 max-xl:hidden">
              {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            </p>
          </div>

          {featured && (
            <div className="mt-[90px] max-sm:mt-[50px]">
              <BlogPostCard
                post={featured}
                featured
                readLabel={readLabel}
                sizes="(max-width: 1023px) 100vw, 688px"
                imageClassName="h-[469px] w-[688px] max-xl:h-auto max-xl:w-[57.2%] max-xl:aspect-[688/469] max-lg:w-full"
              />
            </div>
          )}

          {visible.length > 0 && (
            <ul
              className={`grid grid-cols-3 gap-x-[30px] gap-y-[70px] max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-y-[50px] ${
                featured
                  ? "mt-[110px] border-t border-white/30 pt-[90px] max-sm:mt-[60px] max-sm:pt-[50px]"
                  : "mt-[90px] max-sm:mt-[50px]"
              }`}
            >
              {visible.map((post) => (
                <li key={post.id}>
                  <BlogPostCard
                    post={post}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 381px"
                    imageClassName="aspect-[381/260]"
                  />
                </li>
              ))}
            </ul>
          )}

          {filtered.length === 0 && (
            <p className="mt-[90px] text-center text-[18px] tracking-[-0.02em] text-white/60 max-sm:mt-[50px] max-sm:text-[16px]">
              {emptyLabel}
            </p>
          )}

          {hasMore && (
            <div className="mt-[90px] flex justify-center max-sm:mt-[50px]">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="group hover:bg-dark-pink inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase transition-colors duration-300 ease-out hover:text-white max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[16px]"
              >
                {loadMoreLabel}
                <Image
                  src="/icons/arrow-load-more-work.svg"
                  alt=""
                  width={9.71}
                  height={9.71}
                  className="shrink-0 rotate-180 transition-[filter] duration-300 group-hover:invert"
                />
              </button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};

// The hero search sends ?q= to the URL; reading it needs a Suspense boundary.
const SearchedPostsGrid = ({ posts }) => {
  const query = useSearchParams().get("q") ?? "";

  return <PostsGrid posts={posts} query={query.trim()} />;
};

// The unfiltered grid is the fallback, so the full list is still in the initial HTML.
const BlogPosts = ({ posts }) => (
  <Suspense fallback={<PostsGrid posts={posts} />}>
    <SearchedPostsGrid posts={posts} />
  </Suspense>
);

export default BlogPosts;

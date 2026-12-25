import { blogArticle } from "@/config/blog";
import { formatPostDate } from "@/lib/blog/formatPostDate";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import Starfield from "../ui/Starfield";

const { backLabel, byLabel, minReadLabel } = blogArticle;

// Top of a blog article: back link, meta, title, excerpt and the cover image.
// Same glows and starfields as the blog listing hero.
const BlogArticleHero = ({ post }) => {
  const {
    title,
    excerpt,
    publishedAt,
    image,
    imageAlt,
    category,
    author,
    readTime,
  } = post;

  return (
    <>
      <Section
        id="blog-article-hero"
        className="relative overflow-x-clip pt-[186px] max-xl:pt-[150px] max-sm:pt-[130px]"
      >
        <Image
          src="/images/work/glow-left-work-hero.png"
          alt=""
          width={1440}
          height={644}
          priority
          className="pointer-events-none absolute top-0 left-0 z-0 h-[644px] w-[1440px] max-w-none mix-blend-lighten"
        />

        <Image
          src="/images/work/glow-right-work-hero.png"
          alt=""
          width={765}
          height={1147}
          priority
          className="pointer-events-none absolute top-0 right-0 z-0 h-[1147px] w-[765px] max-w-none mix-blend-lighten"
        />

        <Starfield className="absolute top-0 left-0 z-0 h-[450px] w-[121px] mask-[linear-gradient(to_bottom,#000_60%,transparent_100%)] max-sm:hidden" />

        <Starfield className="absolute top-0 right-0 z-0 h-[450px] w-[121px] mask-[linear-gradient(to_bottom,#000_60%,transparent_100%)] max-sm:hidden" />

        <Container className="relative z-10 flex flex-col items-center text-center max-xl:px-[40px] max-sm:px-[20px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-[8px] text-[16px] leading-[1.3] font-bold tracking-[-0.02em] text-white uppercase transition-opacity duration-300 hover:opacity-60 max-sm:text-[14px]"
          >
            <HiArrowLeft className="size-[16px]" aria-hidden />
            {backLabel}
          </Link>

          <p className="mt-[40px] text-[16px] leading-[1.3] font-bold text-[#e4e4e480] uppercase max-sm:mt-[30px] max-sm:text-[14px]">
            {category && (
              <>
                {category}
                <span className="mx-[8px]">·</span>
              </>
            )}
            <time dateTime={publishedAt}>{formatPostDate(publishedAt)}</time>
          </p>

          <h1 className="mt-[16px] max-w-[1000px] text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-balance text-white max-sm:mt-[12px] max-sm:text-[36px] max-sm:leading-[38px]">
            {title}
          </h1>

          {excerpt && (
            <p className="mt-[24px] max-w-[790px] text-[22px] leading-[1.5] tracking-[-0.02em] text-white/60 max-sm:mt-[18px] max-sm:text-[18px]">
              {excerpt}
            </p>
          )}

          <p className="mt-[24px] text-[18px] tracking-[-0.02em] text-white max-sm:mt-[18px] max-sm:text-[16px]">
            {author && (
              <>
                {byLabel} <span className="font-bold">{author}</span>
                <span className="mx-[8px] text-white/60">·</span>
              </>
            )}
            {readTime} {minReadLabel}
          </p>

          {image && (
            <div className="relative mt-[70px] aspect-[1200/640] w-full overflow-hidden rounded-[15px] bg-white/10 max-sm:mt-[40px] max-sm:aspect-[4/3]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1279px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};

export default BlogArticleHero;

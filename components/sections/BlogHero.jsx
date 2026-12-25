import { blogHero } from "@/config/blog";
import Form from "next/form";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const { titleHighlight, title, searchPlaceholder } = blogHero;

const BlogHero = () => {
  return (
    <>
      {/* Same hero as the Work page: the glows run on behind the filters, so the
          section only clips sideways. */}
      <Section
        id="blog-hero"
        className="relative overflow-x-clip pt-[186px] pb-[70px] max-xl:pt-[150px] max-sm:pt-[130px] max-sm:pb-[40px]"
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

        <Container className="relative z-10 flex flex-col items-center max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            as="h1"
            className="text-center"
            title={
              <>
                <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  {titleHighlight}
                </span>
                <br />
                {title}
              </>
            }
            titleClassName="text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[40px] max-sm:leading-[42px]"
          />

          <Form
            action="/blog"
            scroll={false}
            replace
            role="search"
            className="mt-[30px] flex h-[85px] w-[1033px] max-w-none items-center rounded-[60px] bg-white/15 pr-[16px] pl-[42px] backdrop-blur-[20px] max-xl:w-full max-sm:mt-[24px] max-sm:h-[60px] max-sm:pr-[8px] max-sm:pl-[22px]"
          >
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>

            <input
              id="blog-search"
              type="search"
              name="q"
              placeholder={searchPlaceholder}
              className="h-full min-w-0 flex-1 bg-transparent text-[22px] leading-[1.5] tracking-[-0.02em] text-white placeholder:text-white/48 focus:outline-none max-sm:text-[16px]"
            />

            <button
              type="submit"
              aria-label="Search"
              className="flex size-[53px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white max-sm:size-[44px]"
            >
              <Image
                src="/icons/search-icon.svg"
                alt=""
                width={24}
                height={23}
                className="h-[23px] w-[24px] max-sm:h-[19px] max-sm:w-[20px]"
              />
            </button>
          </Form>
        </Container>
      </Section>
    </>
  );
};

export default BlogHero;

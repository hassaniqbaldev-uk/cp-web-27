import { pageMetadata } from "@/lib/seo/metadata";
import BookCall from "@/components/sections/BookCall";
import WebsiteReviewHero from "@/components/sections/WebsiteReviewHero";
import WebsiteReviewProcess from "@/components/sections/WebsiteReviewProcess";
import Footer from "@/components/layout/Footer";

export const metadata = pageMetadata("/website-review");

const WebsiteReview = () => {
  return (
    <>
      <WebsiteReviewHero />
      <WebsiteReviewProcess />
      {/* Book a call is the footer CTA here, so it sits on the footer glow. */}
      <Footer
        cta={
          <BookCall
            id="website-review-book-call"
            className="relative z-10 pt-[120px] pb-[150px] max-sm:pt-[80px] max-sm:pb-[100px]"
          />
        }
      />
    </>
  );
};

export default WebsiteReview;

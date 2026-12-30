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
      <BookCall id="website-review-book-call" />
      <Footer cta={null} gradient={false} />
    </>
  );
};

export default WebsiteReview;

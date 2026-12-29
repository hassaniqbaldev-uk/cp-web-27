import {
  getIndustryDetail,
  industryDetails,
  industryProcessLayout,
} from "@/config/industries";
import Footer from "@/components/layout/Footer";
import HomeFooterCta from "@/components/layout/HomeFooterCta";
import Faqs from "@/components/sections/Faqs";
import IndustryBanner from "@/components/sections/IndustryBanner";
import IndustryBuild from "@/components/sections/IndustryBuild";
import IndustryHero from "@/components/sections/IndustryHero";
import IndustryProblems from "@/components/sections/IndustryProblems";
import IndustryProof from "@/components/sections/IndustryProof";
import SeoProcess from "@/components/sections/SeoProcess";
import Testimonials from "@/components/sections/Testimonials";
import { JsonLd, industryPageSchema } from "@/lib/seo/jsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";

// One page per sector in config/industries.js; any other slug is a 404.
export const dynamicParams = false;

export const generateStaticParams = () =>
  industryDetails.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;

  return pageMetadata(`/industries/${slug}`);
};

const IndustryDetail = async ({ params }) => {
  const { slug } = await params;
  const industry = getIndustryDetail(slug);

  if (!industry) notFound();

  const {
    hero,
    features,
    problems,
    builds,
    proof,
    process,
    banner,
    testimonialsBanner,
    faqs,
    footerTitle,
  } = industry;

  // Circle layout and icons are shared; each sector supplies the copy.
  const processSteps = industryProcessLayout.map((step, index) => ({
    ...step,
    ...process.steps[index],
  }));

  return (
    <>
      <JsonLd data={industryPageSchema(`/industries/${slug}`)} />

      <IndustryHero hero={hero} features={features} />

      <IndustryProblems
        title={problems.title}
        intro={problems.intro}
        items={problems.items}
      />

      <IndustryBuild
        title={builds.title}
        cta={builds.cta}
        items={builds.items}
      />

      <IndustryProof proof={proof} />

      <SeoProcess
        id="industry-process"
        title={
          <>
            {process.title[0]} <br />
            <span className="text-orange">{process.title[1]}</span>
          </>
        }
        subtitle={process.subtitle}
        items={processSteps}
      />

      <IndustryBanner banner={banner} />

      <Testimonials
        id="industry-testimonials"
        bannerText={
          <>
            {testimonialsBanner.lines[0]} <br className="max-xl:hidden" />
            {testimonialsBanner.lines[1]}
          </>
        }
        bannerCtaLabel={testimonialsBanner.ctaLabel}
        bannerHref={testimonialsBanner.href}
      />

      <Faqs id="industry-faqs" items={faqs} />

      <Footer
        cta={
          <HomeFooterCta
            title={
              <>
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  {footerTitle[0]}
                </span>
                <br />
                {footerTitle[1]}
              </>
            }
          />
        }
      />
    </>
  );
};

export default IndustryDetail;

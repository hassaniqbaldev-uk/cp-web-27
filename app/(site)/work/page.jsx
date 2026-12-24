import { paidMediaFormServices } from "@/config/common";
import Footer from "@/components/layout/Footer";
import ServiceFooterCta from "@/components/layout/ServiceFooterCta";
import WorkHero from "@/components/sections/WorkHero";
import WorkProjects from "@/components/sections/WorkProjects";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("/work");

const Work = () => {
  return (
    <>
      {/* One black backdrop so the hero glows can run on behind the projects. */}
      <div className="bg-black">
        <WorkHero />
        <WorkProjects />
      </div>

      <Footer
        cta={
          <ServiceFooterCta
            title={
              <>
                <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                  Not sure
                </span>{" "}
                <br className="max-xl:hidden" />
                where your <br />
                ad budget is <br className="max-xl:hidden" />
                going?
              </>
            }
            subtitle="Send us the accounts and the pages. We’ll show you what’s working, what’s wasting money and which channel to put more into."
            quote="Spending on Google and Meta but not sure which brings enquiries."
            phoneTitleClassName="max-sm:text-[32px] max-sm:leading-[34px]"
            submitLabel="Send my ad details"
            services={paidMediaFormServices}
          />
        }
      />
    </>
  );
};

export default Work;

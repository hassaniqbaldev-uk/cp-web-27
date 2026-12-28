"use client";

import { legalDocuments, legalGroups } from "@/config/legal";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "../ui/Container";
import ListingCard from "../ui/ListingCard";
import Section from "../ui/Section";

// Placeholder: card link label, to be confirmed.
const CTA_LABEL = "View document";

// The legal documents, grouped, as the same grey cards as the Services and
// Industries listings: a grid on desktop, a slider below (as on Services).
const groups = legalGroups.map((group) => ({
  ...group,
  documents: legalDocuments.filter(({ group: id }) => id === group.id),
}));

const DocumentCard = ({ slug, title, description, icon }) => (
  <ListingCard
    icon={icon}
    title={title}
    description={description}
    href={`/legal/${slug}`}
    ctaLabel={CTA_LABEL}
  />
);

const LegalGroups = () => {
  return (
    <>
      <Section
        id="legal-documents"
        className="pt-[130px] pb-[130px] max-xl:pt-[100px] max-xl:pb-[100px] max-sm:pt-[70px] max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          {groups.map(({ id, title, description, documents }, index) => (
            <div
              key={id}
              className={
                index > 0 ? "mt-[90px] max-xl:mt-[70px] max-sm:mt-[50px]" : ""
              }
            >
              <div className="flex items-end justify-between gap-[30px] max-xl:flex-col max-xl:items-center max-xl:gap-[10px] max-xl:text-center">
                <h2 className="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[28px] max-sm:leading-[32px]">
                  {title}
                </h2>

                {/* Two lines on desktop (split in config); one flowing line below. */}
                <p className="text-text-body text-left text-[18px] leading-[26px] tracking-[-0.02em] max-xl:text-center max-xl:text-balance max-sm:text-[16px] max-sm:leading-[24px]">
                  {description[0]} <br className="max-xl:hidden" />
                  {description[1]}
                </p>
              </div>

              <ul className="mt-[30px] grid grid-cols-3 gap-x-[33px] gap-y-[34px] max-xl:hidden">
                {documents.map((document) => (
                  <li key={document.slug}>
                    <DocumentCard {...document} />
                  </li>
                ))}
              </ul>

              {/* Tablets: two cards at a time; phones: one. */}
              <div className="mt-[30px] hidden max-xl:block max-sm:mt-[24px]">
                <Swiper
                  modules={[Autoplay, Pagination]}
                  rewind
                  autoplay={{ delay: 4000, disableOnInteraction: false }}
                  slidesPerView={1}
                  spaceBetween={16}
                  breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 24 } }}
                  pagination={{ clickable: true }}
                  style={{
                    "--swiper-pagination-color": "#1A1A1A",
                    "--swiper-pagination-bullet-inactive-color": "#1A1A1A",
                    "--swiper-pagination-bullet-inactive-opacity": "0.2",
                  }}
                  className="pb-[40px]!"
                >
                  {documents.map((document) => (
                    <SwiperSlide key={document.slug} className="h-auto!">
                      <DocumentCard {...document} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          ))}
        </Container>
      </Section>
    </>
  );
};

export default LegalGroups;

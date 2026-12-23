"use client";

import { servicesListingIcons } from "@/config/common";
import { servicesMenu } from "@/config/navigation";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "../ui/Container";
import ListingCard from "../ui/ListingCard";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Placeholder: card link label, to be confirmed.
const CTA_LABEL = "View service";

// The Services mega menu's groups and pages, as cards.
const groups = servicesMenu.categories.map(
  ({ id, title, description, items }) => ({
    id,
    title,
    description,
    services: items.map(({ label, description: text, href }) => ({
      title: label,
      description: text,
      href,
      icon: servicesListingIcons[href],
    })),
  }),
);

const ServicesGroups = () => {
  return (
    <>
      <Section
        id="services-groups"
        className="pt-[130px] pb-[100px] max-xl:pt-[100px] max-sm:pt-[70px] max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          {/* Placeholder: drafted heading and subline, to be replaced. */}
          <SectionHeading
            className="text-center"
            title={
              <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                Pick a service.
              </span>
            }
            titleClassName="text-[75px] leading-[65px] font-extrabold tracking-[-0.06em] max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle="Each page covers what's included, how we work and the projects we've delivered."
            subtitleClassName="text-text-body mt-[20px] text-[22px] font-medium tracking-[-0.02em] text-balance max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          {groups.map(({ id, title, description, services }, index) => (
            <div
              key={id}
              className={`max-sm:mt-[50px] ${index === 0 ? "mt-[70px] max-xl:mt-[60px]" : "mt-[90px] max-xl:mt-[70px]"}`}
            >
              <div className="flex items-end justify-between gap-[30px] max-xl:flex-col max-xl:items-center max-xl:gap-[10px] max-xl:text-center">
                <h3 className="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[28px] max-sm:leading-[32px]">
                  {title}
                </h3>

                <p className="text-text-body text-[18px] leading-[26px] tracking-[-0.02em] max-sm:text-[16px] max-sm:leading-[24px]">
                  {description}
                </p>
              </div>

              <ul className="mt-[30px] grid grid-cols-3 gap-x-[33px] gap-y-[34px] max-xl:hidden">
                {services.map((service) => (
                  <li key={service.href}>
                    <ListingCard {...service} ctaLabel={CTA_LABEL} />
                  </li>
                ))}
              </ul>

              {/* Tablets: two cards at a time; phones: one. */}
              <div className="mt-[30px] hidden max-xl:block max-sm:mt-[24px]">
                <Swiper
                  modules={[Autoplay, Pagination]}
                  rewind
                  autoplay={
                    services.length > 1
                      ? { delay: 4000, disableOnInteraction: false }
                      : false
                  }
                  slidesPerView={1}
                  spaceBetween={16}
                  breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 24 } }}
                  pagination={{ clickable: true }}
                  style={{
                    "--swiper-pagination-color": "#1A1A1A",
                    "--swiper-pagination-bullet-inactive-color": "#1A1A1A",
                    "--swiper-pagination-bullet-inactive-opacity": "0.2",
                  }}
                  className={services.length > 1 ? "pb-[40px]!" : ""}
                >
                  {services.map((service) => (
                    <SwiperSlide key={service.href} className="h-auto!">
                      <ListingCard {...service} ctaLabel={CTA_LABEL} />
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

export default ServicesGroups;

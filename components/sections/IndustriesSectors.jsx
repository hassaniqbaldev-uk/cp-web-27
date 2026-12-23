"use client";

import { industriesSectors } from "@/config/common";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "../ui/Container";
import ListingCard from "../ui/ListingCard";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const SectorCard = ({ recentWork, ...sector }) => (
  <ListingCard
    {...sector}
    footerLabel="Recent work"
    footerText={recentWork}
    className="min-h-[430px] max-sm:min-h-0"
  />
);

const IndustriesSectors = () => {
  return (
    <>
      <Section
        id="sectors"
        className="pt-[130px] pb-[100px] max-xl:pt-[100px] max-xl:pb-[100px] max-sm:pt-[70px] max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                Pick your sector.
              </span>
            }
            titleClassName="text-[75px] leading-[65px] font-extrabold tracking-[-0.06em] max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle="Each page shows work from that sector only, the problems we usually solve and the services that fit."
            subtitleClassName="text-text-body mt-[20px] text-[22px] font-medium tracking-[-0.02em] text-balance max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          <ul className="mt-[51px] grid grid-cols-3 gap-x-[33px] gap-y-[34px] max-xl:hidden">
            {industriesSectors.map((sector) => (
              <li key={sector.id}>
                <SectorCard {...sector} />
              </li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. */}
          <div className="mt-[50px] hidden max-xl:block max-sm:mt-[36px]">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop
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
              {industriesSectors.map((sector) => (
                <SwiperSlide key={sector.id} className="h-auto!">
                  <SectorCard {...sector} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default IndustriesSectors;

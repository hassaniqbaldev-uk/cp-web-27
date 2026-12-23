"use client";

import { recruitmentBuilds } from "@/config/common";
import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Button from "../ui/Button";
import ColorIcon from "../ui/ColorIcon";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const BuildCard = ({ icon, title, description }) => (
  <div className="group hover:bg-blue flex h-full min-h-[311px] flex-col rounded-[20px] bg-white p-[40px] transition-colors duration-300 ease-out max-xl:min-h-[260px] max-sm:min-h-0 max-sm:p-[30px]">
    <ColorIcon
      src={icon}
      className="size-[60px] text-black transition-colors duration-300 ease-out group-hover:text-white max-sm:size-[48px]"
    />

    {/* Pinned to the bottom so the text lines up across a row. */}
    <div className="mt-auto pt-[40px] max-sm:pt-[30px]">
      <h3 className="text-[35px] leading-[46px] font-bold tracking-[-0.07em] text-black transition-colors duration-300 ease-out group-hover:text-white max-sm:text-[28px] max-sm:leading-[34px]">
        {title}
      </h3>

      <p className="text-text-body mt-[15px] text-[18px] leading-[23px] tracking-[-0.02em] transition-colors duration-300 ease-out group-hover:text-white max-sm:mt-[10px] max-sm:text-[16px] max-sm:leading-[22px]">
        {description}
      </p>
    </div>
  </div>
);

const RecruitmentBuild = () => {
  return (
    <>
      <Section
        id="recruitment-build"
        className="relative overflow-hidden pt-[140px] pb-[140px] max-xl:pt-[100px] max-xl:pb-[100px] max-sm:pt-[70px] max-sm:pb-[70px]"
      >
        <Image
          src="/images/home/gradient-bg-testimonials.png"
          alt=""
          fill
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 flex flex-col items-center max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title="What we build for recruiters"
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[40px]"
          />

          <ul className="mt-[60px] grid w-full grid-cols-3 gap-[33px] max-xl:hidden">
            {recruitmentBuilds.map((build) => (
              <li key={build.id}>
                <BuildCard {...build} />
              </li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. */}
          <div className="mt-[50px] hidden w-full max-xl:block max-sm:mt-[30px]">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              slidesPerView={1}
              spaceBetween={16}
              breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 20 } }}
              pagination={{ clickable: true }}
              style={{
                "--swiper-pagination-color": "#1A1A1A",
                "--swiper-pagination-bullet-inactive-color": "#1A1A1A",
                "--swiper-pagination-bullet-inactive-opacity": "0.2",
              }}
              className="pb-[40px]!"
            >
              {recruitmentBuilds.map((build) => (
                <SwiperSlide key={build.id} className="h-auto!">
                  <BuildCard {...build} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <Button
            href="/services/website-design-development"
            className="mt-[50px] rounded-[60px] bg-black px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-xl:mt-[30px] max-sm:mt-[40px] max-sm:px-[22px] max-sm:py-[12px] max-sm:text-[15px]"
          >
            See our web services
          </Button>
        </Container>
      </Section>
    </>
  );
};

export default RecruitmentBuild;

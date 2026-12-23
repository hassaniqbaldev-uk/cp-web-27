"use client";

import { recruitmentProblems } from "@/config/common";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const ProblemCard = ({ title, fix, index }) => (
  <div className="flex h-full items-center gap-[23px] rounded-[20px] bg-[#f1f1f1] p-[45px] max-xl:flex-col max-xl:items-start max-xl:p-[30px] max-sm:p-[24px]">
    <span className="flex size-[158px] shrink-0 items-center justify-center rounded-full bg-white max-xl:size-[110px] max-sm:size-[90px]">
      <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-[65px] leading-[74px] font-extrabold tracking-[-0.06em] text-transparent max-xl:text-[48px] max-xl:leading-[54px] max-sm:text-[40px] max-sm:leading-[46px]">
        {String(index + 1).padStart(2, "0")}
      </span>
    </span>

    <div>
      <h3 className="text-[25px] leading-[30px] font-bold tracking-[-0.05em] text-black max-sm:text-[22px] max-sm:leading-[28px]">
        {title}
      </h3>

      <p className="mt-[20px] text-[17px] leading-[26px] tracking-[-0.02em] text-black/75 max-sm:mt-[12px] max-sm:text-[16px] max-sm:leading-[24px]">
        {fix}
      </p>
    </div>
  </div>
);

const RecruitmentProblems = () => {
  return (
    <>
      <Section
        id="recruitment-problems"
        className="pt-[140px] pb-[140px] max-xl:pt-[100px] max-xl:pb-[100px] max-sm:pt-[70px] max-sm:pb-[70px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex items-center justify-between gap-[40px] max-xl:flex-col max-xl:gap-[20px] max-xl:text-center">
            <SectionHeading
              title="Sound familiar?"
              titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[40px]"
            />

            <p className="text-text-body w-[560px] text-[22px] leading-[29px] font-medium tracking-[-0.02em] max-xl:w-auto max-xl:max-w-[560px] max-sm:text-[16px] max-sm:leading-[24px]">
              The same four problems come up with almost every recruiter we talk
              to. Here is what we do about each one.
            </p>
          </div>

          <ul className="mt-[50px] grid grid-cols-2 gap-x-[33px] gap-y-[35px] max-xl:hidden">
            {recruitmentProblems.map(({ id, title, fix }, index) => (
              <li key={id}>
                <ProblemCard title={title} fix={fix} index={index} />
              </li>
            ))}
          </ul>

          {/* Tablets: two cards at a time; phones: one. */}
          <div className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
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
              {recruitmentProblems.map(({ id, title, fix }, index) => (
                <SwiperSlide key={id} className="h-auto!">
                  <ProblemCard title={title} fix={fix} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default RecruitmentProblems;

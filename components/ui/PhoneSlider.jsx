"use client";

import { Children } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

// One card at a time with dots on phones, two on tablets (sections show it
// below xl when they use it there). Takes already-rendered
// cards as children, so server sections can use it without passing data in.
// `tabletPerView` sets how many cards show from 480px up (default two).
const PhoneSlider = ({ children, className = "", tabletPerView = 2 }) => {
  return (
    <div className={className}>
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        rewind
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        spaceBetween={16}
        breakpoints={{
          480: { slidesPerView: tabletPerView, spaceBetween: 20 },
        }}
        pagination={{ clickable: true }}
        style={{
          "--swiper-pagination-color": "#1A1A1A",
          "--swiper-pagination-bullet-inactive-color": "#1A1A1A",
          "--swiper-pagination-bullet-inactive-opacity": "0.2",
        }}
        className="pb-[50px]!"
      >
        {Children.toArray(children).map((child, index) => (
          <SwiperSlide key={child.key ?? index} className="h-auto!">
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PhoneSlider;

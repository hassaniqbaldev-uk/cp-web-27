"use client";

import { growthNeeds } from "@/config/common";
import Image from "next/image";
import { useRef, useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import ColorIcon from "../ui/ColorIcon";

const EASE = "duration-500 ease-out motion-reduce:transition-none";

// Matches the card's open / close transition (duration-500).
const OPEN_MS = 550;

const cardClassName = "bg-grey/60 overflow-hidden rounded-[20px]";

// Inside of a card: number or image on top, then icon, title, text and button.
// Shared by the desktop row and the phone slider.
const NeedCardBody = ({ item, index, isActive }) => {
  const { icon, title, description, cta, image, imageAlt } = item;

  return (
    <>
      <div
        className={`overflow-hidden rounded-[20px] transition-[height] ${EASE} ${
          isActive ? "h-[257px] max-sm:h-[180px]" : "h-[90px] max-sm:h-[70px]"
        }`}
      >
        <div className="grid h-[257px] w-[459px] max-xl:w-full max-sm:h-[180px]">
          <span
            className={`col-start-1 row-start-1 pt-[15px] pl-[15px] text-[65px] leading-[65px] font-medium tracking-[-0.06em] text-black transition-opacity max-sm:pt-[10px] max-sm:pl-[10px] max-sm:text-[48px] max-sm:leading-[50px] ${EASE} ${
              isActive ? "opacity-0" : "opacity-100"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <Image
            src={image}
            alt={imageAlt}
            width={1121}
            height={766}
            sizes="(max-width: 479px) 100vw, (max-width: 1279px) 50vw, 459px"
            className={`col-start-1 row-start-1 h-[257px] w-[459px] rounded-[20px] object-cover transition-opacity max-xl:w-full max-sm:h-[180px] max-sm:rounded-[14px] ${EASE} ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </div>

      <div className="px-[13px] max-sm:px-[6px]">
        <span
          className={`relative flex size-[76px] items-center justify-center rounded-full bg-white text-black transition-[margin] max-sm:size-[60px] ${EASE} ${
            isActive
              ? "mt-[-40px] max-sm:mt-[-30px]"
              : "mt-[30px] max-sm:mt-[16px]"
          }`}
        >
          <ColorIcon
            soft
            src={icon}
            className="size-[42px] max-sm:size-[32px]"
          />
        </span>

        <h3 className="mt-[18px] text-[25px] leading-[30px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-lg:whitespace-normal max-sm:mt-[14px] max-sm:text-[22px] max-sm:leading-[26px]">
          {title}
        </h3>

        <div
          className={`grid transition-[grid-template-rows,opacity] ${EASE} ${
            isActive
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="text-text-body w-[430px] pt-[22px] text-[18px] leading-[24px] tracking-[-0.02em] max-xl:w-auto max-sm:pt-[10px] max-sm:text-[16px] max-sm:leading-[22px]">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-[35px] mb-[13px] flex max-sm:mt-[20px] max-sm:mb-[6px]">
          <Button
            href={cta.href}
            className={`rounded-full bg-black px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white uppercase max-xl:w-full max-sm:px-[20px] max-sm:py-[12px] max-sm:text-[15px] ${
              isActive ? "w-full" : ""
            }`}
          >
            {cta.label}
          </Button>
        </div>
      </div>
    </>
  );
};

const GrowthNeeds = () => {
  const [activeId, setActiveId] = useState("grow");
  // Tablets and phones: cards start closed; a tap opens one and pauses the slider.
  const [phoneActiveId, setPhoneActiveId] = useState(null);
  const swiperRef = useRef(null);
  // Read inside Swiper callbacks, which can hold an old render's state.
  const phoneActiveRef = useRef(null);

  // Keep the slider's height in step with the card while it opens or closes.
  const followHeight = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    let start;
    const step = (time) => {
      start ??= time;
      swiper.updateAutoHeight(0);
      if (time - start < OPEN_MS) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const openOnPhone = (id) => {
    if (id === phoneActiveRef.current) return;
    phoneActiveRef.current = id;
    setPhoneActiveId(id);
    swiperRef.current?.autoplay.stop();
    followHeight();
  };

  return (
    <>
      <Section id="growth-needs" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                <span className="max-xl:inline-block max-xl:text-balance">
                  Three plans, depending on
                </span>{" "}
                <br />
                <span className="text-black/50 max-xl:inline-block max-xl:text-balance">
                  how much you want to change
                </span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle={
              <>
                A site should keep improving after launch, not sit still until
                the next redesign. Once <br className="max-xl:hidden" />
                real people use it, you learn more in a month than in the whole
                build.
              </>
            }
            subtitleClassName="text-text-body mt-[25px] text-[22px] leading-[33px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[760px] max-xl:text-balance max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          {/* The hovered, focused or tapped card opens; the others close. */}
          <ul className="mt-[55px] flex min-h-[560px] items-center justify-between max-xl:hidden">
            {growthNeeds.map((item, index) => {
              const isActive = item.id === activeId;

              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={`${cardClassName} shrink-0 p-[25px] transition-[width] ${EASE} ${
                    isActive ? "w-[513px]" : "w-[308px]"
                  }`}
                >
                  <NeedCardBody item={item} index={index} isActive={isActive} />
                </li>
              );
            })}
          </ul>

          {/* Tablets (two at a time) and phones (one). Tapping a card opens it
              and pauses the slider; moving to another card closes it and resumes. */}
          <div className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              spaceBetween={16}
              breakpoints={{ 480: { slidesPerView: 2, spaceBetween: 20 } }}
              rewind
              autoHeight
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                if (!phoneActiveRef.current) return;
                phoneActiveRef.current = null;
                setPhoneActiveId(null);
                swiper.autoplay.start();
                followHeight();
              }}
              style={{
                "--swiper-pagination-color": "#1A1A1A",
                "--swiper-pagination-bullet-inactive-color": "#1A1A1A",
                "--swiper-pagination-bullet-inactive-opacity": "0.2",
              }}
              className="pb-[50px]!"
            >
              {growthNeeds.map((item, index) => (
                <SwiperSlide key={item.id}>
                  <div
                    onClick={() => openOnPhone(item.id)}
                    className={`${cardClassName} p-[14px]`}
                  >
                    <NeedCardBody
                      item={item}
                      index={index}
                      isActive={item.id === phoneActiveId}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default GrowthNeeds;

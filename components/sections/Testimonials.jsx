"use client";

import { SHOW_CLUTCH, testimonials } from "@/config/common";
import { Star } from "lucide-react";
import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import TestimonialCard from "../ui/TestimonialCard";

const defaultBannerText = (
  <>
    Launched isn&apos;t finished. Care from £300 a month,{" "}
    <br className="max-xl:hidden" />
    Grow from £750 a month. Rolling, no lock-in.
  </>
);

// The blue banner under the reviews takes its text and button from props, so
// other pages can reuse the section; the defaults are the home page's.
const Testimonials = ({
  id = "testimonials",
  bannerText = defaultBannerText,
  bannerCtaLabel = "See the plans",
  bannerHref = "/services",
}) => {
  return (
    <>
      <Section
        id={id}
        className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/home/gradient-bg-testimonials.png"
          alt=""
          fill
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 flex flex-col items-center max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            title="What clients say"
            titleClassName="text-[65px] text-center leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
          />

          {SHOW_CLUTCH && (
            <div className="mt-[20px] flex items-center gap-[15px] max-sm:mt-[16px] max-sm:gap-[8px]">
              <Image
                src="/images/home/clutch-testimonials-logo.png"
                alt="Clutch"
                width={369}
                height={111}
                className="h-[25px] w-auto max-sm:h-[20px]"
              />

              <span className="bg-text-body/30 h-[20px] w-px max-sm:h-[16px]" />

              <span className="flex">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={14}
                    className="fill-[#EF4335] text-[#EF4335] max-sm:size-[11px]"
                  />
                ))}
              </span>

              <span className="text-[14px] font-medium tracking-[-0.02em] whitespace-nowrap text-black underline underline-offset-[3px] max-sm:text-[12px]">
                4.9/5 from 120+ Clients
              </span>
            </div>
          )}
        </Container>

        <div className="relative z-10 mt-[60px] flex items-stretch max-sm:mt-[40px]">
          {/* The Little Astro client video card is hidden for now; it sat here,
              before the review cards (video /videos/client-testimonial.mp4,
              poster /images/home/little-astro-client-video-thumbnail.png,
              "Ben, Little Astro, Founder"). */}
          <div className="relative min-w-0 flex-1">
            <DragMarquee
              pauseOnHover
              className="h-full mask-[linear-gradient(to_right,transparent_0%,#000_8%,#000_92%,transparent_100%)]"
              trackClassName="flex h-full w-max items-stretch"
              slideClassName="flex shrink-0 pr-[15px]"
            >
              {testimonials.map(({ id, ...testimonial }) => (
                <TestimonialCard
                  key={id}
                  {...testimonial}
                  className="w-[370px] max-sm:w-[290px]"
                />
              ))}
            </DragMarquee>
          </div>
        </div>

        <Container className="relative z-10 mt-[50px] max-xl:px-[40px] max-sm:mt-[40px] max-sm:px-[20px]">
          <div className="bg-blue relative flex items-center justify-between gap-[30px] rounded-[20px] px-[50px] py-[30px] max-xl:flex-col max-xl:gap-[30px] max-xl:p-[40px] max-xl:text-center max-sm:gap-[24px] max-sm:p-[24px]">
            <div className="flex items-center gap-[30px] max-xl:flex-col max-xl:gap-[20px] max-sm:gap-[16px]">
              <Image
                src="/images/home/testimonials-banner-rocket.png"
                alt=""
                width={82}
                height={122}
                className="h-[122px] w-auto max-sm:h-[90px]"
              />

              <p className="text-[35px] leading-[41px] font-extrabold tracking-[-0.07em] text-white max-xl:text-balance max-sm:text-[24px] max-sm:leading-[30px]">
                {bannerText}
              </p>
            </div>

            <div className="flex shrink-0">
              <Button
                href={bannerHref}
                className="rounded-[60px] bg-white px-[20px] py-[10px] text-[16px] font-extrabold tracking-[-0.02em] text-black uppercase"
              >
                {bannerCtaLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default Testimonials;

import Image from "next/image";
import { testimonials } from "@/config/common";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import TestimonialCard from "../ui/TestimonialCard";

// Every client review on one page, in a masonry grid (3 columns, 2 on tablet,
// 1 on phones) on the same gradient as the home Testimonials section.
const TestimonialsGrid = () => {
  return (
    <Section
      id="testimonials-grid"
      className="relative overflow-hidden py-[120px] max-sm:py-[80px]"
    >
      <Image
        src="/images/home/gradient-bg-testimonials.png"
        alt=""
        fill
        className="pointer-events-none z-0 object-cover"
      />

      <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
        <SectionHeading
          title="What clients say"
          titleClassName="text-[65px] text-center leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
        />

        <div className="mt-[60px] columns-3 gap-[20px] max-xl:columns-2 max-sm:mt-[40px] max-sm:columns-1">
          {testimonials.map(({ id, ...testimonial }) => (
            <TestimonialCard
              key={id}
              {...testimonial}
              className="mb-[20px] break-inside-avoid"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default TestimonialsGrid;

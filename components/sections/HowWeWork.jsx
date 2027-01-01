import { howWeWorkItems } from "@/config/common";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { BOOK_CALL_HREF } from "@/lib/cal";

const ItemCard = ({ title, description, className = "" }) => (
  <div
    className={`border-grey flex flex-col rounded-[20px] border p-[30px] max-sm:p-[24px] ${className}`}
  >
    {/* Titles take two lines' height and wrap evenly, so every description
        starts on the same line across the row. */}
    <h3 className="min-h-[56px] text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-balance text-black max-sm:min-h-0">
      {title}
    </h3>

    <p className="text-text-body mt-[16px] text-[16px] leading-[24px] tracking-[-0.02em] text-pretty max-sm:mt-[12px]">
      {description}
    </p>
  </div>
);

const HowWeWork = () => {
  return (
    <>
      <Section className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex items-end justify-between gap-[20px] max-xl:flex-col max-xl:items-center max-xl:gap-[30px] max-xl:text-center max-sm:gap-[24px]">
            <SectionHeading
              title="How we work"
              titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[38px]"
            />

            <div className="flex">
              <Button
                href={BOOK_CALL_HREF}
                className="min-w-max rounded-[60px] bg-black px-[20px] py-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:text-[16px]"
              >
                Book a 15-min call
              </Button>
            </div>
          </div>

          {/* Tablets and phones: the cards run in a drag marquee, edge to edge. */}
          <DragMarquee
            pauseOnHover
            className="mt-[60px] hidden max-xl:-mx-[40px] max-xl:block max-sm:-mx-[20px] max-sm:mt-[30px]"
            trackClassName="flex w-max items-stretch"
            slideClassName="shrink-0 pr-[10px]"
          >
            {howWeWorkItems.map(({ id, title, description }) => (
              <ItemCard
                key={id}
                title={title}
                description={description}
                className="h-full w-[300px] select-none max-sm:w-[260px]"
              />
            ))}
          </DragMarquee>

          {/* The Unicef case study card (howWeWorkCaseStudy in config/common.js)
              is hidden for now; it was the fifth column here. */}
          <div className="mt-[60px] grid grid-cols-4 gap-[10px] max-xl:hidden">
            {howWeWorkItems.map(({ id, title, description }) => (
              <ItemCard key={id} title={title} description={description} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
};

export default HowWeWork;

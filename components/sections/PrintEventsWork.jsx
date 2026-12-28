import { printEventsWork } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import PhoneSlider from "../ui/PhoneSlider";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const projects = printEventsWork.map(
  ({ id, image, imageAlt, tag, title, growth, period, cta }) => (
    <div key={id}>
      <div className="bg-grey/60 relative h-[484px] overflow-hidden rounded-[20px] max-xl:h-[340px] max-sm:h-[280px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 479px) 100vw, (max-width: 1279px) 50vw, 585px"
          className="object-cover"
        />

        <span className="absolute bottom-[20px] left-[20px] rounded-full bg-white/25 px-[18px] py-[8px] text-[16px] leading-[26px] tracking-[-0.02em] text-white backdrop-blur-[20px] max-sm:bottom-[14px] max-sm:left-[14px] max-sm:px-[14px] max-sm:py-[6px] max-sm:text-[14px] max-sm:leading-[20px]">
          {tag}
        </span>
      </div>

      <div className="flex items-center justify-between gap-[20px] px-[20px] pt-[22px] max-xl:flex-col max-xl:items-start max-xl:gap-[14px] max-xl:px-[6px] max-sm:px-[4px] max-sm:pt-[16px]">
        <div>
          <h3 className="text-[35px] leading-[42px] font-bold tracking-[-0.06em] whitespace-nowrap text-black max-xl:whitespace-normal max-sm:text-[26px] max-sm:leading-[30px]">
            {title}
          </h3>

          {growth && (
            <p className="text-text-body mt-[4px] text-[16px] leading-[24px] tracking-[-0.02em]">
              <span className="font-bold text-[#22C05B]">{growth}</span>{" "}
              {period}
            </p>
          )}
        </div>

        {cta && (
          <Button
            href={cta.href}
            className="bg-grey/80 shrink-0 rounded-full px-[24px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:px-[20px] max-sm:py-[11px] max-sm:text-[15px] [&:active]:bg-black! [&:hover]:bg-black!"
          >
            {cta.label}
          </Button>
        )}
      </div>
    </div>
  ),
);

const PrintEventsWork = () => {
  return (
    <>
      <Section id="print-events-work" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                <span className="text-dark-pink">Print</span> we’ve designed
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[32px] max-sm:leading-[34px]"
          />

          <ul className="mt-[62px] grid grid-cols-2 items-start gap-x-[30px] gap-y-[45px] max-xl:hidden">
            {projects.map((project) => (
              <li key={project.key} className="even:mt-[30px]">
                {project}
              </li>
            ))}
          </ul>

          {/* Tablets: two projects at a time; phones: one. */}
          <PhoneSlider className="mt-[50px] hidden max-xl:block max-sm:mt-[30px]">
            {projects}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default PrintEventsWork;

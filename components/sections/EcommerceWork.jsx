import { ecommerceFeaturedWork, ecommerceWork } from "@/config/common";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import PhoneSlider from "../ui/PhoneSlider";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const projects = ecommerceWork.map(
  ({ id, image, imageAlt, title, subtitle, cta }) => (
    <div key={id}>
      <div className="relative h-[485px] overflow-hidden rounded-[20px] max-xl:h-[340px] max-sm:h-[260px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 479px) 100vw, (max-width: 1279px) 50vw, 585px"
          className="object-cover"
        />
      </div>

      <div className="flex items-center justify-between gap-[20px] pt-[20px] max-xl:flex-col max-xl:items-start max-xl:gap-[12px] max-sm:pt-[16px]">
        <div>
          <h3 className="text-[35px] leading-[42px] font-bold tracking-[-0.06em] text-black max-sm:text-[26px] max-sm:leading-[30px]">
            {title}
          </h3>

          <p className="text-text-body text-[18px] leading-[26px] tracking-[-0.02em] max-sm:mt-[4px] max-sm:text-[16px] max-sm:leading-[22px]">
            {subtitle}
          </p>
        </div>

        <Link
          href={cta.href}
          className="group hover:text-dark-pink active:text-dark-pink flex shrink-0 items-center gap-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase transition-colors duration-300 max-sm:text-[15px]"
        >
          {cta.label}

          <ArrowUpRight
            size={18}
            strokeWidth={2.5}
            className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
          />
        </Link>
      </div>
    </div>
  ),
);

const EcommerceWork = () => {
  const { image, imageAlt, tags, title, description, facts, cta } =
    ecommerceFeaturedWork;

  return (
    <>
      <Section id="ecommerce-work" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            title={
              <>
                <span className="text-blue">Online stores</span>{" "}
                <br className="max-xl:hidden" />
                we’ve built and improved
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[32px] max-sm:leading-[34px]"
            className="text-center"
          />

          <div className="mt-[55px] flex items-stretch gap-[10px] max-xl:mt-[50px] max-xl:flex-col max-sm:mt-[30px]">
            <div className="relative min-h-[531px] w-[514px] shrink-0 overflow-hidden rounded-[20px] max-xl:min-h-[420px] max-xl:w-full max-sm:min-h-[260px]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1279px) 100vw, 514px"
                className="object-cover"
              />
            </div>

            <div className="bg-grey/40 flex flex-1 flex-col items-start rounded-[20px] p-[45px] max-sm:p-[22px]">
              <ul className="flex flex-wrap gap-[10px] max-sm:gap-[8px]">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-black/20 px-[20px] py-[10px] text-[14px] leading-[20px] font-medium tracking-[-0.02em] text-black max-sm:px-[14px] max-sm:py-[7px] max-sm:text-[13px]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <h3 className="mt-[30px] max-w-[500px] text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:mt-[20px] max-sm:text-[30px] max-sm:leading-[32px]">
                {title}
              </h3>

              <p className="text-text-body mt-[20px] max-w-[520px] text-[18px] leading-[26px] tracking-[-0.02em] max-sm:mt-[12px] max-sm:text-[16px] max-sm:leading-[24px]">
                {description}
              </p>

              <dl className="mt-[30px] flex flex-wrap gap-[10px] max-sm:mt-[20px] max-sm:gap-[8px]">
                {facts.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-[10px] rounded-full bg-white px-[20px] py-[12px] text-[14px] leading-[20px] tracking-[-0.02em] max-sm:gap-[6px] max-sm:px-[14px] max-sm:py-[8px] max-sm:text-[13px]"
                  >
                    <dt className="text-text-body font-extrabold uppercase">
                      {label}
                    </dt>
                    <dd className="text-text-body">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto flex pt-[30px] max-sm:w-full max-sm:pt-[24px]">
                <Button
                  href={cta.href}
                  className="rounded-full bg-black px-[30px] py-[13px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:w-full max-sm:px-[20px] max-sm:py-[12px] max-sm:text-[15px]"
                >
                  {cta.label}
                </Button>
              </div>
            </div>
          </div>

          <ul className="mt-[30px] grid grid-cols-2 gap-[30px] max-xl:gap-[20px] max-sm:hidden">
            {projects.map((project) => (
              <li key={project.key}>{project}</li>
            ))}
          </ul>

          {/* Phones: one project at a time. */}
          <PhoneSlider className="mt-[30px] hidden max-sm:block">
            {projects}
          </PhoneSlider>
        </Container>
      </Section>
    </>
  );
};

export default EcommerceWork;

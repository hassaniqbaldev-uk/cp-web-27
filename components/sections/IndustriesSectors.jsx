import { industriesSectors } from "@/config/common";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ColorIcon from "../ui/ColorIcon";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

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
            subtitleClassName="text-text-body mt-[20px] text-[22px] font-medium tracking-[-0.02em] max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          <ul className="mt-[51px] grid grid-cols-3 gap-x-[33px] gap-y-[34px] max-xl:grid-cols-2 max-xl:gap-[24px] max-sm:mt-[36px] max-sm:grid-cols-1 max-sm:gap-[20px]">
            {industriesSectors.map(
              ({ id, icon, title, description, recentWork, href }) => (
                <li key={id}>
                  <Link
                    href={href}
                    className="group bg-grey hover:bg-blue flex h-full min-h-[430px] flex-col rounded-[20px] p-[40px] text-black transition-colors duration-300 ease-out hover:text-white max-sm:min-h-0 max-sm:p-[30px]"
                  >
                    <span className="flex size-[79px] shrink-0 items-center justify-center rounded-full bg-white max-sm:size-[64px]">
                      <ColorIcon
                        soft
                        src={icon}
                        className="size-[42px] text-black max-sm:size-[34px]"
                      />
                    </span>

                    <h3 className="mt-[29px] max-w-[269px] text-[35px] leading-[38px] font-bold tracking-[-0.07em] max-sm:mt-[24px] max-sm:text-[30px] max-sm:leading-[33px]">
                      {title}
                    </h3>

                    <p className="mt-[14px] text-[18px] leading-[26px] tracking-[-0.02em] max-sm:text-[16px] max-sm:leading-[24px]">
                      {description}
                    </p>

                    {/* Pinned to the bottom so the rules line up across a row. */}
                    <div className="mt-auto pt-[24px]">
                      <div className="flex items-start justify-between gap-[15px] border-t border-black/20 pt-[21px] transition-colors duration-300 ease-out group-hover:border-white/20">
                        <div>
                          <p className="text-[14px] leading-[18px] font-medium">
                            Recent work
                          </p>

                          <p className="mt-[5px] text-[16px] leading-[22px] font-semibold">
                            {recentWork}
                          </p>
                        </div>

                        <span className="group-hover:text-blue flex size-[45px] shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors duration-300 ease-out">
                          <ArrowUpRight
                            size={18}
                            strokeWidth={2.5}
                            className="transition-[rotate] duration-300 ease-out group-hover:rotate-45"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </Container>
      </Section>
    </>
  );
};

export default IndustriesSectors;

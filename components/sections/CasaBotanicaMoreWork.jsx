import { casaBotanicaMoreWork, workListingProjects } from "@/config/common";
import Image from "next/image";
import CircularTextButton from "../ui/CircularTextButton";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import WorkProjectCard from "../ui/WorkProjectCard";

const { title, titleHighlight, badgeLabel, badgeHref, projectIds } =
  casaBotanicaMoreWork;

const projects = projectIds
  .map((id) => workListingProjects.find((project) => project.id === id))
  .filter(Boolean);

const CasaBotanicaMoreWork = () => {
  return (
    <>
      <Section
        id="casa-botanica-more-work"
        className="bg-white pt-[150px] pb-[150px] max-xl:py-[120px] max-sm:py-[80px]"
      >
        <Container className="relative max-xl:px-[40px] max-sm:px-[20px]">
          <div className="absolute top-[-110px] left-[calc(50%+420px)] max-xl:hidden">
            <CircularTextButton
              href={badgeHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={badgeLabel}
              image="/icons/visit-live-site-badge.svg"
              imageWidth={136.673}
              imageHeight={136.677}
              className="size-[136.673px]"
            >
              <Image
                src="/icons/visit-live-site-arrow.svg"
                alt=""
                width={28.9182}
                height={28.9182}
              />
            </CircularTextButton>
          </div>

          <h2 className="text-center text-[75px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]">
            {title}{" "}
            <span className="-mb-[0.15em] bg-[linear-gradient(90deg,var(--color-dark-pink)_66.35%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] pb-[0.15em] text-transparent">
              {titleHighlight}
            </span>
          </h2>

          <ul className="mt-[75px] flex gap-[30px] max-lg:flex-col max-lg:gap-[60px] max-sm:mt-[40px] max-sm:gap-[50px]">
            {projects.map((project) => (
              <li key={project.id} className="flex-1">
                <WorkProjectCard
                  project={project}
                  light
                  sizes="(max-width: 1023px) 100vw, 588px"
                  imageClassName="aspect-[587.5625/400.9085]"
                />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
};

export default CasaBotanicaMoreWork;

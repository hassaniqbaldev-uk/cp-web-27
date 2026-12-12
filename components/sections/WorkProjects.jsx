"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { workListingFilters, workListingProjects } from "@/config/common";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Container } from "../ui/Container";
import Section from "../ui/Section";

const PAGE_SIZE = 12;

const MENU_ITEM_CLASSNAME =
  "hover:bg-grey focus:bg-grey block cursor-pointer rounded-[5px] px-[10px] py-[8px] text-[16px] text-black";

const uniqueValues = (key) => [
  ...new Set(workListingProjects.map((project) => project[key])),
];

const FILTER_MENUS = [
  { key: "industry", label: "Industries", allLabel: "All industries" },
  { key: "service", label: "Services", allLabel: "All services" },
].map((menu) => ({ ...menu, options: uniqueValues(menu.key) }));

// Every word of the search has to appear somewhere in the project details.
const matchesSearch = (project, query) => {
  const haystack = [
    project.client,
    project.title,
    project.industry,
    project.service,
  ]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
};

const chunkRows = (items) =>
  items.reduce((rows, item, index) => {
    if (index % 2 === 0) rows.push([item]);
    else rows[rows.length - 1].push(item);
    return rows;
  }, []);

const ProjectCard = ({ project, isLarge, titleClassName, className = "" }) => {
  const { client, title, image, imageAlt, href } = project;

  return (
    <Link
      href={href}
      className={`group block shrink-0 max-lg:w-full ${isLarge ? "w-[688px] max-xl:w-[57.2%]" : "w-[447px] max-xl:w-[37.2%]"} ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[15px] ${
          isLarge
            ? "h-[469px] max-xl:aspect-[688/469] max-xl:h-auto"
            : "h-[305px] max-xl:aspect-[447/305] max-xl:h-auto"
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={`(max-width: 1023px) 100vw, ${isLarge ? "688px" : "447px"}`}
          className="object-cover"
        />
      </div>

      <p className="mt-[30px] text-[16px] leading-[1.3] font-bold text-[#e4e4e480] uppercase max-sm:mt-[20px] max-sm:text-[14px]">
        {client}
      </p>

      <h3
        className={`mt-[10px] text-[35px] leading-[37px] font-bold tracking-[-0.05em] text-white max-lg:max-w-[600px] max-sm:mt-[8px] max-sm:text-[26px] max-sm:leading-[30px] ${titleClassName}`}
      >
        {title}
      </h3>
    </Link>
  );
};

const ProjectsGrid = ({ query = "" }) => {
  const [activeId, setActiveId] = useState(workListingFilters[0].id);
  const [selected, setSelected] = useState({ industry: null, service: null });
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [prevQuery, setPrevQuery] = useState(query);

  // A new search starts back at the first page.
  if (query !== prevQuery) {
    setPrevQuery(query);
    setVisibleCount(PAGE_SIZE);
  }

  const projects = workListingProjects.filter(
    (project) =>
      (activeId === "all" || project.category === activeId) &&
      (!selected.industry || project.industry === selected.industry) &&
      (!selected.service || project.service === selected.service) &&
      matchesSearch(project, query),
  );

  const rows = chunkRows(projects.slice(0, visibleCount));
  const hasMore = projects.length > visibleCount;

  const selectTab = (id) => {
    setActiveId(id);
    setVisibleCount(PAGE_SIZE);
  };

  const selectOption = (key, value) => {
    setSelected((current) => ({ ...current, [key]: value }));
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <Section
        id="work-projects"
        className="relative pb-[160px] max-sm:pb-[100px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="flex h-[68px] items-center justify-between border-y border-white/30 max-xl:h-auto max-xl:flex-col max-xl:items-start max-xl:gap-[20px] max-xl:border-0">
            <ul className="no-scrollbar flex h-full items-center gap-[37px] max-xl:h-[68px] max-xl:w-full max-xl:overflow-x-auto max-xl:border-y max-xl:border-white/30 max-sm:h-[56px] max-sm:gap-[24px]">
              {workListingFilters.map(({ id, label }) => {
                const isActive = id === activeId;

                return (
                  <li key={id} className="relative h-full shrink-0">
                    <button
                      type="button"
                      onClick={() => selectTab(id)}
                      aria-pressed={isActive}
                      className={`h-full cursor-pointer text-[18px] font-bold tracking-[-0.07em] whitespace-nowrap text-white transition-opacity duration-300 max-sm:text-[16px] ${
                        isActive ? "" : "hover:opacity-60"
                      }`}
                    >
                      {label}
                    </button>

                    <span
                      className={`absolute bottom-[-1px] left-0 h-[2px] w-full bg-white transition-opacity duration-300 max-xl:bottom-0 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-[6px]">
              {FILTER_MENUS.map(({ key, label, allLabel, options }) => (
                <DropdownMenu key={key} modal={false}>
                  <DropdownMenuTrigger className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[50px] bg-white/20 px-[25px] py-[10px] text-[18px] font-bold tracking-[-0.07em] text-white max-sm:px-[20px] max-sm:py-[8px] max-sm:text-[16px]">
                    {selected[key] ?? label}
                    <Image
                      src="/icons/chevron-down-work-filter.svg"
                      alt=""
                      width={9.86328}
                      height={6.34629}
                      className="shrink-0 transition-[rotate] duration-300 in-data-popup-open:rotate-180"
                    />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    sideOffset={10}
                    positionerClassName="z-1000"
                    className="w-auto min-w-[200px] rounded-[10px] bg-white p-[5px] text-black shadow-lg ring-0"
                  >
                    <DropdownMenuItem
                      onClick={() => selectOption(key, null)}
                      className={MENU_ITEM_CLASSNAME}
                    >
                      {allLabel}
                    </DropdownMenuItem>

                    {options.map((option) => (
                      <DropdownMenuItem
                        key={option}
                        onClick={() => selectOption(key, option)}
                        className={`${MENU_ITEM_CLASSNAME} ${
                          selected[key] === option ? "bg-grey" : ""
                        }`}
                      >
                        {option}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ))}
            </div>
          </div>

          {rows.length > 0 ? (
            <ul className="mt-[90px] flex flex-col gap-[67px] max-lg:gap-[60px] max-sm:mt-[50px] max-sm:gap-[50px]">
              {rows.map((row, rowIndex) => {
                const isLargeFirst = rowIndex % 2 === 0;

                return (
                  <li
                    key={row.map(({ id }) => id).join("-")}
                    className="flex items-start justify-between max-lg:flex-col max-lg:gap-[60px] max-sm:gap-[50px]"
                  >
                    {row.map((project, index) => {
                      const isLarge = isLargeFirst ? index === 0 : index === 1;

                      return (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          isLarge={isLarge}
                          titleClassName={
                            !isLarge
                              ? "max-w-[426px]"
                              : isLargeFirst
                                ? "max-w-[515px]"
                                : "max-w-[656px]"
                          }
                          className={
                            isLarge
                              ? ""
                              : isLargeFirst
                                ? "mt-[64px] max-xl:mt-[48px] max-lg:mt-0"
                                : "mt-[82px] max-xl:mt-[60px] max-lg:mt-0"
                          }
                        />
                      );
                    })}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-[90px] text-center text-[18px] tracking-[-0.02em] text-white/60 max-sm:mt-[50px] max-sm:text-[16px]">
              Nothing here yet.
            </p>
          )}

          {hasMore && (
            <div className="mt-[90px] flex justify-center max-sm:mt-[50px]">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="group hover:bg-dark-pink inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase transition-colors duration-300 ease-out hover:text-white max-sm:px-[24px] max-sm:py-[12px] max-sm:text-[16px]"
              >
                Load more projects
                <Image
                  src="/icons/arrow-load-more-work.svg"
                  alt=""
                  width={9.71}
                  height={9.71}
                  className="shrink-0 rotate-180 transition-[filter] duration-300 group-hover:invert"
                />
              </button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};

// The hero search sends ?q= to the URL; reading it needs a Suspense boundary.
const SearchedProjectsGrid = () => {
  const query = useSearchParams().get("q") ?? "";

  return <ProjectsGrid query={query.trim()} />;
};

// The unfiltered grid is the fallback, so the full list is still in the initial HTML.
const WorkProjects = () => (
  <Suspense fallback={<ProjectsGrid />}>
    <SearchedProjectsGrid />
  </Suspense>
);

export default WorkProjects;

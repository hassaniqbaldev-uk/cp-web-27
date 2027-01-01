"use client";

import BookCallButton from "@/components/ui/BookCallButton";
import ColorIcon from "@/components/ui/ColorIcon";
import MenuIconBuild, {
  BuildIcon,
  hasBuildIcon,
  preloadBuildIcons,
} from "@/components/ui/MenuIconBuild";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { VISIBLE_MENU_LINKS } from "@/config/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Width of the white pointer above the panel, from the design.
const POINTER_WIDTH = 29.584;

// Items per row in the right-hand panel.
const COLUMNS = 2;

const TICK_ICON = "/icons/menu-circle-tick.svg";
const ALL_INDUSTRIES_ICON = "/images/common/stat-icons/layout.svg";

// How far the page may move (a smooth-scroll glide finishing, say) before
// an open panel closes.
const CLOSE_SCROLL = 10;

// A desktop header link that opens a large panel: groups on the left, the
// active group's pages on the right, and a booking box underneath. Used for
// Services and Industries; `menu` is their config from config/navigation.js.
// The panel opens on hover, or by tapping the label on touch screens.
const MegaMenu = ({ label, href, menu, triggerClassName, anchor }) => {
  const { categories, cta } = menu;
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(categories[0].id);
  const [pointerLeft, setPointerLeft] = useState(null);
  // Bumped on hover so that group's icons remount and build again. Keyed by
  // group id, or by page link for a single page icon.
  const [replays, setReplays] = useState({});

  const replay = (id) =>
    setReplays((counts) => ({ ...counts, [id]: (counts[id] ?? 0) + 1 }));

  const labelRef = useRef(null);
  const popupRef = useRef(null);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  const active = categories.find(({ id }) => id === activeId);

  // Load the icons in the background so they build the first time it opens.
  useEffect(() => {
    const icons = categories.flatMap(({ icon, items }) =>
      menu.layout === "sectors"
        ? [{ src: icon }]
        : (items ?? []).map((item) => ({ src: item.icon, tint: true })),
    );

    if (menu.layout === "sectors")
      icons.push({ src: TICK_ICON }, { src: ALL_INDUSTRIES_ICON, tint: true });

    const timer = setTimeout(() => preloadBuildIcons(icons), 1000);

    return () => clearTimeout(timer);
  }, [categories, menu.layout]);

  // The panel is centred under the header, so point the pointer at the
  // Services label. Work out the panel's left edge from the header and the
  // panel's layout width: its on-screen box is still scaling while it opens.
  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => {
      const labelRect = labelRef.current?.getBoundingClientRect();
      const anchorRect = anchor?.current?.getBoundingClientRect();
      const popupWidth = popupRef.current?.offsetWidth;

      if (!labelRect || !anchorRect || !popupWidth) return;

      const popupLeft = anchorRect.left + (anchorRect.width - popupWidth) / 2;

      setPointerLeft(
        labelRect.left + labelRect.width / 2 - popupLeft - POINTER_WIDTH / 2,
      );
    });

    return () => cancelAnimationFrame(frame);
  }, [open, anchor]);

  const close = () => setOpen(false);

  // Scrolling the page closes the panel.
  useEffect(() => {
    if (!open) return;

    const openedAt = window.scrollY;

    const onScroll = () => {
      if (Math.abs(window.scrollY - openedAt) > CLOSE_SCROLL) setOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);

        // Start from the first group each time the panel opens.
        if (nextOpen) setActiveId(categories[0].id);
      }}
    >
      {/* A button, not a link: hovering opens the panel, and tapping it
          opens or closes it on touch screens. The panel links to `href`. */}
      <PopoverTrigger
        // Hover only where there's a real mouse: touch screens fire fake
        // hover events after a tap, which would reopen the panel.
        openOnHover={canHover}
        delay={100}
        closeDelay={150}
        className={`inline-flex cursor-pointer items-center gap-[10px] ${triggerClassName}`}
      >
        <span ref={labelRef}>{label}</span>

        <ChevronDown
          size={16}
          strokeWidth={2.5}
          className="shrink-0 in-data-popup-open:rotate-180"
        />
      </PopoverTrigger>

      <PopoverContent
        ref={popupRef}
        anchor={anchor}
        sideOffset={35}
        positionerClassName="z-1000"
        data-lenis-prevent
        className="w-[min(1283px,calc(100vw-40px))] gap-0 overflow-visible rounded-[30px] bg-white p-0 text-black shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-0"
      >
        <span
          aria-hidden
          style={{ left: pointerLeft ?? 0 }}
          className={`absolute bottom-[calc(100%-1px)] h-[25.621px] w-[29.584px] bg-white [clip-path:polygon(50%_0,100%_100%,0_100%)] ${
            pointerLeft === null ? "invisible" : ""
          }`}
        />

        {/* Scrolls inside the rounded panel on short screens, so the pointer
            above it stays visible. */}
        <div className="flex max-h-(--available-height) gap-[25px] overflow-y-auto rounded-[30px] py-[30px] pr-[30px] pl-[40px]">
          {menu.layout === "sectors" ? (
            <SectorsPanel
              categories={categories.slice(0, VISIBLE_MENU_LINKS)}
              allHref={href}
              cta={cta}
              activeId={activeId}
              setActiveId={setActiveId}
              replays={replays}
              replay={replay}
              close={close}
            />
          ) : (
            <>
              <ul className="flex w-[414px] shrink-0 flex-col gap-[20px] pt-[10px]">
                {categories.map(
                  (
                    { id, title, description, icon, iconWidth, iconHeight },
                    index,
                  ) => {
                    const isActive = id === activeId;

                    return (
                      <li key={id} className="relative">
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => {
                            setActiveId(id);
                            replay(id);
                          }}
                          onMouseEnter={() => {
                            setActiveId(id);
                            replay(id);
                          }}
                          onFocus={() => setActiveId(id)}
                          className={`flex h-[104px] w-full cursor-pointer items-center gap-[15px] rounded-[20px] p-[20px] text-left transition-colors duration-300 ${
                            isActive
                              ? "bg-blue text-white"
                              : "bg-[#F3F3F3] text-black"
                          }`}
                        >
                          <span className="relative isolate flex size-[64px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                            {hasBuildIcon(icon) ? (
                              <MenuIconBuild
                                key={replays[id] ?? 0}
                                src={icon}
                                width={iconWidth}
                                height={iconHeight}
                                turn={index}
                              />
                            ) : typeof icon === "string" ? (
                              <Image
                                src={icon}
                                alt=""
                                width={iconWidth}
                                height={iconHeight}
                                style={{ height: iconHeight }}
                                className="w-auto"
                              />
                            ) : (
                              <IconComponent icon={icon} />
                            )}

                            <ActiveIconTint isActive={isActive} />
                          </span>

                          <span>
                            <span
                              className={`block text-[22px] leading-[1.1] font-extrabold tracking-[-0.04em] ${
                                isActive ? "text-white" : "text-[#242424]"
                              }`}
                            >
                              {title}
                            </span>

                            <span className="mt-[5px] block text-[14px] leading-[20px]">
                              {description}
                            </span>
                          </span>
                        </button>

                        {/* Points from the active group to its pages. */}
                        {isActive && (
                          <span
                            aria-hidden
                            className="bg-blue absolute top-1/2 left-full h-[16.491px] w-[11.316px] -translate-y-1/2 [clip-path:polygon(0_0,100%_50%,0_100%)]"
                          />
                        )}
                      </li>
                    );
                  },
                )}
              </ul>

              <div className="flex flex-1 flex-col rounded-[30px] bg-[#F3F3F3] px-[35px] pt-[35px] pb-[32px]">
                <p className="text-[35px] leading-[26px] font-bold tracking-[-0.04em] text-[#111114]">
                  {active.title}
                </p>

                {/* Every group's list sits in the same grid cell and only the active
                one shows, so the panel keeps the tallest group's height while
                hovering between groups. */}
                <div className="mt-[33px] mb-[24px] grid">
                  {categories.map(({ id, items }) => {
                    const isActive = id === activeId;

                    return (
                      <ul
                        key={id}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={`grid grid-cols-2 content-start gap-x-[30px] [grid-area:1/1] ${
                          isActive ? "" : "invisible"
                        }`}
                      >
                        {items.map(
                          (
                            {
                              label: itemLabel,
                              description,
                              href,
                              icon: itemIcon,
                            },
                            index,
                          ) => {
                            // Rules sit between items in the same column, not
                            // after the last one.
                            const isLastInColumn =
                              index + COLUMNS >= items.length;

                            return (
                              <li
                                key={href}
                                className={`${index >= COLUMNS ? "pt-[16px]" : ""} ${
                                  isLastInColumn
                                    ? ""
                                    : "border-b border-black/18 pb-[16px]"
                                }`}
                              >
                                <Link
                                  href={href}
                                  onClick={close}
                                  onMouseEnter={() => replay(href)}
                                  className="group/item flex items-start gap-[15px]"
                                >
                                  <span className="group-hover/item:bg-blue flex size-[47.621px] shrink-0 items-center justify-center rounded-full bg-white transition-colors duration-300 group-hover/item:text-white">
                                    {/* Builds again when its group or the
                                        page itself is hovered. */}
                                    <BuildIcon
                                      key={`${replays[id] ?? 0}-${replays[href] ?? 0}`}
                                      src={itemIcon}
                                      tint
                                      turn={index}
                                      className="size-[22px]"
                                      fallback={
                                        <ColorIcon
                                          src={itemIcon}
                                          className="size-[22px]"
                                        />
                                      }
                                    />
                                  </span>

                                  <span className="pt-[3.3px]">
                                    <span className="block text-[18px] leading-[20px] font-bold tracking-[-0.02em] text-[#111114]">
                                      {itemLabel}
                                    </span>

                                    <span className="mt-[3px] block text-[14px] leading-[18px] text-[#6b6b76]">
                                      {description}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            );
                          },
                        )}
                      </ul>
                    );
                  })}
                </div>

                {/* Text on the left, the booking button on the right. */}
                <div className="mt-auto flex items-center justify-between gap-[30px] rounded-[20px] bg-[linear-gradient(205.66deg,#EC9122_0%,#EC3593_98.87%)] px-[30px] py-[24px] text-white">
                  <div>
                    <p className="text-[18px] leading-[1.1] font-extrabold tracking-[-0.04em]">
                      {cta.title} {cta.titleSecondLine}
                    </p>

                    <p className="mt-[8px] text-[14px] leading-[18px] tracking-[-0.02em]">
                      {cta.description}
                    </p>
                  </div>

                  <BookCallButton
                    onClick={close}
                    className="group hover:bg-dark-pink shrink-0 gap-[10px] rounded-[60px] bg-white px-[30px] py-[15px] text-[14px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-black uppercase transition-colors duration-300 ease-out hover:text-white"
                  >
                    {cta.label}

                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.5}
                      className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
                    />
                  </BookCallButton>
                </div>
              </div>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

// The Industries panel body: a list of sectors on the left and the active
// sector's summary, checklist and page link on the right.
const SectorsPanel = ({
  categories,
  allHref,
  cta,
  activeId,
  setActiveId,
  replays,
  replay,
  close,
}) => (
  <>
    <ul className="flex w-[414px] shrink-0 flex-col gap-[12px] py-[10px]">
      {categories.map(
        (
          { id, title, href, icon, iconWidth, iconHeight, iconInvert },
          index,
        ) => {
          const isActive = id === activeId;
          const iconClassName = `w-auto max-w-[24px] object-contain ${iconInvert ? "invert" : ""}`;

          return (
            <li key={id}>
              {/* Hovering previews the sector; clicking opens its page. */}
              <Link
                href={href}
                onClick={close}
                onMouseEnter={() => {
                  setActiveId(id);
                  replay(id);
                }}
                onFocus={() => setActiveId(id)}
                className={`flex h-[56.393px] w-full cursor-pointer items-center gap-[13px] rounded-[15px] px-[10px] text-left text-[20px] leading-[1.1] font-extrabold tracking-[-0.04em] transition-colors duration-300 ${
                  isActive ? "bg-blue text-white" : "bg-[#F3F3F3] text-black"
                }`}
              >
                <span className="relative isolate flex size-[36.393px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                  <BuildIcon
                    key={replays[id] ?? 0}
                    src={icon}
                    turn={index}
                    style={{ height: 18 }}
                    className={iconClassName}
                    fallback={
                      <Image
                        src={icon}
                        alt=""
                        width={iconWidth}
                        height={iconHeight}
                        style={{ height: 18 }}
                        className={iconClassName}
                      />
                    }
                  />

                  <ActiveIconTint isActive={isActive} />
                </span>

                {title}
              </Link>
            </li>
          );
        },
      )}

      <li>
        <Link
          href={allHref}
          onClick={close}
          onMouseEnter={() => replay(allHref)}
          className="group hover:bg-blue flex h-[56.393px] w-full items-center gap-[13px] rounded-[15px] bg-[#F3F3F3] px-[10px] text-[20px] leading-[1.1] font-extrabold tracking-[-0.04em] text-black transition-colors duration-300 hover:text-white"
        >
          <span className="group-hover:text-blue flex size-[36.393px] shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors duration-300">
            <BuildIcon
              key={replays[allHref] ?? 0}
              src={ALL_INDUSTRIES_ICON}
              tint
              turn={categories.length}
              className="size-[20px]"
              fallback={
                <ColorIcon src={ALL_INDUSTRIES_ICON} className="size-[20px]" />
              }
            />
          </span>
          View all industries
          <ArrowUpRight
            size={16}
            strokeWidth={2.5}
            className="mr-[10px] ml-auto shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
          />
        </Link>
      </li>
    </ul>

    <div className="flex flex-1 flex-col rounded-[30px] bg-[#F3F3F3] px-[30px] pt-[45px] pb-[30px]">
      {/* Every sector's summary sits in the same grid cell and only the
          active one shows, so the panel keeps its height while hovering. */}
      <div className="mb-[30px] grid px-[15px]">
        {categories.map(
          ({ id, title, description, listTitle, items, href, linkLabel }) => {
            const isActive = id === activeId;
            const half = Math.ceil(items.length / 2);

            return (
              <div
                key={id}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`[grid-area:1/1] ${isActive ? "" : "invisible"}`}
              >
                <p className="text-[35px] leading-[26px] font-bold tracking-[-0.04em] text-[#111114]">
                  {title}
                </p>

                <p className="mt-[20px] max-w-[676px] text-[18px] leading-[24px] text-black">
                  {description}
                </p>

                <span
                  aria-hidden
                  className="mt-[24px] block h-px bg-black/20"
                />

                <p className="mt-[29px] text-[16px] leading-[18px] font-bold text-black uppercase">
                  {listTitle}
                </p>

                <div className="mt-[26px] flex">
                  {[items.slice(0, half), items.slice(half)].map(
                    (column, columnIndex) => (
                      <ul
                        key={columnIndex}
                        className={`flex w-[301px] flex-col gap-[18px] ${
                          columnIndex
                            ? "border-l border-black/20 pl-[61px]"
                            : ""
                        }`}
                      >
                        {column.map((item, itemIndex) => (
                          <li
                            key={item}
                            className="flex items-center gap-[10px] text-[16px] leading-[20px] font-medium text-[#111114]"
                          >
                            <span className="flex size-[16px] shrink-0 items-center justify-center">
                              {/* Ticks draw in down the list, again each
                                  time the sector is hovered. */}
                              <BuildIcon
                                key={replays[id] ?? 0}
                                src={TICK_ICON}
                                turn={columnIndex * half + itemIndex}
                                className="size-[14px]"
                                fallback={
                                  <Image
                                    src={TICK_ICON}
                                    alt=""
                                    width={14}
                                    height={14}
                                  />
                                }
                              />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>

                <Link
                  href={href}
                  onClick={close}
                  className="group hover:bg-dark-pink mt-[39px] inline-flex items-center gap-[10px] rounded-[60px] bg-black px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase transition-colors duration-300 ease-out"
                >
                  {linkLabel}

                  <ArrowUpRight
                    size={14}
                    strokeWidth={2.5}
                    className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
                  />
                </Link>
              </div>
            );
          },
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-[30px] rounded-[20px] bg-[linear-gradient(205.66deg,#EC9122_0%,#EC3593_98.87%)] p-[30px] text-white">
        <div>
          <p className="text-[22px] leading-[1.1] font-extrabold tracking-[-0.04em]">
            {cta.title}
          </p>

          <p className="mt-[10px] text-[14px] leading-[18px] tracking-[-0.02em]">
            {cta.description}
          </p>
        </div>

        <BookCallButton
          onClick={close}
          className="group hover:bg-dark-pink shrink-0 gap-[10px] rounded-[60px] bg-white px-[30px] py-[15px] text-[14px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-black uppercase transition-colors duration-300 ease-out hover:text-white"
        >
          {cta.label}

          <ArrowUpRight
            size={14}
            strokeWidth={2.5}
            className="shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45"
          />
        </BookCallButton>
      </div>
    </div>
  </>
);

// Turns a tab's black icon blue while the tab is active (hovered or
// selected): a blue layer blended with "lighten" recolours the black and
// greys and leaves the white circle and white details as they are.
const ActiveIconTint = ({ isActive }) => (
  <span
    aria-hidden
    className={`bg-blue pointer-events-none absolute inset-0 mix-blend-lighten transition-opacity duration-300 ${
      isActive ? "opacity-100" : "opacity-0"
    }`}
  />
);

// Renders a react-icons group icon at the size of the design's group icons.
const IconComponent = ({ icon: Icon }) => (
  <Icon size={30} className="text-black" />
);

export default MegaMenu;

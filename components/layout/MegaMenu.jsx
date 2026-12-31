"use client";

import BookCallButton from "@/components/ui/BookCallButton";
import ColorIcon from "@/components/ui/ColorIcon";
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

// How far the page may move (a smooth-scroll glide finishing, say) before
// an open panel closes.
const CLOSE_SCROLL = 10;

// A desktop header link that opens a large panel: groups on the left, the
// active group's pages on the right, and a booking box underneath. Used for
// Services and Industries; `menu` is their config from config/navigation.js.
// The label links to `href` and the panel opens on hover, or by tapping the
// arrow on touch screens.
const MegaMenu = ({ label, href, menu, triggerClassName, anchor }) => {
  const { categories, cta } = menu;
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(categories[0].id);
  const [pointerLeft, setPointerLeft] = useState(null);

  const labelRef = useRef(null);
  const popupRef = useRef(null);
  const arrowRef = useRef(null);
  const clickedRef = useRef(false);

  const active = categories.find(({ id }) => id === activeId);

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
      onOpenChange={(nextOpen, { reason }) => {
        // After a click the pointer is still on the label while the new page
        // loads; don't let that count as a fresh hover.
        if (nextOpen && reason === "trigger-hover" && clickedRef.current) {
          return;
        }

        setOpen(nextOpen);

        // Start from the first group each time the panel opens.
        if (nextOpen) setActiveId(categories[0].id);
      }}
    >
      <PopoverTrigger
        openOnHover
        delay={100}
        closeDelay={150}
        nativeButton={false}
        render={<Link href={href} />}
        // Clicking the label follows the link; skip Base UI's toggle so the
        // panel closes instead of staying pinned open. Tapping the arrow
        // toggles the panel instead, for touch screens with no hover (iPad).
        onClick={(event) => {
          event.preventBaseUIHandler();

          if (arrowRef.current?.contains(event.target)) {
            event.preventDefault();

            if (!open) setActiveId(categories[0].id);
            setOpen(!open);

            return;
          }

          clickedRef.current = true;
          close();
        }}
        onPointerLeave={() => {
          clickedRef.current = false;
        }}
        className={`inline-flex cursor-pointer items-center gap-[10px] ${triggerClassName}`}
      >
        <span ref={labelRef}>{label}</span>

        {/* A bigger tap area round the arrow, without moving it. */}
        <span
          ref={arrowRef}
          className="m-[-12px] flex items-center justify-center p-[12px]"
        >
          <ChevronDown
            size={16}
            strokeWidth={2.5}
            className="shrink-0 in-data-popup-open:rotate-180"
          />
        </span>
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
              close={close}
            />
          ) : (
            <>
              <ul className="flex w-[414px] shrink-0 flex-col gap-[20px] pt-[10px]">
                {categories.map(
                  ({ id, title, description, icon, iconWidth, iconHeight }) => {
                    const isActive = id === activeId;

                    return (
                      <li key={id} className="relative">
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveId(id)}
                          onMouseEnter={() => setActiveId(id)}
                          onFocus={() => setActiveId(id)}
                          className={`flex h-[104px] w-full cursor-pointer items-center gap-[15px] rounded-[20px] p-[20px] text-left transition-colors duration-300 ${
                            isActive
                              ? "bg-blue text-white"
                              : "bg-[#F3F3F3] text-black"
                          }`}
                        >
                          <span className="relative isolate flex size-[64px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                            {typeof icon === "string" ? (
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
                                  className="group/item flex items-start gap-[15px]"
                                >
                                  <span className="group-hover/item:bg-blue flex size-[47.621px] shrink-0 items-center justify-center rounded-full bg-white transition-colors duration-300 group-hover/item:text-white">
                                    <ColorIcon
                                      src={itemIcon}
                                      className="size-[22px]"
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
  close,
}) => (
  <>
    <ul className="flex w-[414px] shrink-0 flex-col gap-[12px] py-[10px]">
      {categories.map(
        ({ id, title, href, icon, iconWidth, iconHeight, iconInvert }) => {
          const isActive = id === activeId;

          return (
            <li key={id}>
              {/* Hovering previews the sector; clicking opens its page. */}
              <Link
                href={href}
                onClick={close}
                onMouseEnter={() => setActiveId(id)}
                onFocus={() => setActiveId(id)}
                className={`flex h-[56.393px] w-full cursor-pointer items-center gap-[13px] rounded-[15px] px-[10px] text-left text-[20px] leading-[1.1] font-extrabold tracking-[-0.04em] transition-colors duration-300 ${
                  isActive ? "bg-blue text-white" : "bg-[#F3F3F3] text-black"
                }`}
              >
                <span className="relative isolate flex size-[36.393px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                  <Image
                    src={icon}
                    alt=""
                    width={iconWidth}
                    height={iconHeight}
                    style={{ height: 18 }}
                    className={`w-auto max-w-[24px] object-contain ${iconInvert ? "invert" : ""}`}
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
          className="group hover:bg-blue flex h-[56.393px] w-full items-center gap-[13px] rounded-[15px] bg-[#F3F3F3] px-[10px] text-[20px] leading-[1.1] font-extrabold tracking-[-0.04em] text-black transition-colors duration-300 hover:text-white"
        >
          <span className="group-hover:text-blue flex size-[36.393px] shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors duration-300">
            <ColorIcon
              src="/images/common/stat-icons/layout.svg"
              className="size-[20px]"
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
                        {column.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-[10px] text-[16px] leading-[20px] font-medium text-[#111114]"
                          >
                            <span className="flex size-[16px] shrink-0 items-center justify-center">
                              <Image
                                src="/icons/menu-circle-tick.svg"
                                alt=""
                                width={14}
                                height={14}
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

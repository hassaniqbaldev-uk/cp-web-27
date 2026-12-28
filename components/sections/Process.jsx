"use client";

import { processSteps } from "@/config/common";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import Button from "../ui/Button";
import DragMarquee from "../ui/DragMarquee";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// The white step card: badge, title and text.
const StepCard = ({
  step: { step, title, description, borderClassName, textClassName },
  className = "",
}) => (
  <div
    className={`rounded-[20px] bg-white p-[30px] max-sm:p-[20px] ${className}`}
  >
    <p
      className={`inline-flex w-fit rounded-full border px-[20px] py-[10px] text-[18px] font-medium tracking-[-0.02em] max-sm:px-[16px] max-sm:py-[6px] max-sm:text-[14px] ${borderClassName} ${textClassName}`}
    >
      STEP {step}
    </p>

    <h3 className="mt-[30px] text-[35px] font-bold tracking-[-0.07em] text-black max-sm:mt-[16px] max-sm:text-[26px] max-sm:leading-[30px]">
      {title}
    </h3>

    <p className="text-text-body mt-[10px] text-[16px] leading-[24px] tracking-[-0.02em]">
      {description}
    </p>
  </div>
);

// Desktop: a card on the timeline, with the dot and line that fill in.
const Step = ({ step }) => {
  const { accentClassName } = step;

  return (
    <li className="flex items-stretch gap-[20px] max-sm:gap-[14px]">
      <div className="flex w-[12px] shrink-0 flex-col items-center">
        <span className="bg-text-body/30 relative size-[12px] shrink-0 rounded-full">
          <span
            data-dot
            className={`absolute inset-0 rounded-full opacity-0 ${accentClassName}`}
          />
        </span>

        <span className="bg-text-body/30 relative w-px flex-1">
          <span
            data-fill
            className={`absolute inset-0 origin-top scale-y-0 ${accentClassName}`}
          />
        </span>
      </div>

      <StepCard step={step} className="flex-1" />
    </li>
  );
};

const DOT_SHARE = 0.15;

const SCRUB = 0.4;

// Smallest gap kept above and below the panel while the steps are locked.
const LOCK_GAP = 20;

// How long the steps glide after each wheel tick or finger lift.
const STEP_GLIDE = 0.6;

// How far a swipe carries on after the finger lifts (ms of its speed).
const SWIPE_CARRY = 250;

const Process = () => {
  const scrollRef = useRef(null);
  const lenis = useLenis();

  // When the page scrolls onto the panel, it holds there and the wheel or
  // swipe moves the steps instead. Once the last (or first) step is reached
  // the page carries on. No pinning, so the layout is untouched. Where the
  // whole panel doesn't fit the screen (tablet, phone) the page holds on the
  // steps box instead. The box has no scroll of its own: this is the only way
  // through the steps. Desktop only: below that the steps are a marquee.
  useEffect(() => {
    const node = scrollRef.current;
    // The grey panel: steps box -> its relative wrapper -> Container.
    const panel = node?.parentElement?.parentElement;

    if (!node || !panel || !lenis) return;

    let locked = false;
    let target = node.scrollTop;
    // window.scrollY, not lenis.scroll: Lenis lags behind native touch
    // scrolling, and the box is measured against the real position.
    let lastScroll = window.scrollY;
    let lockedY = 0;
    let glide;
    let touch = null;

    const maxScroll = () => node.scrollHeight - node.clientHeight;

    const fits = (element) =>
      element.offsetHeight + LOCK_GAP * 2 <= window.innerHeight;

    // What gets centred in the screen while locked: the panel if it fits,
    // otherwise just the steps box.
    const frame = () => (fits(panel) ? panel : node);

    // A box taller than the screen (a phone on its side) sits near the top.
    const lockY = (element) =>
      element.getBoundingClientRect().top +
      window.scrollY -
      Math.max(LOCK_GAP, (window.innerHeight - element.offsetHeight) / 2);

    const stepsLeft = (direction) =>
      direction > 0 ? target < maxScroll() - 1 : target > 1;

    const moveSteps = (delta, duration = STEP_GLIDE) => {
      target = gsap.utils.clamp(0, maxScroll(), target + delta);
      glide?.kill();
      glide = gsap.to(node, {
        scrollTop: target,
        duration,
        ease: "power3.out",
      });
    };

    const unlock = () => {
      locked = false;
      lenis.start();
    };

    const onPageScroll = () => {
      const scroll = window.scrollY;
      const previous = lastScroll;
      lastScroll = scroll;

      if (locked) return;

      // Below desktop the steps are a marquee and this box is hidden.
      if (!node.offsetParent) return;

      const element = frame();

      const direction = Math.sign(scroll - previous);
      const y = lockY(element);
      const crossed =
        direction > 0
          ? previous < y && scroll >= y
          : previous > y && scroll <= y;

      target = node.scrollTop;

      if (!crossed || !stepsLeft(direction)) return;

      locked = true;
      lockedY = y;
      lenis.scrollTo(y, { immediate: true, force: true });
      lastScroll = y;
      lenis.stop();
    };

    // Phones keep a swipe's momentum going natively; hold the page in place.
    const onNativeScroll = () => {
      if (locked && Math.abs(window.scrollY - lockedY) > 1) {
        window.scrollTo(0, lockedY);
      }
    };

    const onWheel = (event) => {
      if (!locked) return;

      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1);
      const direction = Math.sign(delta);

      if (!direction) return;

      // Last step reached: hand the wheel back so the page moves on.
      if (!stepsLeft(direction)) {
        unlock();
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      moveSteps(delta);
    };

    const onTouchStart = (event) => {
      touch = { y: event.touches[0].clientY, time: event.timeStamp, speed: 0 };
    };

    const onTouchMove = (event) => {
      if (!locked || !touch) return;

      const y = event.touches[0].clientY;
      const delta = touch.y - y;
      const direction = Math.sign(delta);

      if (!direction) return;

      // Last step reached: let the next swipe move the page on.
      if (!stepsLeft(direction)) {
        unlock();
        touch = null;
        return;
      }

      event.preventDefault();

      touch.speed = delta / Math.max(1, event.timeStamp - touch.time);
      touch.y = y;
      touch.time = event.timeStamp;

      moveSteps(delta, 0.1);
    };

    // Let a flick carry the steps on a little, like a native scroll.
    const onTouchEnd = () => {
      if (locked && touch?.speed) moveSteps(touch.speed * SWIPE_CARRY);

      touch = null;
    };

    const unsubscribe = lenis.on("scroll", onPageScroll);

    // Native touch scrolling doesn't always reach Lenis, so listen directly.
    const onScroll = () => {
      onNativeScroll();
      onPageScroll();
    };

    // Capture phase, so it runs before Lenis' own wheel handler.
    window.addEventListener("wheel", onWheel, {
      capture: true,
      passive: false,
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, {
      capture: true,
      passive: false,
    });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, { capture: true });
      window.removeEventListener("touchend", onTouchEnd);
      glide?.kill();
      if (locked) unlock();
    };
  }, [lenis]);

  useGSAP(
    () => {
      const node = scrollRef.current;
      const track = node?.firstElementChild;

      if (!node || !track) return;

      const dots = gsap.utils.toArray("[data-dot]", node);
      const fills = gsap.utils.toArray("[data-fill]", node);

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          scroller: node,
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: SCRUB,
        },
      });

      fills.forEach((fill, index) => {
        timeline.to(fill, { scaleY: 1, duration: 1 }, index);

        if (dots[index]) {
          timeline.to(dots[index], { opacity: 1, duration: DOT_SHARE }, index);
        }
      });
    },
    { scope: scrollRef },
  );

  return (
    <>
      <Section className="pb-[120px] max-sm:pb-[80px]">
        <Container className="bg-grey/40 flex justify-between gap-[40px] rounded-[20px] pt-[60px] pr-[60px] pl-[80px] max-xl:w-[calc(100%-80px)] max-xl:flex-col max-xl:gap-[40px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:w-[calc(100%-40px)] max-sm:gap-[30px] max-sm:px-[20px] max-sm:pt-[40px]">
          <div className="flex w-[530px] flex-col items-start max-xl:w-full max-xl:items-center max-xl:text-center">
            <SectionHeading
              title={
                <>
                  <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                    Your roadmap
                  </span>{" "}
                  from idea to impact
                </>
              }
              subtitle={
                "We've refined our delivery process over 10 years to minimize risk and maximize speed to market."
              }
              titleClassName="text-[65px] mt-[10px] font-extrabold tracking-[-0.06em] text-black leading-[65px] max-xl:mt-0 max-xl:text-balance max-sm:text-[32px] max-sm:leading-[34px]"
              subtitleClassName="text-[18px] max-w-[400px] max-xl:mx-auto text-text-body mt-[20px] leading-[28px] tracking-[-0.02em] max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            <div className="flex">
              <Button
                href="/contact"
                className="mt-[45px] rounded-[60px] bg-black px-[20px] py-[10px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:mt-[30px] max-sm:text-[16px]"
              >
                Start your project
              </Button>
            </div>
          </div>

          <div className="relative w-[480px] max-xl:hidden">
            <div
              ref={scrollRef}
              className="no-scrollbar h-[500px] overflow-hidden pb-[30px] max-sm:h-[460px]"
            >
              <ol className="flex flex-col gap-[20px]">
                {processSteps.map((processStep) => (
                  <Step key={processStep.id} step={processStep} />
                ))}
              </ol>
            </div>

            <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[120px] bg-linear-to-b from-[#f4f4f4] to-transparent opacity-85 max-sm:h-[80px]" />

            <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[120px] bg-linear-to-t from-[#f4f4f4] to-transparent opacity-85 max-sm:h-[80px]" />
          </div>

          {/* Tablets and phones: the steps run in a drag marquee, edge to edge
              of the panel. */}
          <DragMarquee
            pauseOnHover
            className="hidden overflow-hidden rounded-b-[20px] pb-[50px] max-xl:-mx-[40px] max-xl:block max-sm:-mx-[20px] max-sm:pb-[40px]"
            trackClassName="flex w-max items-stretch"
            slideClassName="flex shrink-0 pr-[10px]"
          >
            {processSteps.map((processStep) => (
              <StepCard
                key={processStep.id}
                step={processStep}
                className="w-[340px] select-none max-sm:w-[260px]"
              />
            ))}
          </DragMarquee>
        </Container>
      </Section>
    </>
  );
};

export default Process;

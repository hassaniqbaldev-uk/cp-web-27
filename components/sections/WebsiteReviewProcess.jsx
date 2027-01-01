import { reviewPriorities, reviewSteps } from "@/config/common";
import { CircleCheck } from "lucide-react";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WebsiteReviewProcess = () => {
  return (
    <>
      <Section
        id="review-process"
        className="py-[120px] max-xl:px-[40px] max-sm:px-[20px] max-sm:py-[80px]"
      >
        <Container className="bg-grey/40 flex justify-between gap-[45px] rounded-[20px] p-[45px] max-xl:flex-col max-xl:gap-[40px] max-sm:gap-[30px] max-sm:p-[20px]">
          <div className="relative w-[535px] shrink-0 max-xl:order-2 max-xl:mx-auto max-xl:w-full max-xl:max-w-[640px]">
            <div className="relative h-[494px] w-[535px] overflow-hidden rounded-[20px] max-xl:w-full max-sm:h-[260px]">
              <Image
                src="/images/website-review/teleqo-tech-project.png"
                alt="A reviewed homepage with its problems marked up"
                fill
                sizes="(max-width: 1279px) 100vw, 535px"

                className="object-cover"
              />
            </div>

            <div className="absolute right-[20px] bottom-[10px] left-[20px] rounded-[20px] bg-white p-[30px] max-sm:static max-sm:mt-[12px] max-sm:p-[20px]">
              <p className="text-[16px] font-bold tracking-[-0.02em] text-black">
                Top Priorities
              </p>

              <ul className="mt-[10px] grid grid-cols-2 gap-[10px] max-sm:grid-cols-1">
                {reviewPriorities.map((priority) => (
                  <li key={priority} className="flex items-center gap-[10px]">
                    <CircleCheck
                      size={16}
                      strokeWidth={2}
                      className="fill-blue shrink-0 text-white"
                    />

                    <span className="text-text-body text-[12px] tracking-[-0.02em]">
                      {priority}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-[485px] max-xl:w-full">
            <SectionHeading
              className="max-xl:text-center"
              label="What a review looks like"
              title={
                <>
                  Annotated,{" "}
                  <span className="text-black/50">prioritised, short.</span>
                </>
              }
              labelClassName="text-[22px] font-medium tracking-[-0.02em] text-black uppercase max-sm:text-[16px]"
              titleClassName="text-[85px] mt-[10px] leading-[80px] font-extrabold tracking-[-0.07em] text-black max-sm:text-[40px] max-sm:leading-[42px]"
            />

            <ol className="mt-[45px] flex flex-col max-xl:mx-auto max-xl:w-fit max-sm:mt-[30px] max-sm:w-full">
              {reviewSteps.map(({ id, step, text }, index) => (
                <li
                  key={id}
                  className="flex items-center gap-[20px] max-sm:gap-[12px]"
                >
                  <span className="inline-flex h-[50px] w-[130px] shrink-0 items-center justify-center rounded-full bg-white px-[20px] text-center text-[22px] font-medium tracking-[-0.02em] text-black uppercase max-sm:h-[40px] max-sm:w-[96px] max-sm:px-[10px] max-sm:text-[16px]">
                    Step {step}
                  </span>

                  <span className="flex w-[10px] shrink-0 flex-col items-center self-stretch">
                    <span
                      className={`h-[30px] w-px ${index > 0 ? "bg-blue/40" : ""}`}
                    />

                    <span className="bg-blue size-[17px] shrink-0 rounded-full" />

                    <span
                      className={`h-[30px] w-px ${
                        index < reviewSteps.length - 1 ? "bg-blue/40" : ""
                      }`}
                    />
                  </span>

                  <p className="text-[22px] leading-[24px] font-bold tracking-[-0.04em] text-black max-sm:text-[17px] max-sm:leading-[21px]">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default WebsiteReviewProcess;

"use client";

import { webDesignPlatforms } from "@/config/common";
import { Tabs } from "@base-ui/react/tabs";
import Image from "next/image";
import { useState } from "react";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WebDesignPlatforms = () => {
  const [activeId, setActiveId] = useState(webDesignPlatforms[0].id);

  return (
    <>
      <Section
        id="web-design-platforms"
        className="relative overflow-hidden bg-[#0A0616] py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-web-design-platforms.png"
          alt=""
          width={1920}
          height={663}
          className="pointer-events-none absolute bottom-0 left-1/2 z-0 -translate-x-1/2"
        />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                WordPress, Shopify or Webflow: <br />
                <span className="mr-[-0.06em] bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.06em] text-transparent">
                  which platform fits.
                </span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[36px] max-sm:leading-[38px]"
            subtitle="We recommend the platform that suits your team, your content and your budget, not the one we happen to prefer."
            subtitleClassName="mx-auto mt-[30px] max-w-[760px] max-xl:max-w-[640px] max-xl:text-balance text-[22px] leading-[33px] tracking-[-0.02em] text-white max-sm:mt-[16px] max-sm:text-[16px] max-sm:leading-[24px]"
          />

          <Tabs.Root value={activeId} onValueChange={setActiveId}>
            <Tabs.List
              aria-label="Website platforms"
              className="mt-[50px] flex justify-center gap-[10px] max-sm:mt-[35px] max-sm:gap-[14px]"
            >
              {webDesignPlatforms.map(({ id, name, icon: Icon }) => (
                <div key={id} className="flex flex-col items-center">
                  <Tabs.Tab
                    value={id}
                    aria-label={name}
                    className={`gradient-border flex size-[138px] cursor-pointer items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/30 max-sm:size-[90px] ${
                      id === activeId ? "bg-white/30" : "bg-white/20"
                    }`}
                  >
                    <Icon size={65} className="max-sm:size-[42px]" />
                  </Tabs.Tab>

                  <span
                    className={`mt-[18px] h-[31px] w-[36px] bg-white transition-opacity duration-300 [clip-path:polygon(50%_0,100%_100%,0_100%)] max-sm:mt-[14px] max-sm:h-[20px] max-sm:w-[24px] ${
                      id === activeId ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              ))}
            </Tabs.List>

            {webDesignPlatforms.map(
              ({ id, name, description, bestFor, cta }) => (
                <Tabs.Panel
                  key={id}
                  value={id}
                  className="mx-auto flex min-h-[361px] w-[1063px] items-stretch rounded-[30px] bg-white px-[68px] py-[57px] max-xl:min-h-0 max-xl:w-full max-xl:flex-col max-xl:gap-[35px] max-xl:p-[50px] max-sm:gap-[24px] max-sm:rounded-[20px] max-sm:p-[24px]"
                >
                  <div className="flex w-[393px] shrink-0 flex-col justify-between gap-[30px] max-xl:w-full max-xl:gap-[20px] max-sm:gap-[12px]">
                    <h3 className="mt-[10px] text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-xl:mt-0 max-sm:text-[36px] max-sm:leading-[38px]">
                      {name}
                    </h3>

                    <p className="text-text-body max-w-[385px] text-[22px] leading-[33px] tracking-[-0.02em] max-xl:max-w-none max-sm:text-[16px] max-sm:leading-[24px]">
                      {description}
                    </p>
                  </div>

                  <span className="ml-[50px] w-px shrink-0 bg-black/20 max-xl:ml-0 max-xl:h-px max-xl:w-full" />

                  <div className="ml-[50px] flex min-w-0 flex-1 flex-col items-stretch justify-between gap-[30px] max-xl:ml-0 max-xl:w-full max-xl:items-start max-sm:gap-[24px]">
                    <div>
                      <p className="text-[22px] leading-[28px] font-bold tracking-[-0.02em] text-black uppercase max-sm:text-[16px] max-sm:leading-[22px]">
                        Best for:
                      </p>

                      <ul className="mt-[15px] flex flex-col gap-[8px] max-sm:mt-[12px] max-sm:gap-[6px]">
                        {bestFor.map((item) => (
                          <li
                            key={item}
                            className="text-text-body flex items-center gap-[20px] text-[25px] leading-[31px] tracking-[-0.04em] max-sm:gap-[12px] max-sm:text-[18px] max-sm:leading-[24px]"
                          >
                            <span className="bg-blue size-[15px] shrink-0 rounded-full max-sm:size-[10px]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Spans the column with the label on the left and the arrow on the right, as in Figma. */}
                    <div className="flex">
                      <Button
                        href={cta.href}
                        className="min-h-[53px] w-full justify-between! rounded-full bg-black px-[26px] py-[12px] text-left text-[18px] leading-[1.2] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white uppercase max-xl:w-auto max-xl:justify-center! max-sm:px-[20px] max-sm:text-[15px] max-sm:whitespace-normal"
                      >
                        {cta.label}
                      </Button>
                    </div>
                  </div>
                </Tabs.Panel>
              ),
            )}
          </Tabs.Root>
        </Container>
      </Section>
    </>
  );
};

export default WebDesignPlatforms;

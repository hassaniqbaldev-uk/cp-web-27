"use client";

import { contactLinks, officeAddress } from "@/config/common";
import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../ui/ContactForm";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";

const ContactHero = () => {
  return (
    <>
      <Section
        id="contact-hero"
        className="relative overflow-hidden bg-[radial-gradient(105.42%_89.35%_at_98.89%_0%,rgba(0,0,0,0.6)_0%,#000000_100%)] pt-[160px] pb-[120px] max-xl:pt-[150px] max-xl:pb-[100px] max-sm:pt-[130px] max-sm:pb-[70px]"
      >
        <div className="absolute top-0 left-1/2 h-full w-full max-w-[1440px] -translate-x-1/2">
          <Starfield className="absolute right-0 bottom-[-50px] z-0 h-[190px] w-[700px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:hidden" />
        </div>

        <Container className="relative z-10 flex items-start justify-between gap-[45px] max-xl:flex-col max-xl:items-stretch max-xl:gap-[50px] max-xl:px-[40px] max-sm:gap-[40px] max-sm:px-[20px]">
          <div className="w-[523px] max-xl:w-full">
            <SectionHeading
              as="h1"
              className="max-xl:text-center"
              label="Get in touch"
              title={
                <>
                  Tell us what{" "}
                  <span className="bg-[linear-gradient(90deg,var(--color-dark-pink)_0%,var(--color-orange)_100%)] bg-clip-text pr-[0.07em] text-transparent">
                    you need.
                  </span>
                </>
              }
              subtitle="Building something new, improving what you have, or not quite sure yet? Send a few details and we will point you in the right direction."
              labelClassName="text-[22px] font-medium tracking-[-0.02em] text-white uppercase max-sm:text-[16px]"
              titleClassName="text-[85px] mt-[10px] leading-[80px] font-extrabold tracking-[-0.07em] text-white max-sm:text-[40px] max-sm:leading-[42px]"
              subtitleClassName="text-[18px] text-white mt-[14px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[620px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            <figure className="gradient-border mt-[30px] flex items-start gap-[20px] rounded-[20px] bg-white/10 p-[30px] [--gradient-border-image:linear-gradient(140.55deg,rgba(255,255,255,0)_7.24%,rgba(255,255,255,0.6)_47.59%,rgba(255,255,255,0)_76.61%)] [--gradient-border-width:1.24px] max-sm:gap-[14px] max-sm:p-[20px]">
              <Image
                src="/images/home/hassan-avatar-img.png"
                alt=""
                width={60}
                height={60}
                className="size-[60px] shrink-0 rounded-full object-cover max-sm:size-[48px]"
              />

              <div>
                <blockquote className="text-[16px] tracking-[-0.02em] text-white max-sm:text-[15px] max-sm:leading-[22px]">
                  You do not need a finished brief. A few details are enough for
                  us to suggest the next step.
                </blockquote>

                <figcaption className="text-orange mt-[10px] text-[14px] tracking-[-0.02em]">
                  Hassan Iqbal, Managing Director
                </figcaption>
              </div>
            </figure>

            <p className="mt-[30px] text-[18px] tracking-[-0.02em] text-white/80 max-sm:text-[16px]">
              Prefer another way?
            </p>

            <ul className="mt-[20px] flex flex-col">
              {contactLinks.map(({ id, icon: Icon, label, href }) => (
                <li key={id}>
                  <Link
                    href={href}
                    className="flex items-center justify-between gap-[20px] border-b border-white/20 py-[20px] max-sm:gap-[14px] max-sm:py-[16px]"
                  >
                    <span className="flex min-w-0 items-center gap-[20px] max-sm:gap-[14px]">
                      <Icon
                        size={30}
                        strokeWidth={2}
                        className="shrink-0 text-white max-sm:size-[24px]"
                      />

                      <span className="text-[35px] font-medium tracking-[-0.06em] break-words text-white max-sm:text-[24px]">
                        {label}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={25}
                      strokeWidth={2.5}
                      className="shrink-0 text-white max-sm:size-[20px]"
                    />
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href={officeAddress.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-[20px] border-b border-white/20 py-[20px] max-sm:gap-[14px] max-sm:py-[16px]"
                >
                  <address className="flex min-w-0 items-center gap-[20px] not-italic max-sm:gap-[14px]">
                    <MapPin
                      size={30}
                      strokeWidth={2}
                      className="shrink-0 text-white max-sm:size-[24px]"
                    />

                    <span className="text-[24px] leading-[30px] font-medium tracking-[-0.04em] text-white max-sm:text-[18px] max-sm:leading-[24px]">
                      {officeAddress.label}
                    </span>
                  </address>

                  <ArrowUpRight
                    size={25}
                    strokeWidth={2.5}
                    className="shrink-0 text-white max-sm:size-[20px]"
                  />
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-[600px] shrink-0 rounded-[20px] bg-white p-[45px] max-xl:w-full max-sm:px-[20px]">
            <ContactForm showAssurances />
          </div>
        </Container>
      </Section>
    </>
  );
};

export default ContactHero;

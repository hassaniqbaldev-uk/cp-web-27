import { legalHero } from "@/config/legal";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import ColorIcon from "../ui/ColorIcon";
import { Container } from "../ui/Container";
import Section from "../ui/Section";

// Top of a legal document, centred: back to the hub, the document's icon,
// title and last-updated date, on the same backdrop as the hub hero.
const LegalDocumentHero = ({ document }) => {
  const { title, icon, updated } = document;

  return (
    <>
      <Section
        id="legal-document-hero"
        className="relative overflow-hidden bg-black pt-[190px] pb-[110px] max-xl:pt-[150px] max-xl:pb-[90px] max-sm:pt-[130px] max-sm:pb-[60px]"
      >
        <Image
          src="/images/common/gradient-bg-hero.png"
          alt=""
          fill
          priority
          className="pointer-events-none z-0 object-cover"
        />

        <Container className="relative z-10 flex flex-col items-center text-center max-xl:px-[40px] max-sm:px-[20px]">
          <Link
            href="/legal"
            className="inline-flex items-center gap-[8px] text-[16px] leading-[1.3] font-bold tracking-[-0.02em] text-white uppercase transition-opacity duration-300 hover:opacity-60 max-sm:text-[14px]"
          >
            <HiArrowLeft className="size-[16px]" aria-hidden />
            {legalHero.titleHighlight} {legalHero.title}
          </Link>

          <span className="mt-[50px] flex size-[90px] items-center justify-center rounded-[20px] border border-white/20 bg-white/15 backdrop-blur-[20px] max-sm:mt-[36px] max-sm:size-[70px] max-sm:rounded-[16px]">
            <ColorIcon
              src={icon}
              className="size-[42px] text-white max-sm:size-[32px]"
            />
          </span>

          <h1 className="mt-[30px] max-w-[900px] text-[75px] leading-[74px] font-extrabold tracking-[-0.06em] text-balance text-white max-sm:mt-[24px] max-sm:text-[40px] max-sm:leading-[42px]">
            {title}
          </h1>

          {updated && (
            <p className="mt-[20px] text-[18px] tracking-[-0.02em] text-white/70 max-sm:mt-[14px] max-sm:text-[16px]">
              Last updated: {updated}
            </p>
          )}
        </Container>
      </Section>
    </>
  );
};

export default LegalDocumentHero;

import { recruitmentProofStats } from "@/config/common";
import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

// Placeholder: no Amnis case study page yet, so this goes to the work listing.
const CASE_STUDY_HREF = "/work";

const RecruitmentProof = () => {
  return (
    <>
      <Section
        id="recruitment-proof"
        className="pt-[140px] pb-[140px] max-xl:pt-[100px] max-xl:pb-[100px] max-sm:pt-[70px] max-sm:pb-[70px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                Proof from the <span className="text-orange">sector</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[36px] max-sm:leading-[40px]"
          />

          <div className="mt-[80px] flex items-center gap-[84px] rounded-[20px] bg-white p-[30px] shadow-[16px_16px_124px_0px_#00000017] max-xl:mt-[50px] max-xl:flex-col max-xl:items-stretch max-xl:gap-[40px] max-sm:mt-[30px] max-sm:gap-[30px] max-sm:p-[16px] max-sm:pb-[30px]">
            <div className="relative h-[514px] w-[562px] shrink-0 overflow-hidden rounded-[20px] bg-[linear-gradient(216deg,#fff1cf_0%,#ffda7d_100%)] max-xl:aspect-[16/10] max-xl:h-auto max-xl:w-full max-sm:aspect-[562/514] max-sm:rounded-[14px]">
              {/* Amnis site mockups exported from Figma. */}
              <Image
                src="/images/industries/amnis-recruitment-mockups.png"
                alt="Amnis Recruitment website pages"
                fill
                sizes="(max-width: 1279px) 100vw, 562px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start max-sm:px-[8px]">
              <p className="text-[18px] leading-[18px] font-bold tracking-[0.06em] text-black/95 uppercase max-sm:text-[15px]">
                Amnis Recruitment
              </p>

              <h3 className="mt-[20px] max-w-[410px] text-[34px] leading-[41px] font-bold tracking-[-0.06em] text-black max-xl:max-w-none max-sm:mt-[14px] max-sm:text-[26px] max-sm:leading-[32px]">
                Three divisions, one site for clients and candidates
              </h3>

              <ul className="mt-[40px] flex flex-col gap-[17px] max-sm:mt-[30px] max-sm:gap-[14px]">
                {recruitmentProofStats.map(({ id, label, text }, index) => (
                  <li
                    key={id}
                    className="flex items-center gap-[18px] max-sm:gap-[14px]"
                  >
                    <span className="bg-orange flex size-[51px] shrink-0 items-center justify-center rounded-full text-[18px] font-bold tracking-[-0.02em] text-white max-sm:size-[42px] max-sm:text-[16px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="text-[20px] leading-[24px] tracking-[-0.02em] text-black max-sm:text-[16px] max-sm:leading-[22px]">
                      <span className="font-extrabold">{label}</span> {text}
                    </p>
                  </li>
                ))}
              </ul>

              <Button
                href={CASE_STUDY_HREF}
                className="mt-[40px] rounded-[60px] bg-black px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase max-sm:mt-[30px] max-sm:px-[22px] max-sm:py-[12px] max-sm:text-[15px]"
              >
                Read the case study
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default RecruitmentProof;

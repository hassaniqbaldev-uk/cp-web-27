import Image from "next/image";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import Starfield from "../ui/Starfield";

const RecruitmentDivisions = () => {
  return (
    <>
      <Section
        id="recruitment-divisions"
        className="pt-[150px] pb-[140px] max-xl:pt-[100px] max-xl:pb-[100px] max-sm:pt-[70px] max-sm:pb-[70px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="relative flex min-h-[413px] items-center rounded-[30px] bg-[linear-gradient(150deg,#000_45%,#666_100%)] px-[70px] py-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:gap-[40px] max-xl:px-[50px] max-xl:pt-[60px] max-xl:pb-[50px] max-xl:text-center max-sm:gap-[30px] max-sm:rounded-[20px] max-sm:px-[20px] max-sm:pt-[45px] max-sm:pb-[36px]">
            {/* Twinkling stars under the coin, clipped to the card's corners. */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
              <Starfield className="absolute right-0 bottom-[-50px] h-[260px] w-[640px] mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-xl:right-1/2 max-xl:translate-x-1/2 max-sm:h-[200px] max-sm:w-[420px]" />
            </div>

            <div className="relative z-10 max-w-[564px] max-xl:max-w-[600px]">
              <h2 className="max-w-[445px] text-[44px] leading-[52px] font-extrabold tracking-[-0.05em] text-white max-xl:mx-auto max-sm:text-[30px] max-sm:leading-[36px]">
                Running more than one division or brand?
              </h2>

              <p className="mt-[20px] text-[22px] leading-[33px] tracking-[-0.02em] text-white max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]">
                One site with a section for each sector, or a family of sites
                sharing one job feed. We&apos;ll tell you which suits you.
              </p>

              <Button
                href="/contact"
                className="mt-[50px] rounded-[60px] bg-white px-[30px] py-[15px] text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase max-sm:mt-[30px] max-sm:px-[22px] max-sm:py-[12px] max-sm:text-[15px]"
              >
                Book a free call
              </Button>
            </div>

            {/* Pokes out above the card on desktop; sits under the text below
                that. The source is a divide coin, turned -45deg into a % as in
                Figma and clipped to the same box. */}
            <div className="absolute top-[-34px] left-[741px] z-10 aspect-[384/395] w-[384px] overflow-hidden max-xl:relative max-xl:top-auto max-xl:left-auto max-xl:w-[280px] max-sm:w-[200px]">
              <Image
                src="/images/industries/coin-recruitment-divisions.png"
                alt="3D blue percentage coin"
                width={450}
                height={450}
                className="absolute top-[-14%] left-[-18.6%] h-auto w-[131%] max-w-none -rotate-45"
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default RecruitmentDivisions;

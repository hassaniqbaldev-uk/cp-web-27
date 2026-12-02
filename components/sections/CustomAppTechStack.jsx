import { customAppTechStack } from "@/config/common";
import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Starfield from "../ui/Starfield";
import TechBalls from "../ui/TechBalls";

const CustomAppTechStack = () => {
  return (
    <>
      <Section
        id="custom-app-tech-stack"
        className="relative overflow-hidden bg-black py-[120px] max-sm:py-[80px]"
      >
        <Image
          src="/images/services/gradient-bg-custom-app-tech-stack.png"
          alt=""
          fill
          className="pointer-events-none z-0 object-cover"
        />

        <Starfield className="absolute bottom-[-50px] left-1/2 z-0 h-[204px] w-[760px] -translate-x-1/2 mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)]" />

        <Container className="relative z-10 max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                Built on proven tech, <br />
                <span className="text-white/50">connected to your tools</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-white max-xl:text-balance max-sm:text-[30px] max-sm:leading-[32px]"
          />

          <TechBalls
            items={customAppTechStack}
            phoneBallSize={96}
            className="mt-[80px] h-[365px] max-lg:h-[480px] max-sm:mt-[40px] max-sm:h-[300px]"
          />
        </Container>
      </Section>
    </>
  );
};

export default CustomAppTechStack;

import { croCaseStudyStats, smokeyCarterHero } from "@/config/common";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import CircularTextButton from "../ui/CircularTextButton";
import Starfield from "../ui/Starfield";
import CaseStudy from "./CaseStudy";

const CroCaseStudy = () => {
  return (
    <div id="cro-case-study">
      {/* Home page mockup on white; its base fades into the dark section.
          Tablets and phones use the cropped mobile mockup from the home page. */}
      <div className="relative flex justify-center overflow-hidden bg-white">
        <Image
          src="/images/home/smokey-carter-who-we-help-img.png"
          alt="Smokey Carter website on a laptop"
          width={1920}
          height={722}
          className="h-auto w-[1920px] max-w-none shrink-0 max-xl:hidden"
        />

        <Image
          src="/images/home/smokey-carter-who-we-help-img-mobile.png"
          alt="Smokey Carter website on a laptop"
          width={780}
          height={553}
          className="hidden h-auto w-full max-xl:block"
        />

        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[45px] bg-[linear-gradient(to_bottom,rgba(13,11,16,0)_0%,#0D0B10_100%)]" />

        <div className="absolute top-[100px] left-1/2 ml-[430px] max-xl:top-[40px] max-xl:right-[40px] max-xl:left-auto max-xl:ml-0 max-lg:top-[0px] max-lg:right-[24px] max-sm:top-[0px] max-sm:right-[20px]">
          <CircularTextButton
            href={smokeyCarterHero.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit The Smokey Carter live site"
            image="/images/services/circular-text-live-site-ui-ux-process.png"
            imageWidth={130}
            imageHeight={130}
            className="size-[130px] max-lg:size-[110px] max-sm:size-[70px]"
            ringClassName="h-auto w-full invert"
          >
            <ArrowUpRight
              size={30}
              strokeWidth={2.5}
              className="text-black max-sm:size-[20px]"
            />
          </CircularTextButton>
        </div>
      </div>

      <CaseStudy
        className="relative overflow-hidden bg-[#0D0B10] bg-[radial-gradient(90%_60%_at_50%_100%,#77757A_0%,rgba(119,117,122,0)_100%)] pt-[120px] pb-[190px] max-sm:pt-[80px] max-sm:pb-[100px]"
        background={
          <Starfield className="absolute bottom-[-50px] left-1/2 z-0 h-[260px] w-[1100px] -translate-x-1/2 mask-[radial-gradient(ellipse_at_center,#000_25%,transparent_72%)] max-sm:w-[500px]" />
        }
        stats={croCaseStudyStats}
      />
    </div>
  );
};

export default CroCaseStudy;

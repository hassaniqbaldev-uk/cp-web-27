import { amnisVideo } from "@/config/common";
import Image from "next/image";
import CaseStudyVideo from "../ui/CaseStudyVideo";

const { video, poster, videoTitle } = amnisVideo;

const AmnisVideo = () => {
  return (
    <>
      <div
        id="amnis-video"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* A yellow ring peeks out from behind the video's bottom-right corner. */}
        <div className="relative shrink-0 max-xl:w-full">
          <div className="pointer-events-none absolute top-[446.64px] left-[947.42px] flex size-[381.031px] items-center justify-center max-xl:hidden">
            <Image
              src="/images/work/amnis/ring-video.svg"
              alt=""
              width={269.43}
              height={269.43}
              className="h-[269.43px] w-[269.43px] max-w-none -scale-y-100 rotate-135"
            />
          </div>

          <CaseStudyVideo
            src={video}
            poster={poster}
            title={videoTitle}
            className="relative h-[720px] w-[1203px] max-xl:aspect-[1203/720] max-xl:h-auto max-xl:w-full"
          />
        </div>
      </div>
    </>
  );
};

export default AmnisVideo;

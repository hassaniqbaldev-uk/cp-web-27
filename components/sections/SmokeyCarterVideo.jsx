import { smokeyCarterVideo } from "@/config/common";
import Image from "next/image";
import CaseStudyVideo from "../ui/CaseStudyVideo";

const { video, poster, videoTitle } = smokeyCarterVideo;

const SmokeyCarterVideo = () => {
  return (
    <>
      <div
        id="smokey-carter-video"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        {/* A faint flame peeks out from behind the video's bottom-right corner. */}
        <div className="relative shrink-0 max-xl:w-full">
          <Image
            src="/images/work/smokey-carter/flame.png"
            alt=""
            width={205.223}
            height={227.672}
            className="pointer-events-none absolute top-[558.72px] left-[1153.65px] h-[227.672px] w-[205.223px] max-w-none opacity-10 max-xl:hidden"
          />

          <CaseStudyVideo
            src={video}
            poster={poster}
            title={videoTitle}
            className="h-[720px] w-[1203px] max-xl:aspect-[1203/720] max-xl:h-auto max-xl:w-full"
          />
        </div>
      </div>
    </>
  );
};

export default SmokeyCarterVideo;

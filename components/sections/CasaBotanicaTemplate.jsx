import { casaBotanicaTemplate } from "@/config/common";
import Image from "next/image";

const { title, description, problems, image, imageAlt } = casaBotanicaTemplate;

const CasaBotanicaTemplate = () => {
  return (
    <>
      <div
        id="casa-botanica-template"
        className="flex h-full shrink-0 items-center pt-[93px] pb-[22px] max-xl:h-auto max-xl:w-full max-xl:px-[40px] max-xl:py-0 max-sm:px-[20px]"
      >
        <div className="relative h-[720px] w-[1203px] shrink-0 overflow-hidden rounded-[20px] bg-[linear-gradient(117.39deg,#fff_27.78%,#ffd694_92.97%)] max-xl:flex max-xl:h-auto max-xl:w-full max-xl:flex-col-reverse">
          <Image
            src={image}
            alt={imageAlt}
            width={675}
            height={722}
            sizes="(max-width: 1279px) 100vw, 675px"
            className="absolute top-[-1.5px] right-0 h-[722px] w-[675px] max-w-none max-xl:static max-xl:h-auto max-xl:w-full max-xl:max-w-[675px] max-xl:self-end"
          />

          <Image
            src="/images/work/casa-botanica/palm-leaf.png"
            alt=""
            width={235}
            height={172}
            className="pointer-events-none absolute top-0 left-[605px] h-[172px] w-[235px] max-w-none max-xl:hidden"
          />

          <div className="relative z-10 pt-[71px] pl-[59px] max-xl:px-[40px] max-xl:pt-[50px] max-sm:px-[24px] max-sm:pt-[40px]">
            <h2 className="max-w-[460px] text-[55px] leading-[60px] font-extrabold tracking-[-0.07em] text-black max-xl:mx-auto max-xl:text-center max-xl:text-balance max-sm:text-[32px] max-sm:leading-[36px]">
              {title}
            </h2>

            <p className="mt-[30px] max-w-[504px] text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:mx-auto max-xl:text-center max-sm:text-[18px]">
              {description}
            </p>

            <ul className="mt-[51px] w-[519px] max-xl:w-full max-sm:mt-[30px]">
              {problems.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-[18px] border-b border-[#ffd693] py-[20px] first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="mt-[10.5px] size-[13px] shrink-0 rounded-full bg-[#ffd693] max-sm:mt-[7px]" />

                  <span className="w-[504px] shrink-0 text-[22px] leading-[1.5] tracking-[-0.02em] text-black max-xl:w-auto max-xl:shrink max-sm:text-[18px]">
                    {problem}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default CasaBotanicaTemplate;

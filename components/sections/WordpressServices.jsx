import { wordpressServices } from "@/config/common";
import { Container } from "../ui/Container";
import DragMarquee from "../ui/DragMarquee";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WordpressServices = () => {
  return (
    <>
      <Section
        id="wordpress-services"
        className="overflow-hidden py-[120px] max-sm:py-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <SectionHeading
            className="text-center"
            title={
              <>
                Our Wordpress <span className="text-black/50">services</span>
              </>
            }
            titleClassName="text-[65px] leading-[65px] font-extrabold tracking-[-0.06em] text-black max-sm:text-[30px] max-sm:leading-[32px]"
          />
        </Container>

        <DragMarquee
          pauseOnHover
          className="mt-[60px] max-sm:mt-[30px]"
          trackClassName="flex w-max items-stretch"
          slideClassName="flex shrink-0 pr-[30px] max-sm:pr-[16px]"
        >
          {wordpressServices.map(
            ({
              id,
              icon: Icon,
              iconClassName,
              title,
              description,
              className,
            }) => (
              <div
                key={id}
                className={`flex min-h-[507px] w-[380px] flex-col rounded-[20px] p-[30px] max-sm:min-h-0 max-sm:w-[270px] max-sm:p-[16px] ${className}`}
              >
                <span className="flex h-[236px] w-full shrink-0 items-center justify-center rounded-[15px] bg-white max-sm:h-[170px] max-sm:rounded-[12px]">
                  {/* The mask breaks the icon up into small dots. */}
                  <Icon
                    size={160}
                    className={`mask-[radial-gradient(circle,#000_50%,transparent_62%)] mask-size-[4px_4px] max-sm:size-[112px] ${iconClassName}`}
                  />
                </span>

                <div className="px-[20px] pt-[30px] pb-[10px] max-sm:px-[8px] max-sm:pt-[22px] max-sm:pb-[6px]">
                  <h3 className="text-[35px] leading-[42px] font-bold tracking-[-0.06em] whitespace-pre-line text-black max-sm:text-[26px] max-sm:leading-[30px]">
                    {title}
                  </h3>

                  <p className="text-text-body mt-[18px] text-[16px] leading-[23px] tracking-[-0.02em] max-sm:mt-[12px] max-sm:text-[15px] max-sm:leading-[21px]">
                    {description}
                  </p>
                </div>
              </div>
            ),
          )}
        </DragMarquee>
      </Section>
    </>
  );
};

export default WordpressServices;

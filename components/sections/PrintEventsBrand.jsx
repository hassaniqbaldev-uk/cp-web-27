import Image from "next/image";
import { Container } from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const tiles = [
  {
    id: "hassan",
    image: "/images/home/hassan-contact-avatar.png",
    alt: "Hassan Iqbal",
    imageClassName: "size-full rounded-full object-cover",
    name: "Hassan Iqbal",
    nameClassName:
      "bg-dark-pink mt-[20px] ml-[-111px] rounded-full rounded-br-none ",
  },
  {
    id: "illustrator",
    image: "/images/services/illustrator-icon-ui-ux-hero.png",
    alt: "Adobe Illustrator",
    imageClassName: "h-auto w-[69px]",
  },
  {
    id: "photoshop",
    image: "/images/services/photoshop-icon-ui-ux-hero.png",
    alt: "Adobe Photoshop",
    imageClassName: "h-auto w-[69px]",
  },
  {
    id: "john",
    image: "/images/services/john-avatar-print-events-brand.png",
    alt: "",
    imageClassName: "size-full rounded-full object-cover",
    // Add the team member's name here; the label stays hidden until then.
    name: "",
    nameClassName: "bg-blue mt-[59px] ml-[111px] rounded-full rounded-tl-none ",
  },
];

const PrintEventsBrand = () => {
  return (
    <>
      <Section id="print-events-brand" className="py-[120px] max-sm:py-[80px]">
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="bg-blue/10 flex min-h-[418px] items-center justify-between rounded-[20px] pr-[156px] pl-[60px] max-xl:min-h-0 max-xl:flex-col max-xl:items-stretch max-xl:gap-[50px] max-xl:px-[40px] max-xl:py-[60px] max-sm:gap-[40px] max-sm:px-[16px] max-sm:pt-[45px] max-sm:pb-[45px]">
            <SectionHeading
              className="max-xl:text-center"
              title={
                <>
                  Print is where an <br />
                  <span className="text-blue">
                    inconsistent brand <br />
                    shows first.
                  </span>
                </>
              }
              titleClassName="text-[45px] leading-[50px] font-extrabold tracking-[-0.06em] whitespace-nowrap text-black max-sm:text-[36px] max-sm:leading-[38px]"
              subtitle="A website can be fixed quietly. A box of 5,000 flyers with the wrong blue cannot. We design print from the same guidelines as the site, proof it properly and talk to the printer about stock, finish and colour before anything goes to press."
              subtitleClassName="text-text-body mt-[25px] max-w-[515px] text-[18px] leading-[23px] tracking-[-0.02em] max-xl:mx-auto max-xl:max-w-[640px] max-sm:mt-[14px] max-sm:text-[16px] max-sm:leading-[24px]"
            />

            {/* Each name label shares its circle's grid cell. Tablets centre it under
                the text; phones also zoom it down so the labels stay inside the panel. */}
            <ul className="grid shrink-0 grid-cols-2 gap-x-[8px] gap-y-[20px] max-xl:mx-auto max-sm:[zoom:0.75]">
              {tiles.map(
                ({ id, image, alt, imageClassName, name, nameClassName }) => (
                  <li key={id} className="grid size-[141px]">
                    <span className="col-start-1 row-start-1 flex size-[141px] items-center justify-center rounded-full bg-white">
                      <Image
                        src={image}
                        alt={alt}
                        width={141}
                        height={141}
                        className={imageClassName}
                      />
                    </span>

                    {name && (
                      <span
                        className={`z-10 col-start-1 row-start-1 flex h-[51px] w-max items-center self-start px-[22px] text-[16px] tracking-[-0.02em] whitespace-nowrap text-white ${nameClassName}`}
                      >
                        {name}
                      </span>
                    )}
                  </li>
                ),
              )}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default PrintEventsBrand;

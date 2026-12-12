import Image from "next/image";
import Link from "next/link";

// The Work listing card. `light` is for white backgrounds: black text and a
// chevron after the title.
const WorkProjectCard = ({
  project,
  sizes,
  light = false,
  className = "",
  imageClassName = "",
  titleClassName = "",
}) => {
  const { client, title, image, imageAlt, href } = project;

  return (
    <Link href={href} className={`group block shrink-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-[15px] ${imageClassName}`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>

      <p
        className={`text-[16px] leading-[1.3] font-bold uppercase max-sm:text-[14px] ${
          light
            ? "mt-[40px] text-black/60 max-sm:mt-[20px]"
            : "mt-[30px] text-[#e4e4e480] max-sm:mt-[20px]"
        }`}
      >
        {client}
      </p>

      <h3
        className={`mt-[10px] text-[35px] leading-[37px] font-bold tracking-[-0.05em] max-sm:mt-[8px] max-sm:text-[26px] max-sm:leading-[30px] ${
          light ? "text-black" : "text-white"
        } ${titleClassName}`}
      >
        {title}
        {light && (
          <Image
            src="/icons/chevron-right-work-card.svg"
            alt=""
            width={12.285}
            height={17.5469}
            className="ml-[11px] inline-block align-[-1px]"
          />
        )}
      </h3>
    </Link>
  );
};

export default WorkProjectCard;

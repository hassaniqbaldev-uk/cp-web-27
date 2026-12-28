import Link from "next/link";
import { Container } from "../ui/Container";
import Section from "../ui/Section";

// The body of a legal document from config/legal.js: numbered sections of
// paragraphs and bullet lists, in one readable column.

const linkClassName =
  "text-black underline decoration-black/30 underline-offset-[4px] transition-colors duration-300 hover:text-blue hover:decoration-blue";

// A paragraph or list item: a string, or an array of strings, links and bold runs.
const Inline = ({ value }) => {
  if (typeof value === "string") return value;

  return value.map((part, index) => {
    if (typeof part === "string") return part;

    if (part.bold) {
      return (
        <strong key={index} className="font-bold text-black">
          {part.text}
        </strong>
      );
    }

    return part.href.startsWith("/") ? (
      <Link key={index} href={part.href} className={linkClassName}>
        {part.text}
      </Link>
    ) : (
      <a
        key={index}
        href={part.href}
        className={linkClassName}
        {...(part.href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {part.text}
      </a>
    );
  });
};

const LegalDocumentContent = ({ sections }) => {
  return (
    <>
      <Section
        id="legal-document-content"
        className="pt-[110px] pb-[130px] max-xl:pt-[90px] max-xl:pb-[100px] max-sm:pt-[60px] max-sm:pb-[80px]"
      >
        <Container className="max-xl:px-[40px] max-sm:px-[20px]">
          <div className="text-text-body mx-auto max-w-[850px] text-[18px] leading-[1.6] tracking-[-0.02em] max-sm:text-[16px]">
            {sections.map(({ title, content }, index) => (
              <div
                key={index}
                className={index > 0 ? "mt-[60px] max-sm:mt-[44px]" : ""}
              >
                {title && (
                  <h2 className="mb-[20px] text-[32px] leading-[36px] font-bold tracking-[-0.05em] text-black max-sm:mb-[16px] max-sm:text-[24px] max-sm:leading-[28px]">
                    {title}
                  </h2>
                )}

                {content.map((block, blockIndex) =>
                  block.list ? (
                    <ul
                      key={blockIndex}
                      className="marker:text-orange mt-[14px] flex list-disc flex-col gap-[8px] pl-[26px] first:mt-0"
                    >
                      {block.list.map((item, itemIndex) => (
                        <li key={itemIndex} className="pl-[4px]">
                          <Inline value={item} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={blockIndex} className="mt-[16px] first:mt-0">
                      <Inline value={block} />
                    </p>
                  ),
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
};

export default LegalDocumentContent;

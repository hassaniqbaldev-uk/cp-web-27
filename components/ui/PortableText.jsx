import Image from "next/image";
import Link from "next/link";

// Renders a Sanity Portable Text body (the post "body" field) without the
// Sanity packages. Covers what the Studio's default editor can produce:
// paragraphs, H1–H4, quotes, bullet/numbered lists, bold, italic, underline,
// strike, code, links and images.

const blockStyles = {
  normal: { tag: "p", className: "mt-[24px] first:mt-0" },
  h1: {
    tag: "h2",
    className:
      "mt-[70px] text-[45px] leading-[48px] font-bold tracking-[-0.05em] text-white max-sm:mt-[50px] max-sm:text-[32px] max-sm:leading-[36px]",
  },
  h2: {
    tag: "h2",
    className:
      "mt-[70px] text-[45px] leading-[48px] font-bold tracking-[-0.05em] text-white max-sm:mt-[50px] max-sm:text-[32px] max-sm:leading-[36px]",
  },
  h3: {
    tag: "h3",
    className:
      "mt-[50px] text-[32px] leading-[36px] font-bold tracking-[-0.05em] text-white max-sm:mt-[40px] max-sm:text-[26px] max-sm:leading-[30px]",
  },
  h4: {
    tag: "h4",
    className:
      "mt-[40px] text-[26px] leading-[30px] font-bold tracking-[-0.05em] text-white max-sm:text-[22px] max-sm:leading-[26px]",
  },
  blockquote: {
    tag: "blockquote",
    className:
      "my-[50px] border-l-2 border-orange pl-[30px] text-[30px] leading-[1.3] font-bold tracking-[-0.04em] text-white max-sm:my-[40px] max-sm:pl-[20px] max-sm:text-[22px]",
  },
};

const decorators = {
  strong: (children) => (
    <strong className="font-bold text-white">{children}</strong>
  ),
  em: (children) => <em>{children}</em>,
  underline: (children) => <u>{children}</u>,
  "strike-through": (children) => <s>{children}</s>,
  code: (children) => (
    <code className="rounded-[6px] bg-white/10 px-[6px] py-[2px] text-[0.9em]">
      {children}
    </code>
  ),
};

const linkClassName =
  "text-white underline decoration-white/40 underline-offset-[4px] transition-colors duration-300 hover:decoration-white";

const renderLink = (href = "", children) =>
  href.startsWith("/") || href.startsWith("#") ? (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClassName}
    >
      {children}
    </a>
  );

// A span's text, wrapped in each of its marks (decorators or annotation keys).
const renderSpan = (span, markDefs = []) =>
  (span.marks ?? []).reduce((children, mark) => {
    if (decorators[mark]) return decorators[mark](children);

    const def = markDefs.find(({ _key }) => _key === mark);

    return def?._type === "link" ? renderLink(def.href, children) : children;
  }, span.text);

const renderChildren = ({ children = [], markDefs }) =>
  children.map((child, index) => (
    <span key={child._key ?? index}>{renderSpan(child, markDefs)}</span>
  ));

// Consecutive list items become one <ul>/<ol>.
const groupLists = (blocks) =>
  blocks.reduce((groups, block) => {
    const last = groups.at(-1);

    if (block.listItem && last?.list === block.listItem) {
      last.items.push(block);
    } else if (block.listItem) {
      groups.push({ list: block.listItem, key: block._key, items: [block] });
    } else {
      groups.push(block);
    }

    return groups;
  }, []);

const PortableText = ({ value = [], className = "" }) => (
  <div
    className={`text-[20px] leading-[1.6] tracking-[-0.02em] text-white/70 max-sm:text-[17px] ${className}`}
  >
    {groupLists(value).map((block) => {
      if (block.list) {
        const List = block.list === "number" ? "ol" : "ul";

        return (
          <List
            key={block.key}
            className={`marker:text-orange mt-[24px] flex flex-col gap-[12px] pl-[26px] ${
              block.list === "number" ? "list-decimal" : "list-disc"
            }`}
          >
            {block.items.map((item) => (
              <li
                key={item._key}
                className="pl-[6px]"
                style={
                  item.level > 1
                    ? { marginLeft: (item.level - 1) * 24 }
                    : undefined
                }
              >
                {renderChildren(item)}
              </li>
            ))}
          </List>
        );
      }

      if (block._type === "image") {
        if (!block.url) return null;

        return (
          <Image
            key={block._key}
            src={block.url}
            alt={block.alt ?? ""}
            width={block.width ?? 1600}
            height={block.height ?? 900}
            sizes="(max-width: 839px) 100vw, 790px"
            className="my-[50px] h-auto w-full rounded-[15px] max-sm:my-[40px]"
          />
        );
      }

      if (block._type !== "block") return null;

      const { tag: Tag, className: blockClassName } =
        blockStyles[block.style] ?? blockStyles.normal;

      return (
        <Tag key={block._key} className={blockClassName}>
          {renderChildren(block)}
        </Tag>
      );
    })}
  </div>
);

export default PortableText;

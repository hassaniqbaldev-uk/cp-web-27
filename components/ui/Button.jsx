import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BOOK_CALL_HREF } from "@/lib/cal";
import BookCallButton from "./BookCallButton";

export default function Button({
  href,
  children,
  className = "",
  iconClassName = "",
  iconSize = 18,
  showArrow = true,
  // Swap the link component, e.g. as={ScrollLink} for smooth in-page scrolling.
  as: LinkComponent = Link,
  ...props
}) {
  const arrow = showArrow && (
    <ArrowUpRight
      size={iconSize}
      strokeWidth={2.5}
      className={`shrink-0 transition-[rotate] duration-300 ease-out group-hover:rotate-45 group-active:rotate-45 ${iconClassName}`}
    />
  );

  const classes = `group hover:bg-dark-pink! active:bg-dark-pink! inline-flex items-center justify-center gap-[10px] transition-colors duration-300 ease-out hover:text-white! active:text-white! ${className}`;

  // The booking call opens the Cal.com pop-up rather than a page.
  if (href === BOOK_CALL_HREF) {
    return (
      <BookCallButton className={classes} {...props}>
        {children}
        {arrow}
      </BookCallButton>
    );
  }

  const isExternal = /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");

  return (
    <LinkComponent
      target="_blank"
      href={href}
      className={classes}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}

      {arrow}
    </LinkComponent>
  );
}

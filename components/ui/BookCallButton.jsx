import { BOOK_CALL_HREF } from "@/lib/cal";
import Link from "next/link";

// "Book a 15-min call" link for places that don't use Button (mega menu,
// WhatsApp widget, Black Friday page): goes to the /call page.
export default function BookCallButton({ className = "", children, ...props }) {
  return (
    <Link
      href={BOOK_CALL_HREF}
      className={`inline-flex cursor-pointer items-center justify-center ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

"use client";

import { track } from "@/lib/analytics/track";
import { useEffect } from "react";

const methodFor = (href) => {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp";
  return null;
};

// One listener for the whole site: any phone, email or WhatsApp link click
// goes to GTM as "contact_click", so new links are tracked without extra code.
const ContactClickTracker = () => {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;

      const method = methodFor(link.getAttribute("href"));
      if (!method) return;

      track("contact_click", {
        method,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
};

export default ContactClickTracker;

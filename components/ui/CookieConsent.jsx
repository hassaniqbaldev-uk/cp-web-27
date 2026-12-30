"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";

// Same key the consent defaults script in app/layout.jsx reads on page load.
export const CONSENT_KEY = "cp-cookie-consent";

// Fired on window once the visitor chooses, for things that wait on the
// banner (the WhatsApp launcher).
export const CONSENT_EVENT = "cp-cookie-consent-change";

const consentState = (value) => ({
  ad_storage: value,
  ad_user_data: value,
  ad_personalization: value,
  analytics_storage: value,
});

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  // Only shown until the visitor makes a choice; the choice is kept in
  // localStorage, so the banner is read after mount to avoid a hydration flash.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!localStorage.getItem(CONSENT_KEY)) setOpen(true);
  }, []);

  const choose = (value) => {
    localStorage.setItem(CONSENT_KEY, value);
    window.gtag?.("consent", "update", consentState(value));
    // GTM trigger for tags that should fire once consent is given.
    window.dataLayer?.push({ event: "cookie_consent_update", consent: value });
    window.dispatchEvent(new Event(CONSENT_EVENT));
    setOpen(false);
  };

  if (!open) return null;

  // A long bar at the bottom, the same width and shape as the header: text on
  // the left, buttons on the right. Stacks on phones.
  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 z-[100] w-full pb-[20px] max-xl:px-[40px] max-sm:px-[12px] max-sm:pb-[12px]"
    >
      <Container className="flex items-center justify-between gap-[30px] rounded-[60px] border border-white/15 bg-black py-[12px] pr-[12px] pl-[30px] text-white shadow-[0_4px_24px_rgba(0,0,0,0.25)] max-sm:flex-col max-sm:items-stretch max-sm:gap-[16px] max-sm:rounded-[20px] max-sm:p-[20px]">
        <p className="text-[15px] leading-[1.5] text-white/75">
          <span className="font-extrabold text-white">We use cookies</span> to
          understand how our site is used and to improve our marketing. Read our{" "}
          <Link
            href="/legal/cookies-policy"
            className="text-white underline underline-offset-2"
          >
            Cookies Policy
          </Link>
          .
        </p>

        <div className="flex shrink-0 gap-[10px]">
          <button
            type="button"
            onClick={() => choose("granted")}
            className="hover:bg-dark-pink cursor-pointer rounded-full bg-white px-[24px] py-[12px] text-[15px] font-extrabold tracking-[-0.02em] text-black uppercase transition-colors duration-300 ease-out hover:text-white max-sm:flex-1"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => choose("denied")}
            className="cursor-pointer rounded-full border border-white/30 px-[24px] py-[12px] text-[15px] font-extrabold tracking-[-0.02em] text-white uppercase transition-colors duration-300 ease-out hover:border-white max-sm:flex-1"
          >
            Reject all
          </button>
        </div>
      </Container>
    </div>
  );
}

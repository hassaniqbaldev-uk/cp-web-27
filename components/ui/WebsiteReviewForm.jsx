"use client";

import { useSpamProtection } from "@/hooks/useSpamProtection";
import { trackLead } from "@/lib/analytics/track";
import { spamConfig } from "@/lib/spam/spamConfig";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import FormThankYou from "./FormThankYou";
import HoneypotField from "./HoneypotField";

// How long the thank-you message shows before the blank form comes back.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

const assurances = [
  {
    id: "senior",
    icon: Clock,
    text: "Reviewed by a senior person, not a tool.",
  },
  {
    id: "turnaround",
    icon: CalendarDays,
    text: "Short video within three working days.",
  },
];

// Sends to /api/website-review, which emails the request (recipients in
// lib/mail/recipients.js) and a thank-you email to the visitor.
const WebsiteReviewForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.websiteReview);

  // After the thank-you message has shown for a while, bring the form back.
  useEffect(() => {
    if (!sent) return;

    const timer = setTimeout(() => setSent(false), RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [sent]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    try {
      const token = await getToken();

      const response = await fetch("/api/website-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: fields.website,
          name: fields.name,
          email: fields.email,
          concern: fields.concern,
          page: window.location.pathname,
          token,
          [honeypotName]: getHoneypot(),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        setError(ERROR_MESSAGE);
        return;
      }

      trackLead("website_review");
      form.reset();
      setSent(true);
    } catch {
      setError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return <FormThankYou onBack={() => setSent(false)} />;
  }

  return (
    <form onSubmit={submit} className="relative flex flex-col gap-[30px]">
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      <div className="relative">
        <label
          htmlFor="review-website"
          className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:text-[12px]"
        >
          Your website{" "}
          <span className="text-text-body font-medium">(required)</span>
        </label>

        <input
          id="review-website"
          name="website"
          type="text"
          inputMode="url"
          required
          autoComplete="url"
          placeholder="https://"
          className="placeholder:text-text-body/60 w-full rounded-[10px] border border-black/15 px-[20px] py-[18px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-[20px] max-sm:grid-cols-1 max-sm:gap-[30px]">
        <div className="relative">
          <label
            htmlFor="review-name"
            className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:text-[12px]"
          >
            Your name{" "}
            <span className="text-text-body font-medium">(required)</span>
          </label>

          <input
            id="review-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="John Doe"
            className="placeholder:text-text-body/60 w-full rounded-[10px] border border-black/15 px-[20px] py-[18px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none"
          />
        </div>

        <div className="relative">
          <label
            htmlFor="review-email"
            className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:text-[12px]"
          >
            Your email{" "}
            <span className="text-text-body font-medium">(required)</span>
          </label>

          <input
            id="review-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="placeholder:text-text-body/60 w-full rounded-[10px] border border-black/15 px-[20px] py-[18px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none"
          />
        </div>
      </div>

      <div className="relative">
        <label
          htmlFor="review-concern"
          className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:text-[12px]"
        >
          What are you most concerned about?
        </label>

        <textarea
          id="review-concern"
          name="concern"
          rows={5}
          placeholder="Optional. e.g. traffic but no enquiries, slow on mobile, checkout drop-off"
          className="placeholder:text-text-body/60 w-full resize-none rounded-[10px] border border-black/15 p-[20px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none max-sm:pt-[30px] max-sm:text-[16px]"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="-my-[10px] text-[16px] font-bold tracking-[-0.02em] text-black"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-white uppercase disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Request the review"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>

      <ul className="grid grid-cols-2 gap-[30px] divide-x divide-black/15 max-sm:grid-cols-1 max-sm:gap-[16px] max-sm:divide-x-0">
        {assurances.map(({ id, icon: Icon, text }) => (
          <li
            key={id}
            className="flex items-start gap-[10px] first:pr-[30px] last:pl-[30px] max-sm:first:pr-0 max-sm:last:pl-0"
          >
            <Icon
              size={30}
              strokeWidth={2}
              className="text-orange mt-[2px] shrink-0"
            />

            <p className="text-text-body text-[16px] leading-[22px] tracking-[-0.02em]">
              {text}
            </p>
          </li>
        ))}
      </ul>
    </form>
  );
};

export default WebsiteReviewForm;

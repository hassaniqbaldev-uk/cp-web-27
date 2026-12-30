"use client";

import { useSpamProtection } from "@/hooks/useSpamProtection";
import { trackLead } from "@/lib/analytics/track";
import { spamConfig } from "@/lib/spam/spamConfig";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useState } from "react";
import HoneypotField from "./HoneypotField";

// How long the sent message stays under the button.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

// "Download a sample monthly report" form on the growth support page. Sends to
// /api/growth-report, which emails the request (recipients in
// lib/mail/recipients.js) and a thank-you email to the visitor. Single-field
// form, so no full thank-you screen: just a short line under the button.
const GrowthReportForm = () => {
  // Unique field id per copy of the form.
  const uid = useId();
  const emailId = `growth-report-${uid}-email`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.growthReport);

  // Hide the sent message after a while.
  useEffect(() => {
    if (!sent) return;

    const timer = setTimeout(() => setSent(false), RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [sent]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSent(false);
    setSubmitting(true);

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    try {
      const token = await getToken();

      const response = await fetch("/api/growth-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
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

      trackLead("growth_report");
      form.reset();
      setSent(true);
    } catch {
      setError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="relative z-10 flex w-[519px] flex-col gap-[16px] max-xl:max-w-full max-sm:w-full max-sm:gap-[12px]"
    >
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      <label htmlFor={emailId} className="sr-only">
        Your email address
      </label>

      <input
        id={emailId}
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="Enter your email address"
        className="placeholder:text-text-body h-[61px] w-full rounded-full bg-white px-[28px] text-[18px] tracking-[-0.02em] text-black focus:ring-2 focus:ring-black focus:outline-none max-sm:h-[54px] max-sm:px-[22px] max-sm:text-[16px]"
      />

      <button
        type="submit"
        disabled={submitting}
        className="flex h-[53px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black text-[18px] font-extrabold tracking-[-0.02em] text-white uppercase disabled:cursor-wait disabled:opacity-60 max-sm:h-[50px] max-sm:text-[15px]"
      >
        {submitting ? "Sending…" : "Get the sample report"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>

      {sent && (
        <p
          role="status"
          className="text-[16px] font-bold tracking-[-0.02em] text-white"
        >
          Thanks, we’ve received your request.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="text-[16px] font-bold tracking-[-0.02em] text-white"
        >
          {error}
        </p>
      )}
    </form>
  );
};

export default GrowthReportForm;

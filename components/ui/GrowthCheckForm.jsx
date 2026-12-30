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

// Health check form on the growth support page. Sends to /api/growth-check,
// which emails the website to the team (recipients in lib/mail/recipients.js).
// Single-field form, so no full thank-you screen: just a short line under the
// button.
const GrowthCheckForm = () => {
  // Unique field id per copy of the form.
  const uid = useId();
  const urlId = `growth-check-${uid}-url`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.growthCheck);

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

      const response = await fetch("/api/growth-check", {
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

      trackLead("growth_check");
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
      className="relative mt-[30px] flex flex-col gap-[13px] max-sm:mt-[24px] max-sm:gap-[12px]"
    >
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      <label htmlFor={urlId} className="sr-only">
        Website URL
      </label>

      <input
        id={urlId}
        name="url"
        type="text"
        inputMode="url"
        autoComplete="url"
        required
        placeholder="Website URL"
        className="h-[55px] w-full rounded-full border border-white bg-transparent px-[25px] text-[18px] tracking-[-0.02em] text-white placeholder:text-white focus:ring-1 focus:ring-white focus:outline-none max-sm:h-[52px] max-sm:px-[22px] max-sm:text-[16px]"
      />

      <button
        type="submit"
        disabled={submitting}
        className="flex h-[53px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-white text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-black uppercase disabled:cursor-wait disabled:opacity-60 max-sm:h-[50px] max-sm:text-[14px]"
      >
        {submitting ? "Sending…" : "Show us the campaign and page"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>

      {sent && (
        <p
          role="status"
          className="text-[16px] font-bold tracking-[-0.02em] text-white max-xl:text-center"
        >
          Thanks, we’ve received your request.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="text-[16px] font-bold tracking-[-0.02em] text-white max-xl:text-center"
        >
          {error}
        </p>
      )}
    </form>
  );
};

export default GrowthCheckForm;

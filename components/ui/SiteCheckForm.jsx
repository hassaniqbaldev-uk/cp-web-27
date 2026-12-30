"use client";

import { useSpamProtection } from "@/hooks/useSpamProtection";
import { trackLead } from "@/lib/analytics/track";
import { spamConfig } from "@/lib/spam/spamConfig";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useState } from "react";
import ColorIcon from "./ColorIcon";
import { fieldClassName, labelClassName } from "./formFieldClasses";
import HoneypotField from "./HoneypotField";

// How long the sent message stays under the button.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

// Same field styling as ServiceContactForm. Sends to /api/site-check, which
// emails the website to the team (recipients in lib/mail/recipients.js).
// Single-field form, so no full thank-you screen: just a short line under the
// button.
const SiteCheckForm = () => {
  // Unique field id per copy of the form.
  const uid = useId();
  const urlId = `site-check-${uid}-url`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.siteCheck);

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

      const response = await fetch("/api/site-check", {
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

      trackLead("site_check");
      form.reset();
      setSent(true);
    } catch {
      setError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="relative flex flex-col items-center">
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      <span className="bg-blue/15 text-blue flex size-[80px] items-center justify-center rounded-full max-sm:size-[60px]">
        <ColorIcon
          src="/images/common/stat-icons/globe.svg"
          className="size-[44px] max-sm:size-[34px]"
        />
      </span>

      <h3 className="mt-[20px] text-[35px] leading-[40px] font-bold tracking-[-0.06em] text-black max-sm:mt-[16px] max-sm:text-center max-sm:text-[24px] max-sm:leading-[28px]">
        Enter your website address
      </h3>

      <div className="relative mt-[40px] w-full max-sm:mt-[30px]">
        <label htmlFor={urlId} className={labelClassName}>
          Your website URL
        </label>

        <input
          id={urlId}
          name="url"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          placeholder="https://yourwebsite.com"
          className={fieldClassName}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-[25px] flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-white uppercase disabled:cursor-wait disabled:opacity-60 max-sm:mt-[20px]"
      >
        {submitting ? "Sending…" : "Check my site"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>

      {sent && (
        <p
          role="status"
          className="mt-[15px] self-start text-[14px] font-bold tracking-[-0.02em] text-black"
        >
          Thanks, we’ve received your request.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-[15px] self-start text-[14px] tracking-[-0.02em] text-[#D92D20]"
        >
          {error}
        </p>
      )}
    </form>
  );
};

export default SiteCheckForm;

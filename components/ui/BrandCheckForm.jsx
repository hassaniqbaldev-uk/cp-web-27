"use client";

import { useSpamProtection } from "@/hooks/useSpamProtection";
import { trackLead } from "@/lib/analytics/track";
import { spamConfig } from "@/lib/spam/spamConfig";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { fieldClassName, labelClassName } from "./formFieldClasses";
import FormThankYou from "./FormThankYou";
import HoneypotField from "./HoneypotField";

// How long the thank-you message shows before the blank form comes back.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

const urlFields = [
  { id: "website", label: "Website link", placeholder: "www.yourdomain.com" },
  {
    id: "social",
    label: "Instagram / LinkedIn URL",
    placeholder: "instagram.com/yourbrand",
  },
];

// Branding footer form. Same field styling as ServiceContactForm. Sends to
// /api/brand-check, which emails the request (recipients in
// lib/mail/recipients.js) and a thank-you email to the visitor.
const BrandCheckForm = () => {
  // Unique field ids per copy of the form.
  const uid = useId();
  const fieldId = (name) => `brand-check-${uid}-${name}`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.brandCheck);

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

      const response = await fetch("/api/brand-check", {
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

      trackLead("brand_check");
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

      <div className="grid grid-cols-2 gap-[20px] max-sm:grid-cols-1 max-sm:gap-[30px]">
        <div className="relative">
          <label htmlFor={fieldId("name")} className={labelClassName}>
            Your name (required)
          </label>

          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="John Doe"
            className={fieldClassName}
          />
        </div>

        <div className="relative">
          <label htmlFor={fieldId("email")} className={labelClassName}>
            Your email (required)
          </label>

          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className={fieldClassName}
          />
        </div>
      </div>

      {urlFields.map(({ id, label, placeholder }) => (
        <div key={id} className="relative">
          <label htmlFor={fieldId(id)} className={labelClassName}>
            {label}
          </label>

          <input
            id={fieldId(id)}
            name={id}
            type="text"
            inputMode="url"
            placeholder={placeholder}
            className={fieldClassName}
          />
        </div>
      ))}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-white uppercase disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Get my free brand check"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>

      {error && (
        <p
          role="alert"
          className="-mt-[15px] text-[14px] tracking-[-0.02em] text-[#D92D20]"
        >
          {error}
        </p>
      )}
    </form>
  );
};

export default BrandCheckForm;

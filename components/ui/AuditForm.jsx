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

const labelClassName =
  "absolute -top-[8px] left-[20px] bg-[#0A0616] px-[10px] text-[14px] leading-[16px] font-semibold tracking-[-0.02em] text-white uppercase";

const fieldClassName =
  "h-[75px] w-full rounded-[10px] border border-white bg-transparent px-[30px] text-[18px] max-sm:h-[60px] max-sm:px-[20px] max-sm:text-[16px] tracking-[-0.02em] text-white placeholder:text-white/50 focus:ring-1 focus:ring-white focus:outline-none";

const fields = [
  {
    id: "company",
    label: "Company name",
    placeholder: "Your company",
    autoComplete: "organization",
  },
  {
    id: "url",
    label: "Your website URL",
    placeholder: "https://yourwebsite.co.uk",
    inputMode: "url",
    autoComplete: "url",
  },
];

// Dark version of the service form fields. Sends to /api/shopify-audit, which
// emails the request to the team (recipients in lib/mail/recipients.js). Small
// form with no email, so no full thank-you screen: just a short line under the
// button.
const AuditForm = () => {
  // Unique field ids per copy of the form.
  const uid = useId();
  const fieldId = (name) => `audit-${uid}-${name}`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.shopifyAudit);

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

      const response = await fetch("/api/shopify-audit", {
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

      trackLead("shopify_audit");
      form.reset();
      setSent(true);
    } catch {
      setError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="relative flex flex-col">
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      {fields.map(({ id, label, ...inputProps }) => (
        <div
          key={id}
          className="relative not-first:mt-[28px] max-sm:not-first:mt-[24px]"
        >
          <label htmlFor={fieldId(id)} className={labelClassName}>
            {label}
          </label>

          <input
            id={fieldId(id)}
            name={id}
            type="text"
            required
            className={fieldClassName}
            {...inputProps}
          />
        </div>
      ))}

      <button
        type="submit"
        disabled={submitting}
        className="mt-[20px] flex h-[53px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-white text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase disabled:cursor-wait disabled:opacity-60 max-sm:h-[50px] max-sm:text-[15px]"
      >
        {submitting ? "Sending…" : "Get the audit"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>

      {sent && (
        <p
          role="status"
          className="mt-[15px] text-[16px] font-bold tracking-[-0.02em] text-white"
        >
          Thanks, we’ve received your request.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-[15px] text-[16px] font-bold tracking-[-0.02em] text-white"
        >
          {error}
        </p>
      )}
    </form>
  );
};

export default AuditForm;

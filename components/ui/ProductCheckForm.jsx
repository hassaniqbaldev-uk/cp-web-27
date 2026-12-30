"use client";

import { useSpamProtection } from "@/hooks/useSpamProtection";
import { trackLead } from "@/lib/analytics/track";
import { spamConfig } from "@/lib/spam/spamConfig";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useState } from "react";
import FormThankYou from "./FormThankYou";
import HoneypotField from "./HoneypotField";

// How long the thank-you message shows before the blank form comes back.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

const labelClassName =
  "bg-orange absolute -top-[8px] left-[20px] px-[10px] text-[14px] leading-[16px] font-semibold tracking-[-0.02em] text-white uppercase";

const fieldClassName =
  "h-[75px] w-full rounded-[10px] border border-white bg-transparent px-[34px] text-[18px] max-sm:h-[60px] max-sm:px-[20px] max-sm:text-[16px] tracking-[-0.02em] text-white placeholder:text-white focus:ring-1 focus:ring-white focus:outline-none";

const fields = [
  {
    id: "store",
    label: "Store URL",
    placeholder: "https://yourstore.com",
    inputMode: "url",
    autoComplete: "url",
  },
  {
    id: "email",
    label: "Your email",
    type: "email",
    placeholder: "You@company.com",
    autoComplete: "email",
  },
  {
    id: "product",
    label: "Link to product",
    placeholder: "Paste product URL",
    inputMode: "url",
  },
];

// White-on-orange version of the service form fields. Sends to
// /api/product-check, which emails the request (recipients in
// lib/mail/recipients.js) and a thank-you email to the visitor.
const ProductCheckForm = () => {
  // Unique field ids per copy of the form.
  const uid = useId();
  const fieldId = (name) => `product-check-${uid}-${name}`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.productCheck);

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

      const response = await fetch("/api/product-check", {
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

      trackLead("product_check");
      form.reset();
      setSent(true);
    } catch {
      setError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return <FormThankYou tone="orange" onBack={() => setSent(false)} />;
  }

  return (
    <form
      onSubmit={submit}
      className="relative grid grid-cols-3 gap-[18px] max-xl:grid-cols-1 max-xl:gap-y-[24px]"
    >
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      {fields.map(({ id, label, type = "text", ...inputProps }) => (
        <div key={id} className="relative">
          <label htmlFor={fieldId(id)} className={labelClassName}>
            {label}
          </label>

          <input
            id={fieldId(id)}
            name={id}
            type={type}
            required
            className={fieldClassName}
            {...inputProps}
          />
        </div>
      ))}

      {error && (
        <p
          role="alert"
          className="col-span-3 text-[16px] font-bold tracking-[-0.02em] text-white max-xl:col-span-1"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="col-span-3 flex h-[53px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-white text-[18px] font-extrabold tracking-[-0.02em] text-black uppercase disabled:cursor-wait disabled:opacity-60 max-xl:col-span-1 max-sm:h-[50px] max-sm:text-[14px]"
      >
        {submitting ? "Sending…" : "Show us your hardest product"}
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </button>
    </form>
  );
};

export default ProductCheckForm;

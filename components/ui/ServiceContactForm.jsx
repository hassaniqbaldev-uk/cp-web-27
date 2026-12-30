"use client";

import { contactPhone } from "@/config/navigation";
import { useSpamProtection } from "@/hooks/useSpamProtection";
import { trackLead } from "@/lib/analytics/track";
import { spamConfig } from "@/lib/spam/spamConfig";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { fieldClassName, labelClassName } from "./formFieldClasses";
import FormThankYou from "./FormThankYou";
import HoneypotField from "./HoneypotField";

// How long the thank-you message shows before the blank form comes back.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

const optionalFields = [
  { id: "website", label: "Website", placeholder: "yoursite.com" },
  { id: "budget", label: "Budget", placeholder: "£10k – £25k" },
  { id: "timeline", label: "Timeline", placeholder: "Next 3 months" },
];

const ServiceContactForm = ({
  needLabel = "What do you need (a sentence is fine)",
  needPlaceholder = "Optional, e.g. traffic but no enquiries, slow on mobile, checkout drop-off",
  submitLabel = "Send my details",
  services,
}) => {
  // Unique field ids per copy of the form.
  const uid = useId();
  const fieldId = (name) => `service-${uid}-${name}`;
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.serviceContact);

  // After the thank-you message has shown for a while, bring the form back.
  useEffect(() => {
    if (!sent) return;

    const timer = setTimeout(() => setSent(false), RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [sent]);

  // Sends to /api/service-contact, which emails the enquiry (recipients in
  // lib/mail/recipients.js) and a thank-you email to the visitor.
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    try {
      const token = await getToken();

      const response = await fetch("/api/service-contact", {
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

      trackLead("service_contact");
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

      <div className="relative">
        <label htmlFor={fieldId("need")} className={labelClassName}>
          {needLabel}
        </label>

        <textarea
          id={fieldId("need")}
          name="need"
          rows={3}
          placeholder={needPlaceholder}
          className={`block resize-none ${fieldClassName} max-sm:min-h-[130px] max-sm:pt-[30px]`}
        />
      </div>

      {services ? (
        <div className="relative">
          <label htmlFor={fieldId("service")} className={labelClassName}>
            Select services
          </label>

          <select
            id={fieldId("service")}
            name="service"
            defaultValue=""
            className={`has-[option[value='']:checked]:text-text-body/60 cursor-pointer appearance-none pr-[50px] ${fieldClassName}`}
          >
            <option value="">What do you need?</option>

            {services.map((service) => (
              <option key={service} value={service} className="text-black">
                {service}
              </option>
            ))}
          </select>

          <ChevronDown
            size={20}
            strokeWidth={2}
            className="pointer-events-none absolute top-1/2 right-[20px] -translate-y-1/2 text-black"
          />
        </div>
      ) : (
        <details className="group rounded-[10px] border border-black/15">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-[20px] p-[20px] max-sm:gap-[12px] max-sm:p-[16px]">
            <span className="flex items-center gap-[20px] max-sm:gap-[12px]">
              <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full border border-black/20">
                <Plus size={18} strokeWidth={2} className="text-black" />
              </span>

              <span>
                <span className="block text-[18px] font-bold tracking-[-0.02em] text-black max-sm:text-[16px]">
                  Add optional details
                </span>

                <span className="text-text-body block text-[14px] tracking-[-0.02em]">
                  Website, budget, timeline (optional)
                </span>
              </span>
            </span>

            <ChevronDown
              size={20}
              strokeWidth={2}
              className="shrink-0 text-black transition-transform duration-300 group-open:rotate-180"
            />
          </summary>

          <div className="grid grid-cols-3 gap-[20px] px-[20px] pt-[30px] pb-[20px] max-sm:grid-cols-1 max-sm:gap-[30px] max-sm:px-[16px]">
            {optionalFields.map(({ id, label, placeholder }) => (
              <div key={id} className="relative">
                <label htmlFor={fieldId(id)} className={labelClassName}>
                  {label}
                </label>

                <input
                  id={fieldId(id)}
                  name={id}
                  type="text"
                  placeholder={placeholder}
                  className="placeholder:text-text-body/60 w-full rounded-[10px] border border-black/15 px-[20px] py-[14px] text-[16px] tracking-[-0.02em] text-black focus:border-black focus:outline-none"
                />
              </div>
            ))}
          </div>
        </details>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-white uppercase disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending…" : submitLabel}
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

      <p className="text-text-body -mt-[15px] text-[14px] leading-[22px] tracking-[-0.02em]">
        No obligation. A person replies within one working day.
        <br />
        Prefer to talk?{" "}
        <Link href={contactPhone.href} className="text-blue">
          {contactPhone.label}
        </Link>
      </p>
    </form>
  );
};

export default ServiceContactForm;

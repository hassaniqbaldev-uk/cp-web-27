"use client";

import { contactTopics } from "@/config/common";
import { useSpamProtection } from "@/hooks/useSpamProtection";
import { spamConfig } from "@/lib/spam/spamConfig";
import {
  ArrowUpRight,
  Calendar,
  CircleCheck,
  ChevronDown,
  Clock,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import HoneypotField from "./HoneypotField";

// How long the thank-you message shows before the blank form comes back.
const RESET_DELAY_MS = 8000;

const ERROR_MESSAGE = "Something went wrong. Please try again, or book a call.";

const assurances = [
  {
    id: "reviewed",
    icon: Clock,
    text: "Reviewed by a senior member of our team.",
  },
  {
    id: "reply",
    icon: Calendar,
    text: "We usually reply within one working day.",
  },
];

// Sends to /api/contact, which emails the enquiry (recipients in
// lib/mail/recipients.js). Same pipeline as the Black Friday quote form.
const ContactForm = ({ showAssurances = false }) => {
  // Unique field ids per copy, since some pages show the form twice.
  const uid = useId();
  const fieldId = (name) => `contact-${uid}-${name}`;
  const [submitting, setSubmitting] = useState(false);
  const [sentName, setSentName] = useState(null);
  const [error, setError] = useState("");
  const { honeypotRef, honeypotName, getToken, getHoneypot } =
    useSpamProtection(spamConfig.actions.contact);

  // After the thank-you message has shown for a while, bring the form back.
  useEffect(() => {
    if (sentName === null) return;

    const timer = setTimeout(() => setSentName(null), RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [sentName]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const topic =
      contactTopics.find(({ value }) => value === fields.topic)?.label ??
      fields.topic;

    try {
      const token = await getToken();

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          topic,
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

      form.reset();
      setSentName(fields.name?.trim() || "");
    } catch {
      setError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  if (sentName !== null) {
    return (
      <div role="status" className="flex flex-col items-start gap-[16px]">
        <CircleCheck size={40} strokeWidth={2} className="text-orange" />

        <p className="text-[28px] leading-[32px] font-bold tracking-[-0.04em] text-black max-sm:text-[24px] max-sm:leading-[28px]">
          Thanks{sentName ? `, ${sentName}` : ""}. We’ve got your enquiry.
        </p>

        <p className="text-text-body text-[16px] leading-[24px] tracking-[-0.02em]">
          A senior member of our team will read it and reply within one working
          day.
        </p>

        <button
          type="button"
          onClick={() => setSentName(null)}
          className="text-text-body cursor-pointer text-[14px] tracking-[-0.02em] underline underline-offset-[3px]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative flex flex-col gap-[30px]">
      <HoneypotField inputRef={honeypotRef} name={honeypotName} />

      <div className="relative">
        <label
          htmlFor={fieldId("topic")}
          className="absolute -top-[8px] left-[14px] z-10 bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] text-black uppercase"
        >
          What do you need help with?
        </label>

        <select
          id={fieldId("topic")}
          name="topic"
          required
          defaultValue=""
          className="invalid:text-text-body/60 w-full cursor-pointer appearance-none rounded-[10px] border border-black/15 bg-white py-[18px] pr-[60px] pl-[20px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none"
        >
          <option value="" disabled>
            Web &amp; Ecommerce / Brand &amp; Experience ...
          </option>

          {contactTopics.map(({ id, label, value }) => (
            <option key={id} value={value} className="text-black">
              {label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={20}
          strokeWidth={2}
          className="pointer-events-none absolute top-1/2 right-[20px] -translate-y-1/2 text-black"
        />
      </div>

      <div className="grid grid-cols-2 gap-[20px] max-sm:grid-cols-1 max-sm:gap-[30px]">
        <div className="relative">
          <label
            htmlFor={fieldId("name")}
            className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] text-black uppercase"
          >
            Your name
          </label>

          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="John Smith"
            className="placeholder:text-text-body/60 w-full rounded-[10px] border border-black/15 px-[20px] py-[18px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none"
          />
        </div>

        <div className="relative">
          <label
            htmlFor={fieldId("email")}
            className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] text-black uppercase"
          >
            Your email
          </label>

          <input
            id={fieldId("email")}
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
          htmlFor={fieldId("project")}
          className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] whitespace-nowrap text-black uppercase max-sm:text-[12px]"
        >
          Tell us about your project{" "}
          <span className="text-text-body font-medium">(required)</span>
        </label>

        <textarea
          id={fieldId("project")}
          name="project"
          rows={1}
          required
          placeholder="A few details about what you're looking to do..."
          className="placeholder:text-text-body/60 block w-full resize-none rounded-[10px] border border-black/15 px-[20px] py-[18px] text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none max-sm:min-h-[130px] max-sm:pt-[30px]"
        />
      </div>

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
          {[
            { id: "website", label: "Website", placeholder: "yoursite.com" },
            { id: "budget", label: "Budget", placeholder: "£10k – £25k" },
            { id: "timeline", label: "Timeline", placeholder: "Next 3 months" },
          ].map(({ id, label, placeholder }) => (
            <div key={id} className="relative">
              <label
                htmlFor={fieldId(id)}
                className="absolute -top-[8px] left-[14px] bg-white px-[6px] text-[14px] font-bold tracking-[-0.02em] text-black uppercase"
              >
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

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-full bg-black py-[15px] text-[16px] font-extrabold tracking-[-0.02em] text-white uppercase disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send enquiry"}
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

      {!showAssurances && (
        <div className="-mt-[15px] flex items-center gap-[15px] text-[14px] tracking-[-0.02em] max-sm:gap-[6px] max-sm:text-[12px] max-sm:tracking-[-0.03em] max-sm:whitespace-nowrap">
          <span className="text-text-body flex items-center gap-[8px] max-sm:gap-[4px]">
            <Clock
              size={16}
              strokeWidth={2}
              className="text-orange shrink-0 max-sm:size-[14px]"
            />
            We reply within one working day.
          </span>

          <span className="bg-text-body/30 h-[16px] w-px shrink-0 max-sm:h-[12px]" />

          <Link
            href="/legal/privacy-policy"
            className="text-text-body underline underline-offset-[3px]"
          >
            Privacy policy
          </Link>
        </div>
      )}

      {showAssurances && (
        <ul className="grid grid-cols-2 gap-[30px] max-sm:grid-cols-1 max-sm:gap-[16px]">
          {assurances.map(({ id, icon: Icon, text }) => (
            <li key={id} className="flex items-start gap-[10px]">
              <Icon
                size={30}
                strokeWidth={2}
                className="text-orange mt-[6px] shrink-0"
              />

              <p className="text-text-body text-[16px] leading-[22px] tracking-[-0.02em]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
};

export default ContactForm;

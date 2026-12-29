import { NextResponse } from "next/server";
import { z } from "zod";
import { checkSpam } from "@/lib/spam/spamProtection";
import { spamConfig } from "@/lib/spam/spamConfig";
import { sendMail } from "@/lib/mail/smtp";
import { formRecipients } from "@/lib/mail/recipients";
import { contactLeadEmail } from "@/lib/mail/templates/contactLead";
import { contactConfirmationEmail } from "@/lib/mail/templates/contactConfirmation";
import { siteOrigin } from "@/lib/mail/siteOrigin";

export const runtime = "nodejs";

// Footer form on the service pages, /work and the case studies. Name and email
// are required; the rest is optional.
const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  need: z.string().trim().max(5000).default(""),
  service: z.string().trim().max(100).default(""),
  website: z.string().trim().max(300).default(""),
  budget: z.string().trim().max(100).default(""),
  timeline: z.string().trim().max(100).default(""),
  page: z.string().max(300).default(""),
  token: z.string().nullish(),
  [spamConfig.honeypotField]: z.string().optional(),
});

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad-request" },
      { status: 400 },
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation" },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const spam = await checkSpam({
    action: spamConfig.actions.serviceContact,
    token: data.token,
    honeypot: data[spamConfig.honeypotField],
    ip,
  });

  if (!spam.ok) {
    const status = spam.reason === "rate-limited" ? 429 : 400;
    return NextResponse.json({ ok: false, error: "rejected" }, { status });
  }

  // Same emails as the contact form: the selected service is the topic and
  // the "what do you need" text is the project.
  const mailData = { ...data, topic: data.service, project: data.need };

  try {
    const { subject, html } = contactLeadEmail(mailData);
    await sendMail({
      subject,
      html,
      replyTo: data.email,
      to: formRecipients.serviceContact,
    });
  } catch (err) {
    console.error("[service-contact] email send failed:", err);
    return NextResponse.json(
      { ok: false, error: "send-failed" },
      { status: 502 },
    );
  }

  // Thank-you email to the visitor. The enquiry has already reached us, so a
  // failure here is logged but doesn't fail the form.
  try {
    const { subject, html } = contactConfirmationEmail(
      mailData,
      siteOrigin(request),
    );
    await sendMail({ subject, html, to: data.email });
  } catch (err) {
    console.error("[service-contact] confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { checkSpam } from "@/lib/spam/spamProtection";
import { spamConfig } from "@/lib/spam/spamConfig";
import { sendMail } from "@/lib/mail/smtp";
import { formRecipients } from "@/lib/mail/recipients";
import { contactLeadEmail } from "@/lib/mail/templates/contactLead";
import { contactConfirmationEmail } from "@/lib/mail/templates/contactConfirmation";
import { SITE_URL } from "@/lib/seo/site";

// The site the request came from (demo or live domain), for email images and
// links. Localhost isn't reachable from an inbox, so it falls back to the live
// domain.
function siteOrigin(request) {
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host || /^(localhost|127\.0\.0\.1)(:|$)/.test(host)) return SITE_URL;

  const protocol = request.headers.get("x-forwarded-proto") || "https";
  return `${protocol}://${host}`;
}

export const runtime = "nodejs";

const schema = z.object({
  topic: z.string().trim().min(1, "Pick what you need help with").max(100),
  name: z.string().trim().max(120).default(""),
  email: z.string().trim().email("Enter a valid email").max(200),
  project: z.string().trim().min(1, "Tell us about your project").max(5000),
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
    action: spamConfig.actions.contact,
    token: data.token,
    honeypot: data[spamConfig.honeypotField],
    ip,
  });

  if (!spam.ok) {
    const status = spam.reason === "rate-limited" ? 429 : 400;
    return NextResponse.json({ ok: false, error: "rejected" }, { status });
  }

  try {
    const { subject, html } = contactLeadEmail(data);
    await sendMail({
      subject,
      html,
      replyTo: data.email,
      to: formRecipients.contact,
    });
  } catch (err) {
    console.error("[contact] email send failed:", err);
    return NextResponse.json(
      { ok: false, error: "send-failed" },
      { status: 502 },
    );
  }

  // Thank-you email to the visitor. The enquiry has already reached us, so a
  // failure here is logged but doesn't fail the form.
  try {
    const { subject, html } = contactConfirmationEmail(
      data,
      siteOrigin(request),
    );
    await sendMail({ subject, html, to: data.email });
  } catch (err) {
    console.error("[contact] confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}

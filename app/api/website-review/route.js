import { NextResponse } from "next/server";
import { z } from "zod";
import { checkSpam } from "@/lib/spam/spamProtection";
import { spamConfig } from "@/lib/spam/spamConfig";
import { sendMail } from "@/lib/mail/smtp";
import { formRecipients } from "@/lib/mail/recipients";
import { websiteReviewLeadEmail } from "@/lib/mail/templates/websiteReviewLead";
import { contactConfirmationEmail } from "@/lib/mail/templates/contactConfirmation";
import { siteOrigin } from "@/lib/mail/siteOrigin";

export const runtime = "nodejs";

// Website review form on /website-review. The concern is optional.
const schema = z.object({
  website: z.string().trim().min(1, "Enter your website").max(300),
  name: z.string().trim().min(1, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  concern: z.string().trim().max(2000).default(""),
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
    action: spamConfig.actions.websiteReview,
    token: data.token,
    honeypot: data[spamConfig.honeypotField],
    ip,
  });

  if (!spam.ok) {
    const status = spam.reason === "rate-limited" ? 429 : 400;
    return NextResponse.json({ ok: false, error: "rejected" }, { status });
  }

  try {
    const { subject, html } = websiteReviewLeadEmail(data);
    await sendMail({
      subject,
      html,
      replyTo: data.email,
      to: formRecipients.websiteReview,
    });
  } catch (err) {
    console.error("[website-review] email send failed:", err);
    return NextResponse.json(
      { ok: false, error: "send-failed" },
      { status: 502 },
    );
  }

  // Same thank-you email as the contact form. A failure here is logged but
  // doesn't fail the form.
  try {
    const { subject, html } = contactConfirmationEmail(
      {
        name: data.name,
        email: data.email,
        topic: "Website review",
        project: data.concern || data.website,
      },
      siteOrigin(request),
    );
    await sendMail({ subject, html, to: data.email });
  } catch (err) {
    console.error("[website-review] confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}

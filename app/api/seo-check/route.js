import { NextResponse } from "next/server";
import { z } from "zod";
import { checkSpam } from "@/lib/spam/spamProtection";
import { spamConfig } from "@/lib/spam/spamConfig";
import { sendMail } from "@/lib/mail/smtp";
import { formRecipients } from "@/lib/mail/recipients";
import { seoCheckLeadEmail } from "@/lib/mail/templates/seoCheckLead";
import { contactConfirmationEmail } from "@/lib/mail/templates/contactConfirmation";
import { siteOrigin } from "@/lib/mail/siteOrigin";

export const runtime = "nodejs";

// Free SEO check form on /services/seo. Every field is required.
const schema = z.object({
  website: z.string().trim().min(1, "Enter your website").max(300),
  search1: z.string().trim().min(1, "Enter a search").max(200),
  search2: z.string().trim().min(1, "Enter a search").max(200),
  name: z.string().trim().min(1, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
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
    action: spamConfig.actions.seoCheck,
    token: data.token,
    honeypot: data[spamConfig.honeypotField],
    ip,
  });

  if (!spam.ok) {
    const status = spam.reason === "rate-limited" ? 429 : 400;
    return NextResponse.json({ ok: false, error: "rejected" }, { status });
  }

  try {
    const { subject, html } = seoCheckLeadEmail(data);
    await sendMail({
      subject,
      html,
      replyTo: data.email,
      to: formRecipients.seoCheck,
    });
  } catch (err) {
    console.error("[seo-check] email send failed:", err);
    return NextResponse.json(
      { ok: false, error: "send-failed" },
      { status: 502 },
    );
  }

  // Same thank-you email as the contact form, with the two searches as what
  // they mentioned. A failure here is logged but doesn't fail the form.
  try {
    const { subject, html } = contactConfirmationEmail(
      {
        name: data.name,
        email: data.email,
        topic: "Free SEO check",
        project: `${data.search1}, ${data.search2}`,
      },
      siteOrigin(request),
    );
    await sendMail({ subject, html, to: data.email });
  } catch (err) {
    console.error("[seo-check] confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}

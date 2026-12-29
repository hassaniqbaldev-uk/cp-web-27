import { row } from "./contactLead";

// Builds the team notification email from the branding brand check form.
export function brandCheckLeadEmail(data) {
  const subject = `Brand check request — ${data.name || data.email}`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New brand check request</h2>
      <table style="border-collapse:collapse;">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Website", data.website)}
        ${row("Instagram / LinkedIn", data.social)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

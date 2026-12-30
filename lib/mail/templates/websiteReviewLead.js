import { row } from "./contactLead";

// Builds the team notification email from the website review form.
export function websiteReviewLeadEmail(data) {
  const subject = `Website review request — ${data.name || data.email} (${data.website})`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New website review request</h2>
      <table style="border-collapse:collapse;">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Website", data.website)}
        ${row("Main concern", data.concern)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

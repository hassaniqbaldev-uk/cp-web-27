import { row } from "./contactLead";

// Builds the team notification email from the web design "check my site" form.
export function siteCheckLeadEmail(data) {
  const subject = `Site check request — ${data.url}`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New site check request</h2>
      <table style="border-collapse:collapse;">
        ${row("Website", data.url)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

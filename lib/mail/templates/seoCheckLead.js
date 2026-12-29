import { row } from "./contactLead";

// Builds the team notification email from the SEO check form.
export function seoCheckLeadEmail(data) {
  const subject = `SEO check request — ${data.name || data.email} (${data.website})`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New SEO check request</h2>
      <table style="border-collapse:collapse;">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Website", data.website)}
        ${row("Search 01", data.search1)}
        ${row("Search 02", data.search2)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

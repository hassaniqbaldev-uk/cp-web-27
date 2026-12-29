import { row } from "./contactLead";

// Builds the team notification email from the growth support "sample monthly
// report" form.
export function growthReportLeadEmail(data) {
  const subject = `Sample report request — ${data.email}`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New sample report request</h2>
      <table style="border-collapse:collapse;">
        ${row("Email", data.email)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

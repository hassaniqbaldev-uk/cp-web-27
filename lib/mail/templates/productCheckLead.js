import { row } from "./contactLead";

// Builds the team notification email from the WooCommerce product check form.
export function productCheckLeadEmail(data) {
  const subject = `Product check request — ${data.email} (${data.store})`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New product check request</h2>
      <table style="border-collapse:collapse;">
        ${row("Email", data.email)}
        ${row("Store URL", data.store)}
        ${row("Product", data.product)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

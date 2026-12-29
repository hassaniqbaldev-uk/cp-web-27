export function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

export const row = (label, value) =>
  value
    ? `<tr>
        <td style="padding:6px 14px;color:#777;font:14px/1.5 Arial,sans-serif;vertical-align:top;white-space:nowrap;">${label}</td>
        <td style="padding:6px 14px;color:#111;font:14px/1.5 Arial,sans-serif;white-space:pre-wrap;">${escapeHtml(value)}</td>
      </tr>`
    : "";

// Builds the lead notification email from the contact form data.
export function contactLeadEmail(data) {
  const subject = `Website enquiry — ${data.name || data.email}${
    data.topic ? ` (${data.topic})` : ""
  }`;

  const html = `
    <div style="font:14px/1.5 Arial,sans-serif;color:#111;">
      <h2 style="margin:0 0 16px;font:bold 18px Arial,sans-serif;">New website enquiry</h2>
      <table style="border-collapse:collapse;">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Help with", data.topic)}
        ${row("Project", data.project)}
        ${row("Website", data.website)}
        ${row("Budget", data.budget)}
        ${row("Timeline", data.timeline)}
        ${row("Sent from", data.page)}
      </table>
    </div>`;

  return { subject, html };
}

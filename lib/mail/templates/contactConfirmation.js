import { socialLinks } from "@/config/common";
import { BOOK_CALL_HREF } from "@/lib/cal";
import { SITE_URL } from "@/lib/seo/site";

function escapeHtml(value) {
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

// Site colours (globals.css). Email clients need inline styles and tables.
const PINK = "#EC3593";
const ORANGE = "#EC9122";
const BLUE = "#3078FF";
const BODY = "#3F3B37";
const FONT = "'DM Sans',Arial,Helvetica,sans-serif";

const SOCIAL_ICONS = {
  facebook: "fb-email.png",
  instagram: "ig-email.png",
  linkedin: "linkedin-email.png",
};

const paragraph = (html, extra = "") =>
  `<p style="margin:0 0 16px;font:15px/24px ${FONT};color:${BODY};${extra}">${html}</p>`;

const box = (title, content) => `
  <td width="50%" valign="top" class="stack" style="padding:0 6px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E4E4E4;border-radius:16px;">
      <tr><td align="center" style="padding:24px 12px;">
        <p style="margin:0 0 16px;font:bold 16px/20px ${FONT};color:#000;">${title}</p>
        ${content}
      </td></tr>
    </table>
  </td>`;

// The "thanks, we got it" email sent to the visitor after the contact form.
// baseUrl is the site the form was sent from, so images and links work on the
// demo domain now and on the live domain later without any change.
export function contactConfirmationEmail(data, baseUrl = SITE_URL) {
  const url = (path) => `${baseUrl}${path}`;

  const name = data.name ? escapeHtml(data.name) : "there";
  const topic = escapeHtml(data.topic || "your project");
  // Some forms make the message optional; the "You mentioned" box only shows
  // when there is one.
  const message = data.project || "";
  const project =
    message.length > 300 ? `${message.slice(0, 300).trim()}…` : message;

  const socials = socialLinks
    .filter(({ id }) => SOCIAL_ICONS[id])
    .map(
      ({ id, label, href }) =>
        `<a href="${href}" style="display:inline-block;margin:0 3px;"><img src="${url(`/images/email/${SOCIAL_ICONS[id]}`)}" width="32" height="32" alt="${label}" style="display:block;border:0;"></a>`,
    )
    .join("");

  const subject = "Thank you for contacting CreativePixels";

  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${subject}</title>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700;800&display=swap" rel="stylesheet">
  <style>
    /* Phones: the two boxes stack into one column. */
    @media only screen and (max-width: 480px) {
      .stack { display: block !important; width: 100% !important; box-sizing: border-box; padding: 0 6px 12px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#F4F4F4;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F4;">
    <tr><td align="center" style="padding:24px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:20px;overflow:hidden;">

        <!-- Header: one image (black hero gradient, white logo, gradient heading),
             since email apps can't render gradient text or background images. -->
        <tr><td bgcolor="#000000" style="background:#000000;line-height:0;font-size:0;">
          <a href="${baseUrl}"><img src="${url("/images/email/contact-header-email.png")}" width="600" alt="CreativePixels: Thank you for Contact Us" style="display:block;border:0;width:100%;max-width:600px;height:auto;color:#FFFFFF;font:800 28px/36px ${FONT};"></a>
        </td></tr>

        <!-- Message -->
        <tr><td style="padding:36px 30px 8px;">
          <h2 style="margin:0 0 20px;font:bold 20px/28px ${FONT};letter-spacing:-0.4px;color:#000;">Thanks for reaching out about <span style="color:${BLUE};">“${topic}”</span></h2>
          ${paragraph(`Hi ${name},<br>Thank you for contacting <strong style="color:#000;">CreativePixels Agency</strong> we’ve received your request for <strong style="color:#000;">${topic}</strong>, and our team will get back to you shortly to discuss the next steps.`)}
          ${project ? paragraph(`You mentioned: <em>“${escapeHtml(project)}”</em>`, `padding:14px 16px;background:#F6F6F6;border-radius:10px;`) : ""}
          ${paragraph("We’re excited to learn more about your goals and see how we can help bring your ideas to life. Whether it’s crafting a standout brand, developing a high-performing website, or maintaining and optimising your current one — our team is here to make it happen.")}
          ${paragraph("Want to skip the wait? You can book a quick discovery call with our experts and get tailored recommendations for your project.")}
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 24px;"><tr>
            <td bgcolor="${PINK}" style="border-radius:60px;">
              <a href="${url(BOOK_CALL_HREF)}" style="display:inline-block;padding:14px 28px;font:800 14px/16px ${FONT};letter-spacing:-0.2px;color:#FFFFFF;text-decoration:none;text-transform:uppercase;">Schedule a Quick Call</a>
            </td>
          </tr></table>
          ${paragraph(`You can also learn more about our recent work and process here:<br><a href="${baseUrl}" style="color:${ORANGE};font-weight:bold;">www.creativepixels.agency</a>`)}
        </td></tr>

        <!-- Connect / case studies -->
        <tr><td style="padding:8px 24px 36px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            ${box("Connect With Us", `<div style="white-space:nowrap;">${socials}</div>`)}
            ${box(
              "View Case Studies",
              `<a href="${url("/work")}" style="display:inline-block;padding:10px 26px;background:${BLUE};border-radius:60px;font:800 13px/16px ${FONT};color:#FFFFFF;text-decoration:none;text-transform:uppercase;">View All</a>`,
            )}
          </tr></table>
        </td></tr>

        <!-- Footer -->
        <tr><td bgcolor="#111111" style="padding:28px 30px;background:#111111;">
          <p style="margin:0 0 12px;font:13px/20px ${FONT};color:#BDBDBD;">This email was sent to <a href="mailto:${escapeHtml(data.email)}" style="color:#FFFFFF;">${escapeHtml(data.email)}</a> by CreativePixels Team.</p>
          <p style="margin:0;font:13px/20px ${FONT};color:#BDBDBD;"><a href="${url("/legal/privacy-policy")}" style="color:#FFFFFF;">Privacy Policy</a> &nbsp;•&nbsp; <a href="${url("/legal/cookies-policy")}" style="color:#FFFFFF;">Cookies Policy</a></p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, html };
}

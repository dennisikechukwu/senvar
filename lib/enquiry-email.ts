import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Enquiry } from "./enquiry";

/**
 * The email the team receives for one enquiry, in Senvar's colours.
 *
 * Email clients ignore modern CSS, so this is deliberately old-school:
 * nested tables, inline styles, no SVG. Every visitor-supplied value is
 * escaped. The logo travels inside the email (an inline attachment referenced
 * by `cid:`), so it shows without depending on the site being online.
 */

export const LOGO_CID = "senvar-logo";

// Read once (it never changes). Ivory artwork, 288×70, shown at 144×35.
const logo = readFile(join(process.cwd(), "assets/email/senvar-logo-ivory.png"));

/** The logo as a Resend inline attachment. */
export async function logoAttachment() {
  return { filename: "senvar-logo.png", content: (await logo).toString("base64"), content_id: LOGO_CID };
}

const C = {
  ink: "#111618",
  mist: "#eef2f1",
  ivory: "#f5f3ed",
  citron: "#d6f268",
  teal: "#3a6e78",
  muted: "#555c5f",
  mutedOnInk: "#a9b1b4",
  line: "#c6cfd0",
  lineOnInk: "#2a3336",
};
const SANS = "Manrope,'Helvetica Neue',Helvetica,Arial,sans-serif";
const MONO = "'IBM Plex Mono',SFMono-Regular,Menlo,Consolas,monospace";

export function enquiryEmail(enquiry: Enquiry) {
  const firstName = enquiry.name.split(/\s+/)[0];
  const subject = `New enquiry from ${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}`;
  const replyHref = `mailto:${encodeURIComponent(enquiry.email)}?subject=${encodeURIComponent("Re: your enquiry to Senvar")}`;

  const details: [string, string][] = [
    ["Name", escapeHtml(enquiry.name)],
    ["Email", `<a href="${escapeHtml(replyHref)}" style="color:${C.teal};text-decoration:underline">${escapeHtml(enquiry.email)}</a>`],
    ["Company", enquiry.company ? escapeHtml(enquiry.company) : `<span style="color:${C.muted}">Not given</span>`],
  ];

  const text = [
    `New enquiry from ${enquiry.name}`,
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Company: ${enquiry.company || "Not given"}`,
    `Interested in: ${enquiry.services.join(", ") || "Not specified"}`,
    "",
    "Message:",
    enquiry.message,
    "",
    `Reply to this email to answer ${firstName} directly.`,
    "Senvar · Clear thinking. Solid systems.",
  ].join("\n");

  const chips = enquiry.services.length
    ? enquiry.services
        .map(
          (service) =>
            `<span style="display:inline-block;margin:0 6px 8px 0;padding:5px 12px;border:1px solid ${C.citron};border-radius:999px;font-family:${SANS};font-size:13px;line-height:18px;color:${C.citron}">${escapeHtml(service)}</span>`,
        )
        .join("")
    : `<span style="font-family:${SANS};font-size:14px;color:${C.mutedOnInk}">No service selected</span>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${escapeHtml(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Manrope:wght@400;600&display=swap" rel="stylesheet">
<style>
  @media (max-width:620px) {
    .px { padding-left:24px !important; padding-right:24px !important; }
    .headline { font-size:26px !important; line-height:32px !important; }
    .hide-sm { display:none !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.mist}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.mist}">${escapeHtml(preview(enquiry.message))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.mist}">
<tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-collapse:separate;border-radius:6px;overflow:hidden">

  <!-- Header: ink, logo, headline, services -->
  <tr><td class="px" bgcolor="${C.ink}" style="background:${C.ink};padding:32px 40px 36px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td valign="middle"><img src="cid:${LOGO_CID}" width="144" height="35" alt="Senvar" style="display:block;border:0;width:144px;height:35px"></td>
        <td valign="middle" align="right" style="font-family:${MONO};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.mutedOnInk}">
          <span style="display:inline-block;width:8px;height:8px;margin-right:8px;background:${C.citron};vertical-align:1px"></span>New enquiry
        </td>
      </tr>
    </table>
    <h1 class="headline" style="margin:44px 0 0;font-family:${SANS};font-size:32px;line-height:38px;font-weight:600;letter-spacing:-0.5px;color:${C.ivory}">${escapeHtml(enquiry.name)}<br><span style="color:${C.citron}">wants to talk.</span></h1>
    <p style="margin:12px 0 0;font-family:${SANS};font-size:15px;line-height:22px;color:${C.mutedOnInk}">${enquiry.company ? `${escapeHtml(enquiry.company)} &middot; ` : ""}${escapeHtml(enquiry.email)}</p>
    <div style="margin-top:28px;padding-top:24px;border-top:1px solid ${C.lineOnInk}">
      <p style="margin:0 0 12px;font-family:${MONO};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.mutedOnInk}">Interested in</p>
      ${chips}
    </div>
  </td></tr>
  <tr><td height="4" bgcolor="${C.citron}" style="background:${C.citron};height:4px;line-height:4px;font-size:0">&nbsp;</td></tr>

  <!-- Body: ivory, message, details, reply -->
  <tr><td class="px" bgcolor="${C.ivory}" style="background:${C.ivory};padding:40px">
    <p style="margin:0 0 14px;font-family:${MONO};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted}">Message</p>
    <div style="font-family:${SANS};font-size:16px;line-height:26px;color:${C.ink};white-space:pre-wrap">${escapeHtml(enquiry.message)}</div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:36px;border-top:2px solid ${C.ink}">
      ${details
        .map(
          ([label, value]) => `<tr>
        <td width="110" valign="top" style="padding:14px 16px 14px 0;border-bottom:1px solid ${C.line};font-family:${MONO};font-size:11px;line-height:20px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted}">${label}</td>
        <td valign="top" style="padding:14px 0;border-bottom:1px solid ${C.line};font-family:${SANS};font-size:15px;line-height:20px;color:${C.ink};word-break:break-word">${value}</td>
      </tr>`,
        )
        .join("\n      ")}
    </table>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:32px">
      <tr><td bgcolor="${C.ink}" style="background:${C.ink};border-radius:3px">
        <a href="${escapeHtml(replyHref)}" style="display:inline-block;padding:14px 24px;font-family:${SANS};font-size:15px;font-weight:600;line-height:20px;color:${C.ivory};text-decoration:none">Reply to ${escapeHtml(firstName)}</a>
      </td></tr>
    </table>
    <p style="margin:14px 0 0;font-family:${SANS};font-size:13px;line-height:20px;color:${C.muted}">Or just hit reply. It goes straight to ${escapeHtml(firstName)}.</p>
  </td></tr>

  <!-- Footer -->
  <tr><td class="px" bgcolor="${C.ink}" style="background:${C.ink};padding:22px 40px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="font-family:${SANS};font-size:13px;line-height:20px;color:${C.ivory}">Clear thinking. Solid systems.</td>
        <td class="hide-sm" align="right" style="font-family:${MONO};font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${C.mutedOnInk}">Website contact form</td>
      </tr>
    </table>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}

/** First line of the message for the inbox preview, trimmed to ~110 characters. */
function preview(message: string) {
  const line = message.replace(/\s+/g, " ").trim();
  return line.length > 110 ? `${line.slice(0, 107)}…` : line;
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

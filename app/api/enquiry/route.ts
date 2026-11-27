import { enquiryForm } from "@/content/contact";
import { MESSAGE_MAX, validateEnquiry, type Enquiry } from "@/lib/enquiry";
import { enquiryEmail, logoAttachment } from "@/lib/enquiry-email";

/** Generous cap on the raw request body; a valid enquiry is far smaller. */
const BODY_LIMIT = 16_000;
const FIELD_LIMIT = 200;

/**
 * Receives a contact-form enquiry, re-validates it (the browser can be
 * bypassed) and emails it to the team through Resend's HTTP API.
 * The API key stays on the server; visitors never see it.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > BODY_LIMIT) return Response.json({ error: "too_large" }, { status: 413 });

  const enquiry = parseEnquiry(raw);
  if (!enquiry) return Response.json({ error: "invalid" }, { status: 400 });

  // Honeypot filled: report success so bots learn nothing, but send nothing.
  if (enquiry.website) return Response.json({ ok: true });

  const errors = validateEnquiry(enquiry, enquiryForm.errors);
  if (Object.keys(errors).length > 0) return Response.json({ error: "invalid", errors }, { status: 400 });

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
    console.error("[enquiry] Missing RESEND_API_KEY, ENQUIRY_TO or ENQUIRY_FROM. See .env.example.");
    return Response.json({ error: "not_configured" }, { status: 500 });
  }

  const { subject, text, html } = enquiryEmail(enquiry);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ENQUIRY_FROM,
      to: ENQUIRY_TO.split(",").map((address) => address.trim()).filter(Boolean),
      reply_to: enquiry.email,
      subject,
      text,
      html,
      attachments: [await logoAttachment()],
    }),
  }).catch((error: unknown) => {
    console.error("[enquiry] Could not reach Resend:", error);
    return null;
  });

  if (!response?.ok) {
    if (response) console.error(`[enquiry] Resend rejected the email (${response.status}):`, await response.text());
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}

/** Turns untrusted JSON into a clean Enquiry: known fields only, trimmed, capped. */
function parseEnquiry(raw: string): Enquiry | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const input = data as Record<string, unknown>;

  const field = (key: string, limit = FIELD_LIMIT) =>
    typeof input[key] === "string" ? (input[key] as string).trim().slice(0, limit) : "";
  const allowed = new Set(enquiryForm.serviceOptions);
  const services = Array.isArray(input.services)
    ? input.services.filter((s): s is string => typeof s === "string" && allowed.has(s))
    : [];

  return {
    name: field("name"),
    // Stripping line breaks keeps the address safe to use as Reply-To.
    email: field("email").replace(/[\r\n]/g, ""),
    company: field("company"),
    services: [...new Set(services)],
    // One character over the limit, so an overlong message fails validation instead of being cut.
    message: field("message", MESSAGE_MAX + 1),
    website: field("website"),
  };
}

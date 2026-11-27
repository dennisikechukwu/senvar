import type { Enquiry } from "./enquiry";

/**
 * The single place the contact form sends from. Posts to our own API route
 * (app/api/enquiry/route.ts), which emails the team through Resend.
 * Throws on any failure so the form can show its error state.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enquiry),
  });
  if (!response.ok) throw new Error(`Enquiry failed (${response.status})`);
}

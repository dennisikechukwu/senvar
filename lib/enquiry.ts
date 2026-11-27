/**
 * Enquiry shape and validation. Framework-free so the same rules can run in
 * the browser (instant feedback) and in the future API route (the real check).
 */

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  services: string[];
  message: string;
  /** Honeypot: hidden from people, often filled in by bots. Must stay empty. */
  website: string;
};

export type EnquiryField = "name" | "email" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;

type ErrorCopy = {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageShort: string;
  messageLong: string;
};

// Deliberately simple: one @, a dot in the domain, no spaces. Real
// verification happens when someone replies to the address.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(enquiry: Enquiry, copy: ErrorCopy): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const message = enquiry.message.trim();

  if (!enquiry.name.trim()) errors.name = copy.nameRequired;

  if (!enquiry.email.trim()) errors.email = copy.emailRequired;
  else if (!EMAIL.test(enquiry.email.trim())) errors.email = copy.emailInvalid;

  if (!message) errors.message = copy.messageRequired;
  else if (message.length < MESSAGE_MIN) errors.message = copy.messageShort;
  else if (message.length > MESSAGE_MAX) errors.message = copy.messageLong;

  return errors;
}

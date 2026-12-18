/** Optional India-focused signup contact. Never implies permission to send. */
export function whatsappSignupDetails(phone: string, optedIn: boolean, now = new Date()) {
  const digits = phone.replace(/[\s()+-]/g, "");
  const local = digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
  if (digits && !/^[6-9]\d{9}$/.test(local)) {
    throw new Error("Enter a valid 10-digit Indian mobile number.");
  }
  if (optedIn && !digits) {
    throw new Error("Enter your WhatsApp number to opt in, or uncheck WhatsApp messages.");
  }
  return {
    whatsapp_phone: digits ? `+91${local}` : null,
    whatsapp_opt_in: optedIn,
    whatsapp_consent_at: optedIn ? now.toISOString() : null,
    whatsapp_consent_version: optedIn ? "signup-v1" : null,
  };
}
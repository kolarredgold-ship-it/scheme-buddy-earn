import { describe, expect, it } from "vitest";
import { whatsappSignupDetails } from "./whatsappSignup";

describe("optional WhatsApp signup details", () => {
  it("allows signup without a phone or consent", () => {
    expect(whatsappSignupDetails("", false)).toMatchObject({ whatsapp_phone: null, whatsapp_opt_in: false, whatsapp_consent_at: null });
  });
  it("records explicit consent with its timestamp and normalized Indian phone", () => {
    const now = new Date("2026-12-18T07:48:00Z");
    expect(whatsappSignupDetails("+91 98765 43210", true, now)).toEqual({
      whatsapp_phone: "+919876543210", whatsapp_opt_in: true,
      whatsapp_consent_at: now.toISOString(), whatsapp_consent_version: "signup-v1",
    });
  });
  it("never treats providing a phone as consent", () => {
    expect(whatsappSignupDetails("9876543210", false).whatsapp_consent_at).toBeNull();
    expect(whatsappSignupDetails("9876543210", false).whatsapp_opt_in).toBe(false);
  });
  it("requires a phone when opting in", () => {
    expect(() => whatsappSignupDetails("", true)).toThrow("Enter your WhatsApp number");
  });
  it("rejects invalid or non-Indian numbers", () => {
    for (const phone of ["123", "+1 2025550123", "abcdefghij", "1234567890"]) {
      expect(() => whatsappSignupDetails(phone, false)).toThrow("valid 10-digit Indian mobile");
    }
  });
});
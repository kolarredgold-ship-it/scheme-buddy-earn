import { describe, expect, it } from "vitest";
import { REPORT_OUTPUT_TOKENS, reportRequestWords } from "../../supabase/functions/_shared/report-request-budget";

describe("long thesis response budgets", () => {
  it("bounds 200-page thesis parts instead of requesting 4800–7200 words", () => {
    expect(reportRequestWords(1200, 1800, 200 / 50)).toBe("3500-3500");
  });
  it("bounds 400-page thesis parts instead of requesting 9600–14400 words", () => {
    expect(reportRequestWords(1200, 1800, 400 / 50)).toBe("3500-3500");
    expect(REPORT_OUTPUT_TOKENS).toBe(8000);
  });
  it("keeps normal report word ranges unchanged", () => {
    expect(reportRequestWords(1200, 1800, 1)).toBe("1200-1800");
  });
});

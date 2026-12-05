import { describe, it, expect } from "vitest";
import { functionError } from "./functionError";

describe("AI function error messages", () => {
  it("reads the safe free quota error instead of the generic invocation error", async () => {
    const error = Object.assign(new Error("Edge Function returned a non-2xx status code"), {
      context: Response.json({ error: "The shared free AI limit has been reached. Please try again later.", code: "ai_rate_limited" }, { status: 429 }),
    });
    expect((await functionError(error)).message).toBe("The shared free AI limit has been reached. Please try again later.");
  });
  it("keeps network errors when no JSON response is available", async () => {
    const error = new Error("Failed to fetch");
    expect(await functionError(error)).toBe(error);
  });
});
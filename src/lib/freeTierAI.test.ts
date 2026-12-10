import { describe, it, expect, vi } from "vitest";
import { FREE_TIER_MODEL, generateFreeTierText, freeTierErrorResponse, FreeTierAIError } from "../../supabase/functions/_shared/free-tier-ai";

const options = { system: "Academic writer", prompt: "Write an introduction", maxOutputTokens: 8000 };
const getEnv = () => "test-only-credential";

describe("free-tier report and tool generation", () => {
  it("uses the selected Gemini model without a DeepSeek or paid fallback", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: "Introduction" }] } }] }));
    expect(await generateFreeTierText(options, { getEnv, fetch: fetcher })).toBe("Introduction");
    expect(FREE_TIER_MODEL).toBe("gemini-3.5-flash-lite");
    expect(fetcher).toHaveBeenCalledTimes(1);
    const [url, request] = fetcher.mock.calls[0];
    expect(url).toBe("https://connector-gateway.lovable.dev/udc_google_gemini/v1beta/models/gemini-3.5-flash-lite:generateContent");
    expect(JSON.parse(request.body).generationConfig.maxOutputTokens).toBe(8000);
  });
  it("stops on the shared free quota without replaying or changing provider", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response("quota exceeded", { status: 429 }));
    await expect(generateFreeTierText(options, { getEnv, fetch: fetcher })).rejects.toMatchObject({ status: 429, code: "ai_rate_limited" });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("does not call a provider when the free connection is absent", async () => {
    const fetcher = vi.fn();
    await expect(generateFreeTierText(options, { getEnv: () => undefined, fetch: fetcher })).rejects.toMatchObject({ code: "ai_unavailable" });
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("preserves JSON output for quick reports and interviews", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ candidates: [{ content: { parts: [{ text: '{"score":7}' }] } }] }));
    expect(await generateFreeTierText({ ...options, json: true }, { getEnv, fetch: fetcher })).toBe('{"score":7}');
    expect(JSON.parse(fetcher.mock.calls[0][1].body).generationConfig.responseMimeType).toBe("application/json");
  });
  it("rejects truncated output by default for strict tool callers", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [{ text: "unfinished" }] } }] }));
    await expect(generateFreeTierText(options, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_incomplete" });
  });
  it("preserves usable report prose at the answer limit without extra credits or calls", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [{ text: "Internal reasoning", thought: true }, { text: "## Research design\nUsable thesis section." }] } }] }));
    expect(await generateFreeTierText({ ...options, preservePartialText: true }, { getEnv, fetch: fetcher })).toBe("## Research design\nUsable thesis section.");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("never accepts truncated JSON even when partial prose is allowed", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [{ text: '{"chapter":' }] } }] }));
    await expect(generateFreeTierText({ ...options, json: true, preservePartialText: true }, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_incomplete" });
  });
  it("does not treat empty truncated report output as usable", async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [] } }] }));
    await expect(generateFreeTierText({ ...options, preservePartialText: true }, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_unavailable" });
  });
  it("sends the report viewer its stop signal on exhausted free quota", async () => {
    const response = freeTierErrorResponse(new FreeTierAIError("Quota reached", 429, "ai_rate_limited"), {}, true);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ error: "Quota reached", code: "ai_unavailable" });
  });
});
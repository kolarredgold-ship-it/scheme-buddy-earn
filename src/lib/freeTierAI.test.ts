import { describe, it, expect, vi } from "vitest";
import { DEEPSEEK_MODEL, generateDeepSeekText, deepSeekErrorResponse, DeepSeekAIError } from "../../supabase/functions/_shared/deepseek-ai";
import { generateFreeTierText } from "../../supabase/functions/_shared/free-tier-ai";

const options = { system: "Academic writer", prompt: "Write an introduction", maxOutputTokens: 8000 };
const getEnv = (name: string) => name === "DEEPSEEK_API_KEY" ? "test-only-credential" : undefined;
const answer = (text: string, finish_reason = "stop") => Response.json({ choices: [{ finish_reason, message: { content: text } }] });

describe("DeepSeek-only report and tool generation", () => {
  it("uses the user's DeepSeek API only, including legacy callers", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer("Introduction"));
    expect(await generateFreeTierText(options, { getEnv, fetch: fetcher })).toBe("Introduction");
    expect(DEEPSEEK_MODEL).toBe("deepseek-chat");
    expect(fetcher).toHaveBeenCalledTimes(1);
    const [url, request] = fetcher.mock.calls[0];
    expect(url).toBe("https://api.deepseek.com/chat/completions");
    expect(JSON.parse(request.body)).toMatchObject({ model: "deepseek-chat", max_tokens: 8000 });
    expect(request.headers.Authorization).toBe("Bearer test-only-credential");
  });
  it("stops on rate limits without changing provider", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response("quota exceeded", { status: 429 }));
    await expect(generateDeepSeekText(options, { getEnv, fetch: fetcher })).rejects.toMatchObject({ status: 429, code: "ai_rate_limited" });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("never falls back when the DeepSeek balance is empty", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response("balance", { status: 402 }));
    await expect(generateDeepSeekText(options, { getEnv, fetch: fetcher })).rejects.toMatchObject({ status: 402, code: "ai_unavailable" });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("does not call another provider when the DeepSeek key is absent", async () => {
    const fetcher = vi.fn();
    await expect(generateDeepSeekText(options, { getEnv: () => undefined, fetch: fetcher })).rejects.toMatchObject({ code: "ai_unavailable" });
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("uses JSON mode for quick reports and interviews", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer('{"score":7}'));
    expect(await generateDeepSeekText({ ...options, json: true }, { getEnv, fetch: fetcher })).toBe('{"score":7}');
    expect(JSON.parse(fetcher.mock.calls[0][1].body).response_format).toEqual({ type: "json_object" });
  });
  it("rejects truncated output for strict callers", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer("unfinished", "length"));
    await expect(generateDeepSeekText(options, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_incomplete" });
  });
  it("preserves usable report prose at the answer limit with one call", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer("## Research design\nUsable thesis section.", "length"));
    expect(await generateDeepSeekText({ ...options, preservePartialText: true }, { getEnv, fetch: fetcher })).toBe("## Research design\nUsable thesis section.");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("never accepts truncated JSON even when partial prose is allowed", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer('{"chapter":', "length"));
    await expect(generateDeepSeekText({ ...options, json: true, preservePartialText: true }, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_incomplete" });
  });
  it("rejects malformed JSON with a stop reason", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer("not json"));
    await expect(generateDeepSeekText({ ...options, json: true }, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_incomplete" });
  });
  it("rejects empty truncated prose", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer("", "length"));
    await expect(generateDeepSeekText({ ...options, preservePartialText: true }, { getEnv, fetch: fetcher })).rejects.toMatchObject({ code: "ai_unavailable" });
  });
  it("caps output at 8000 tokens for oversized requests", async () => {
    const fetcher = vi.fn().mockResolvedValue(answer("Introduction"));
    await generateDeepSeekText({ ...options, maxOutputTokens: 64000 }, { getEnv, fetch: fetcher });
    expect(JSON.parse(fetcher.mock.calls[0][1].body).max_tokens).toBe(8000);
  });
  it("sends the report viewer its stop signal on provider failure", async () => {
    const response = deepSeekErrorResponse(new DeepSeekAIError("Balance needs attention", 402), {}, true);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ error: "Balance needs attention", code: "ai_unavailable" });
  });
});
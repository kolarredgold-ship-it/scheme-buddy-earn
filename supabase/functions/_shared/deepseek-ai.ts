export const DEEPSEEK_MODEL = "deepseek-chat";
const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";

export class DeepSeekAIError extends Error {
  constructor(message: string, public status = 503, public code = "ai_unavailable") {
    super(message);
    this.name = "DeepSeekAIError";
  }
}

type GenerationOptions = {
  system: string;
  prompt: string;
  maxOutputTokens: number;
  temperature?: number;
  json?: boolean;
  preservePartialText?: boolean;
  signal?: AbortSignal;
};
type Runtime = { getEnv: (name: string) => string | undefined; fetch: typeof fetch };

function defaultRuntime(): Runtime {
  const deno = (globalThis as typeof globalThis & { Deno?: { env: { get(name: string): string | undefined } } }).Deno;
  return { getEnv: (name) => deno?.env.get(name), fetch: globalThis.fetch };
}

export async function generateDeepSeekText(options: GenerationOptions, runtime = defaultRuntime()): Promise<string> {
  const key = runtime.getEnv("DEEPSEEK_API_KEY");
  if (!key) throw new DeepSeekAIError("AI generation is not connected yet. Please contact Smartlio.");

  let response: Response;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120_000);
  try {
    response = await runtime.fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: [
          { role: "system", content: options.json ? `${options.system}\nReturn a valid JSON object only.` : options.system },
          { role: "user", content: options.prompt },
        ],
        max_tokens: Math.max(1, Math.min(8000, options.maxOutputTokens)),
        temperature: options.temperature ?? 0.7,
        ...(options.json ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: options.signal ?? controller.signal,
    });
  } catch {
    throw new DeepSeekAIError("AI generation could not connect. Please try again later.");
  } finally {
    clearTimeout(timeout);
  }
  if (!response.ok) {
    // Never log response bodies, which may contain student input or credentials.
    console.error("DeepSeek generation rejected", response.status);
    if (response.status === 429) throw new DeepSeekAIError("The AI request limit has been reached. Please try again later.", 429, "ai_rate_limited");
    if (response.status === 402) throw new DeepSeekAIError("The AI service balance needs attention. Please contact Smartlio.", 402);
    if (response.status === 401 || response.status === 403) throw new DeepSeekAIError("The AI connection needs attention. Please contact Smartlio.");
    throw new DeepSeekAIError("AI generation is temporarily unavailable. Please try again later.");
  }
  let result: { choices?: { finish_reason?: string; message?: { content?: string } }[] };
  try {
    result = await response.json();
  } catch {
    throw new DeepSeekAIError("No readable content was generated. Please try again later.");
  }
  const choice = result.choices?.[0];
  if (choice?.finish_reason && !["stop", "length"].includes(choice.finish_reason)) {
    throw new DeepSeekAIError("The AI could not process this request. Please review your details and try again.", 422, "ai_request_blocked");
  }
  if (choice?.finish_reason === "length" && (!options.preservePartialText || options.json)) {
    throw new DeepSeekAIError("The generated section was incomplete. Please generate it in smaller parts.", 422, "ai_incomplete");
  }
  const text = choice?.message?.content?.trim();
  if (!text) throw new DeepSeekAIError("No content was generated. Please try again later.");
  if (options.json) {
    try { JSON.parse(text); } catch {
      throw new DeepSeekAIError("The generated response was incomplete. Please try again.", 422, "ai_incomplete");
    }
  }
  return text;
}

export function deepSeekErrorResponse(error: DeepSeekAIError, cors: Record<string, string>, report = false): Response {
  return new Response(JSON.stringify({ error: error.message, code: report && error.code !== "ai_incomplete" ? "ai_unavailable" : error.code }), {
    status: report && error.code !== "ai_incomplete" ? 200 : error.status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}
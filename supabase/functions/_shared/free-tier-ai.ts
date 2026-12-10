// Connector credentials stay server-side; this is not Lovable AI Gateway inference.
export const FREE_TIER_MODEL = "gemini-3.5-flash-lite";
const CONNECTOR_URL = "https://connector-gateway.lovable.dev/udc_google_gemini";

export class FreeTierAIError extends Error {
  constructor(message: string, public status = 503, public code = "ai_unavailable") {
    super(message);
    this.name = "FreeTierAIError";
  }
}

type GenerationOptions = {
  system: string;
  prompt: string;
  maxOutputTokens: number;
  temperature?: number;
  json?: boolean;
  /** Report prose can retain usable output; structured tools must remain strict. */
  preservePartialText?: boolean;
  signal?: AbortSignal;
};
type Runtime = { getEnv: (name: string) => string | undefined; fetch: typeof fetch };

function defaultRuntime(): Runtime {
  const deno = (globalThis as typeof globalThis & { Deno?: { env: { get(name: string): string | undefined } } }).Deno;
  return { getEnv: (name) => deno?.env.get(name), fetch: globalThis.fetch };
}

export async function generateFreeTierText(options: GenerationOptions, runtime = defaultRuntime()): Promise<string> {
  const appKey = runtime.getEnv("LOVABLE_API_KEY");
  const connectionKey = runtime.getEnv("UDC_GOOGLE_GEMINI_API_KEY");
  if (!appKey || !connectionKey) {
    throw new FreeTierAIError("AI generation is not connected yet. Please contact Smartlio.");
  }
  const response = await runtime.fetch(`${CONNECTOR_URL}/v1beta/models/${FREE_TIER_MODEL}:generateContent`, {
    method: "POST",
    headers: { Authorization: `Bearer ${appKey}`, "X-Connection-Api-Key": connectionKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: options.system }] },
      contents: [{ role: "user", parts: [{ text: options.prompt }] }],
      generationConfig: {
        maxOutputTokens: options.maxOutputTokens,
        temperature: options.temperature ?? 0.7,
        ...(options.json ? { responseMimeType: "application/json" } : {}),
      },
    }),
    signal: options.signal,
  });
  if (!response.ok) {
    // Never log provider bodies: they can echo student input or credentials.
    console.error("Gemini generation rejected", response.status);
    if (response.status === 429) throw new FreeTierAIError("The shared free AI limit has been reached. Please try again later.", 429, "ai_rate_limited");
    if (response.status === 402) throw new FreeTierAIError("Free AI generation is unavailable. Please contact Smartlio.", 402);
    if (response.status === 401 || response.status === 403) throw new FreeTierAIError("The AI connection needs attention. Please contact Smartlio.", 503);
    throw new FreeTierAIError("AI generation is temporarily unavailable. Please try again later.", 503);
  }
  const result = await response.json() as {
    promptFeedback?: { blockReason?: string };
    candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  };
  const candidate = result.candidates?.[0];
  if (result.promptFeedback?.blockReason || (candidate?.finishReason && !["STOP", "MAX_TOKENS"].includes(candidate.finishReason))) {
    throw new FreeTierAIError("The AI could not process this request. Please review your details and try again.", 422, "ai_request_blocked");
  }
  if (candidate?.finishReason === "MAX_TOKENS" && (!options.preservePartialText || options.json)) {
    throw new FreeTierAIError("The generated section was incomplete. Please generate it in smaller parts.", 422, "ai_incomplete");
  }
  const text = candidate?.content?.parts?.filter(part => !part.thought).map(part => part.text ?? "").join("").trim();
  if (!text) throw new FreeTierAIError("No content was generated. Please try again later.");
  return text;
}

export function freeTierErrorResponse(error: FreeTierAIError, cors: Record<string, string>, report = false): Response {
  return new Response(JSON.stringify({ error: error.message, code: report && error.code !== "ai_incomplete" ? "ai_unavailable" : error.code }), {
    // The report viewer uses an explicit stop signal rather than retrying every chapter.
    status: report && error.code !== "ai_incomplete" ? 200 : error.status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}
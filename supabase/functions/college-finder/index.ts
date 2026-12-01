import { generateFreeTierText, FreeTierAIError, freeTierErrorResponse } from "../_shared/free-tier-ai.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { location, type = "both" } = await req.json();
    if (!location || String(location).trim().length < 2) {
      return new Response(JSON.stringify({ success: false, error: "Location required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }


    const typeLabel = type === "school" ? "schools" : type === "college" ? "colleges" : "colleges and schools";
    const prompt = `List ${typeLabel} located in or near "${location}" in India. Return up to 12 entries. Do not rank, prioritize, or label any as "top". Just list them as a neutral directory.

Return ONLY valid JSON in this exact shape, no commentary:
{"items":[{"name":"...","type":"college|school","city":"...","state":"...","category":"...","website":"https://..."}]}

Rules:
- "type" must be either "college" or "school"
- "category" is a short tag like "Engineering", "Arts & Science", "Medical", "CBSE School", "State Board", etc.
- "website" should be the official site if known; otherwise empty string
- Do not include words like "top", "best", "leading", "premier" anywhere`;

    const content = await generateFreeTierText({ system: "You return only valid JSON. No markdown, no commentary.", prompt, maxOutputTokens: 4000, temperature: 0.3, json: true });
    let parsed: any = {};
    try { parsed = JSON.parse(content); } catch { parsed = {}; }
    const items = Array.isArray(parsed.items) ? parsed.items : [];

    return new Response(JSON.stringify({ success: true, items }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    if (e instanceof FreeTierAIError) return freeTierErrorResponse(e, corsHeaders);
    return new Response(JSON.stringify({ success: false, error: String(e?.message || e) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

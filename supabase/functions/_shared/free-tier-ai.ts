// Compatibility aliases for existing callers; generation is DeepSeek-only.
export {
  DEEPSEEK_MODEL as FREE_TIER_MODEL,
  DeepSeekAIError as FreeTierAIError,
  generateDeepSeekText as generateFreeTierText,
  deepSeekErrorResponse as freeTierErrorResponse,
} from "./deepseek-ai.ts";
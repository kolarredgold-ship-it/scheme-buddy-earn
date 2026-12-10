/** Page targets describe the document, not a single bounded provider response. */
export const REPORT_OUTPUT_TOKENS = 8000;
export const REPORT_REQUEST_WORD_LIMIT = 3500;
export function reportRequestWords(min: number, max: number, scale: number): string {
  const upper = Math.min(REPORT_REQUEST_WORD_LIMIT, Math.round(max * scale));
  const lower = Math.min(upper, Math.round(min * scale));
  return `${lower}-${upper}`;
}

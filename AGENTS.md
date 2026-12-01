# Architecture rules
- Homepage scheme and blog reads use keyed TanStack Query caching, bounded requests, and explicit retry states to avoid repeated reads and indefinite loading.
- The homepage blog request starts near the viewport to keep below-the-fold data from competing with initial content.
- Shared interview-bank reads require a profile matching the authenticated user through RLS, so registration is checked without treating shared questions as user-owned data.
- Guided report forms pass structured formatting and chapter preferences to the existing generator; history opens that same quality-gated viewer to avoid divergent export behavior.
- Report chapter requests claim allowance by an owned report ID through an idempotent RPC, so retries and resumed parts do not consume additional report credits.
- Top-up eligibility is checked in shared purchase controls and at order creation, with a payment-table trigger as the final backstop against bypasses.
- Blog and scheme detail metadata use the shared Helmet-backed Seo component so canonical, social tags and structured data are cleaned up on navigation; static HTML remains the non-JavaScript crawler fallback.
- Report and user-facing tool inference share a server-only connector adapter with bounded output, structured JSON support and explicit quota failures, so provider migration does not fork prompts or silently invoke paid fallbacks.
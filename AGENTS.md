# Architecture rules
- Homepage scheme and blog reads use keyed TanStack Query caching, bounded requests, and explicit retry states to avoid repeated reads and indefinite loading.
- The homepage blog request starts near the viewport to keep below-the-fold data from competing with initial content.
- Shared interview-bank reads require a profile matching the authenticated user through RLS, so registration is checked without treating shared questions as user-owned data.
- Guided report forms pass structured formatting and chapter preferences to the existing generator; history opens that same quality-gated viewer to avoid divergent export behavior.
- Report chapter requests claim allowance by an owned report ID through an idempotent RPC, so retries and resumed parts do not consume additional report credits.
- Top-up eligibility is checked in shared purchase controls and at order creation, with a payment-table trigger as the final backstop against bypasses.
- Blog and scheme detail metadata use the shared Helmet-backed Seo component so canonical, social tags and structured data are cleaned up on navigation; static HTML remains the non-JavaScript crawler fallback.
- Report and user-facing tool inference share a server-only DeepSeek adapter with bounded output, strict JSON and explicit quota failures; legacy helper exports are compatibility aliases so deployed callers retain identical error and credit behavior.
- Public jobs reuse existing employment records, filtered by the shared job-category predicate; non-job scheme routes are unavailable, preserving stored data without exposing scheme discovery.
- Public record reads are restricted to job categories by row-level security and by privileged search and indexing functions; existing administrator access stays intact so hidden records remain manageable without public exposure.
- Report prose retains nonempty token-limited answers and caps per-request word ranges; JSON tools remain strict, so report retries do not discard usable chapters or alter credit claims.

- Member referral lists use a caller-scoped RPC returning only direct-referral names, codes and signup/first-verified-subscription dates; career points derive from distinct paid referrals, never client promotion writes or subscription status.

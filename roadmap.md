# Previous free-tier AI generation (superseded by DeepSeek)
- [x] Prepare reports and user-facing AI tools for Gemini's limited free tier without changing user credit allowances or restarting automatic generation.
- [x] Connect Gemini, verify a real sample generation and run 24 tests for output/error handling and unchanged report/top-up rules.
- [x] Superseded by DeepSeek: all six functions deployed successfully and a signed-in thesis chapter generated and reopened.
- [ ] Resolve preview deployment failure in `supabase/functions/mcp/index.ts` — blocked by the same paused hosted database; current source builds are successful.

# Approved SEO corrections
- [x] Give homepage, login, signup and OAuth consent exactly one descriptive main heading; verified at phone and desktop widths.
- [ ] Resolve Google’s conflicting homepage canonical — Smartlio signals are correct; blocked on access to the disconnected techrola.in domain to restore forwarding, then Google recrawling.

# Loading improvements
- [x] Reduce homepage image downloads and startup delay.
- [x] Cache homepage reads and show a clear failure instead of endless loading.
- [x] Replace unrestricted interview-bank reads with registered-profile access and verify an existing bank renders while signed in.
- [x] Restore live data loading — real jobs, signed-in report saves and generation are available.
- [x] Fix report course shortcuts + InternReport.in header.

# InternReport.in feature transfer
- [ ] Resolve the newly reported preview error from the uploaded screenshot.
- [ ] Compare all non-digital-product features, forms and generation conditions.
- [ ] Import missing report workflows while preserving Smartlio sign-in, payments and DeepSeek.
- [ ] Test report rules and verify connected report workflows on mobile and desktop.

# Uploaded Razorpay instructions
- [ ] Check and complete the existing checkout without duplicate endpoints or exposed credentials.
- [x] Replace existing Razorpay credentials through the secure form and reload affected payment functions.

# Smartlio domain
- [x] Replace techrola.in website references with smartlio.in.

# Smartlio search and branding
- [x] Replace remaining public legacy branding and website links, including 699 stored blogs; preserve internal identifiers and existing content addresses.
- [x] Update search metadata and sitemap for public pages; browser checks passed for home, blog, scheme, About and AI Tools.
- [x] Verify smartlio.in in Google Search Console and submit its sitemap; Google accepted verification, property addition and submission.

# Pro before top-ups
- [x] Require active Pro before credit top-ups in tool prompts, checkout and payment acceptance.
- [x] Test free and Pro purchase eligibility — five rule tests passed; signed-in free-member upgrade and direct request rejection verified. Pro browser payment remains unverified after temporary session expired.

# AI tools and jobs focus
- [x] Verify the reported App startup error — no boolean assignment error is present; browser startup and build diagnostics passed.
- [x] Remove public scheme discovery and navigation; retain government/private jobs without deleting stored data.
- [x] Update job routes and both sitemaps; deployed live sitemap, verified job details and mobile navigation, and passed job-only tests.

# Long thesis chapter failures
- [x] Verify and claim the reported long-thesis finding; utils contains no reported number-to-string error.
- [x] Bound thesis word requests, preserve usable partial prose, fix shared thesis context scope, and deploy generate-report. Thirty targeted tests passed; a signed-in 400-page thesis chapter returned 20,059 characters and persisted after reopening.

- [x] Check alternate report-content generation, quick JSON reports, guided forms, saved-report history, interviews and college finder; preserve partial text only in prose report paths, keeping structured tools strict.

# Switch back to DeepSeek
- [x] Check the reported App comparison error: no string/number comparison exists at the reported location; homepage renders without an error overlay or runtime errors.
- [x] Restore DeepSeek-only reports and AI tools while preserving long-report safeguards and user credit rules; checked all six generation functions, existing job search/sync, blog/interview-bank generation and stock-image functions.
- [x] Deploy all six affected functions; 15 targeted tests passed; a real 400-page thesis chapter generated 50,544 characters and reopened with two saved chapter controls.

# Selected security findings
- [x] Load current scan results and check the reported utility error; no React.onOpenChange reference exists in the utility.
- [x] Restrict public record reads to government/private jobs; preserve the existing admin policy and all stored data. Verified anonymous and signed-in direct reads return zero non-job records and real job detail pages still open. Three tests passed; the selected finding is no longer active.
- [x] Check startup: no number/string assignment exists; browser renders without runtime errors or an error overlay. Public image-file listing remains unchanged.

# WhatsApp signup messages
- [x] Check the newly reported main.tsx undefined-object startup error: the existing root guard handles a missing element; homepage renders without runtime errors or an error overlay and build checks pass.
- [x] Check the reported NotFound error: current source has no failing overload; the missing-page screen renders without runtime errors or an error overlay.
- [ ] Link SmartLio AI WhatsApp Business — blocked until the connection owner grants the project owner Can use access under Sharing.
- [x] Confirm pending signup means registration was not completed, not pending Pro payment or account approval.
- [x] Confirm one incomplete-registration reminder after 24 hours, only for opted-in visitors who have not completed registration.
- [x] Check the newly reported utils.ts unknown-object error: current code only merges typed class inputs; direct utility check passes and build reports OK.
- [ ] Add welcome and incomplete-registration messaging, including secure pre-registration capture — waits on connection access and Meta-approved templates. No messages have been sent.
- [x] Add optional Indian phone collection and unchecked WhatsApp consent to signup account metadata. Five tests passed; browser checked consent validation and signup payload with mocked signup requests on desktop/mobile. No real registration or sending was tested.

## Current icon and legacy job-link fixes
- [x] Verify supplied app icon, opening screen, and install page; browser checked supplied artwork and both icon dimensions.
- [x] Restore old job links without exposing non-job records; update search, sharing and AI assistant links. Seven targeted tests passed; browser checked redirect, preserved query/fragment, canonical, reload and missing records with simulated listing data.
- [x] Check reported App error and verify routes; no reported boolean assignment exists in current App. Assistant manifest regenerated; published endpoint awaits republishing.

## Dashboard generations and paid-referral career progress
- [x] Show remaining per-tool generations with payment-success refresh; verified real free-member balances and simulated Pro/top-up refresh without taking payment. Label the separate legacy quick-report balance.
- [x] Add Career access and caller-scoped paginated referred-signup lists on dashboard, Career and EMP; checked actual empty test-member referrals and simulated paid referrals.
- [x] Remove manual promotion logging; derive member Career points from first verified subscription payment per direct referred profile, not days, renewals or top-ups; preserve 30 points/80% conversion.
- [x] Reported main iterator and NotFound onSelect references are absent. Startup, 404, desktop/mobile dashboard, Career and EMP checks passed; 24 targeted tests passed. No real payment was made.

- [x] Simplify generation display to exactly two boxes: Report Generations and AI Tools, with optional per-tool details; checked desktop/mobile and simulated refresh. New Index queryClient reference is absent, and homepage startup passed.

## SmartLio Technologies and contact update
- [x] Update public contact email to info@smartlio.in and add the exact linked footer credit.
- [x] Add a public company landing page featuring existing Smartlio products and include it in both sitemap catalogs.
- [x] Check desktop/mobile navigation, email links, page metadata and homepage startup; browser checks and build passed. The reported button-handler error is absent. Updated sitemap and manual blog-generator functions deployed without triggering generation.

## Company services focus
- [x] Refocus the company page on website and app development, especially MLM apps, with service enquiries and no invented portfolio claims.
- [x] Desktop/mobile service content, email enquiry links, section navigation, metadata and homepage startup passed browser checks; build OK. Reported main.tsx number/string error is absent; email delivery was not tested.

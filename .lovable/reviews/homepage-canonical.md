# Homepage canonical evidence

Checked Google Search Console through the workspace connection on 2026-11-30.

- Verified property: `https://smartlio.in/`
- Inspected URL: `https://smartlio.in/`
- Coverage: Duplicate, Google chose different canonical than user
- User canonical: `https://smartlio.in/`
- Google canonical: `https://techrola.in/`
- Last Google crawl: `2026-11-26T16:07:49Z`
- Page fetch: SUCCESSFUL; indexing and robots: ALLOWED
- Referring URLs include `https://techrola.in/` and a Smartlio scheme page.

Current project and public-page checks:

- Smartlio is the configured primary domain; www.smartlio.in is configured to redirect to it.
- The live Smartlio homepage returns HTTP 200 and renders exactly one canonical pointing to `https://smartlio.in/`.
- Shared route metadata and static Organization/WebSite URLs point to Smartlio.
- robots.txt advertises the Smartlio sitemap.
- techrola.in is not connected to this project; browser navigation to it fails.

The finding remains failing: no corrective action to the old domain was possible here, and Google still reports the conflicting canonical. Restoring the old domain with forwarding to Smartlio requires access to its domain/hosting account; Google must subsequently crawl the change. This inspection reads Google's stored index state, not a live test or an indexing request.
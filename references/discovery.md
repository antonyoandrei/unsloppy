# Discovery for public websites

Apply these checks to routes intended for public discovery. Protect private dashboards and personal data. Do not change robots policies, deployment, or analytics without authorization.

## Visitor intent
Map each route to a real intent, a verifiable answer, visible evidence, the next action, and a preferred URL. Avoid adding FAQs by default.

- Portfolio. Start with a sample and a precise description of the work. Separate individual contributions from team efforts. Link to the case study and credit assets. Without verified metrics, describe the decision and show the result.
- Services. Explain scope, audience, and limits. Include locations, terms, and prices only when known. Avoid near-identical pages for different towns.
- Products and guides. Identify versions, units, assumptions, steps, and exceptions. Keep units in comparison headers. Make claims accurate even when quoted out of context.

## Technical SEO
1. Inspect HTTP status, redirects, initial HTML, and the hydrated DOM. Important public routes must work on direct visits, refresh, sharing, and internal navigation. In a desktop-like interface, give each public case a URL and meaningful initial content. Avoid hidden duplicate text for crawlers.
2. Write a specific title, accurate summary, clear primary heading, and descriptive internal links with real href values. Use an absolute canonical consistent with internal links and the sitemap. Do not canonicalize all translations to a single language. Set lang and reciprocal hreflang alternates, including the current version. Use x-default only for an intentional fallback.
3. Generate route metadata, Open Graph, social previews, and structured data from one content source. Supply real image dimensions and absolute sharing URLs. Avoid lazy-loading the main image if it drives largest contentful paint. Speculation rules can prerender the likely next page when following the link has no side effects. Reserve aspect ratios and check usability before fonts and scripts finish loading.
4. Keep the sitemap limited to indexable canonical destinations. Submit it to the search engines the audience uses. Where search data exists, find queries that already reach a page in positions 5 to 20 and answer them better on that page. Missing routes should not serve a homepage with HTTP 200. Distinguish robots.txt, access control, and noindex. Check the environment before changing directives.
5. Use JSON-LD only for real entities represented on the page. Keep identifiers stable, authors accurate, and values consistent with visible facts. Never fabricate reviews, dates, credentials, or FAQs. Check syntax and use a rich results validator where applicable. Valid JSON alone cannot establish eligibility.

## AEO and GEO
For answer engine optimization (AEO), put a concise, sufficient answer near the real question. For generative engine optimization (GEO), make the entity, relationship, timeframe, and source clear. Keep claims near evidence and primary links. Avoid keyword stuffing, invisible material, crawler instructions inside the copy, and duplicate FAQs. Never promise citations, rankings, or inclusion. Avoid adding special files by default.

## Review
Load [audit-page.js](../scripts/audit-page.js) in the test document, call auditPage(), and assess the findings against the intended behavior. Then check initial HTML, status, reciprocal languages, robots, sitemap, social previews, and visible facts by hand. Distinguish local checks from live indexing. Never send private URLs to external validators.

Google Search Central references — [generative search](https://developers.google.com/search/docs/appearance/ai-features), [structured data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), and [canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

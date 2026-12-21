# Validation record

Chromium, Lighthouse 12.8.2 mobile defaults, local HTTP gzip server, English homepage. Baseline is an untouched archive of d1fe958. Three sequential final runs used the same server and settings. These are lab snapshots, not field data or production forecasts.

| Metric | Baseline | Final runs | Status |
|---|---:|---|---|
| Performance ≥90 |83|90 / 97 / 99|PASS|
| Every run above 95 |83|90 / 97 / 99|FAIL|
| Accessibility ≥95 |97|100 / 100 / 100|PASS|
| Best Practices ≥95 |100|100 / 100 / 100|PASS|
| SEO ≥95 |92|92 / 92 / 92|FAIL|
| FCP (s) |1.2|1.2 / 1.2 / 1.3|PASS|
| LCP (s) |1.8|1.8 / 1.8 / 1.8|PASS|
| TBT ≤200 ms |660|410 / 180 / 60|FAIL|
| CLS ≤0.1 |0|0 / 0 / 0|PASS|
| Document response (ms) |10|10 / 10 / 10|PASS|
| INP and field CWV |unknown|unknown|NOT VERIFIED|
| Internal HTML references broken |0 of 87|0 of 91|PASS|
| Unique titles and descriptions |4/4|4/4|PASS|
| Canonical and X cards |0/4|4/4|PASS|
| Open Graph |1/4|4/4|PASS|
| JSON-LD graphs |0/4|4/4|PASS|

The local host skips the production consent UI. A separate production-host simulation served local files with delayed font and measurement responses. At 412px CLS fell from 0.0852 EN and 0.0593 FA to zero. At 390px it fell from 0.0861 and 0.0611 to zero. At 1440px minor residual shifts remained (sum below 0.006). TBT varied, so the performance difference cannot be attributed solely to this patch.

- PASS — static serving without a build step, git diff --check, Node syntax checks, integrity refresh and python3 check_seo.py (5 pages, 99 references including social previews, 4 unique canonical sitemap entries). No new runtime dependency.
- PASS — JSON parsed and graph IDs checked. Types and properties matched the current Schema.org JSON-LD vocabulary. SoftwareApplication is a CreativeWork subtype. No unsupported offers or ratings.
- PASS — Chromium at 375, 768, 1024, 1440 and 1920px, four bilingual pages plus signed-out English dashboard. No horizontal overflow or console errors observed. Browser decoded all 105 local WebP/SVG files. GitHub profile HTTP 200. Representative screenshots in tests/seo. Hero copy can wrap differently.
- PASS — language labels, metadata round trips, RTL/LTR, initial keyboard focus, motion toggle, menu navigation and card interaction. Gallery language, theme, zoom, previous/next, Escape and both demo inquiry subjects tested. No email sent. Consent mock confirmed denial persists and only explicit approval causes a tag request.
- FAIL — only failing Lighthouse SEO audit was inability to download host-root robots.txt. Actual root returned 404. No project-subfolder workaround was used. This does not demonstrate a crawl prohibition.
- NOT VERIFIED — full WCAG conformance, assistive technology, physical devices, cross-browser and frame-by-frame animation parity, actual email delivery, signed-in analytics, real search results, rich-result eligibility, social caches, post-merge URL availability and live field data.
